import asyncio
import os
import tempfile
import unittest
from unittest.mock import AsyncMock, MagicMock, patch

import fitz
from httpx import ASGITransport, AsyncClient

from app.database.database import db
from app.main import app
from app.services.gemini_service import GeminiService, validate_gemini_resume_feedback
from app.services.job_match_service import JobMatchService
from app.services.resume_analyzer import ResumeAnalyzer
from app.services.skill_gap_service import SkillGapService
from app.utils.pdf_reader import inspect_pdf
from app.utils.resume_parser import ResumeParser
from app.utils.skill_matcher import find_skills_in_text

SAMPLE_WELL_FORMATTED_RESUME = """
Jane Doe
jane.doe@example.com | +1 555 234 5678 | github.com/janedoe | linkedin.com/in/janedoe

Summary
Backend Developer experienced in building scalable APIs with Python, FastAPI, Docker, and Node.js.

Skills
Python, FastAPI, Django, SQL, PostgreSQL, MongoDB, Redis, Docker, Git, Node.js, C++, C#

Work Experience
Software Engineering Intern, CloudLabs (Jan 2024 - Present)
- Built REST API endpoints in FastAPI, reducing p95 latency by 35% across 10k users.
- Automated Docker deployments and implemented JWT authentication.

Projects
Distributed Job Runner (2023 - 2024)
- Architected worker queue using Python, PostgreSQL, and Redis handling 500+ requests/sec.
- Designed automated unit tests with Pytest and CI pipelines.

Education
B.Tech in Computer Engineering, State University (2021 - 2025) - CGPA 8.8

Certifications
AWS Certified Cloud Practitioner
"""

SAMPLE_MINIMAL_RESUME = """
John Smith
Knows Python and HTML.
"""


class TestATSScoringAndReadability(unittest.TestCase):
    def test_empty_and_whitespace_resume_scores_zero(self):
        for text in ("", "   \n\t  ", "abc"):
            res = ResumeAnalyzer.analyze_resume(text)
            self.assertEqual(res["ats_score"], 0)
            self.assertEqual(res["resume_score"], 0)
            self.assertEqual(res["job_readiness"], 0)
            self.assertEqual(len(res["category_breakdown"]), 7)
            self.assertEqual(sum(c["max_score"] for c in res["category_breakdown"]), 100)
            self.assertEqual(sum(c["score"] for c in res["category_breakdown"]), 0)
            self.assertFalse(res["ats_readability"]["extractable_text"])

    def test_category_weights_and_bounds(self):
        res = ResumeAnalyzer.analyze_resume(SAMPLE_WELL_FORMATTED_RESUME)
        breakdown = res["category_breakdown"]
        expected_weights = {
            "skills_match": 25,
            "experience_projects": 20,
            "keyword_match": 20,
            "education_relevance": 10,
            "ats_formatting": 10,
            "technical_skills": 10,
            "grammar_quality": 5,
        }
        self.assertEqual(len(breakdown), 7)
        self.assertEqual(sum(c["max_score"] for c in breakdown), 100)
        for cat in breakdown:
            self.assertEqual(cat["max_score"], expected_weights[cat["key"]])
            self.assertGreaterEqual(cat["score"], 0)
            self.assertLessEqual(cat["score"], cat["max_score"])
            self.assertTrue(cat["evidence"])
        self.assertEqual(res["ats_score"], sum(c["score"] for c in breakdown))
        self.assertGreaterEqual(res["ats_score"], 0)
        self.assertLessEqual(res["ats_score"], 100)
        self.assertGreaterEqual(res["job_readiness"], 0)
        self.assertLessEqual(res["job_readiness"], 100)

    def test_symbolic_skill_matching_and_no_false_positives(self):
        skills = ["C", "C++", "C#", "Node.js", "Next.js", "Java", "JavaScript", "Go"]
        text = "Experienced with C++, C#, Node.js, Next.js, and JavaScript on MongoDB."
        found = find_skills_in_text(skills, text)
        self.assertIn("C++", found)
        self.assertIn("C#", found)
        self.assertIn("Node.js", found)
        self.assertIn("Next.js", found)
        self.assertIn("JavaScript", found)
        self.assertNotIn("C", found)
        self.assertNotIn("Java", found)
        self.assertNotIn("Go", found)

    def test_missing_sections_vs_well_formatted_resume(self):
        minimal = ResumeAnalyzer.analyze_resume(SAMPLE_MINIMAL_RESUME)
        strong = ResumeAnalyzer.analyze_resume(SAMPLE_WELL_FORMATTED_RESUME)
        self.assertGreater(strong["ats_score"], minimal["ats_score"])
        self.assertGreater(len(minimal["ats_readability"]["missing_headings"]), 0)
        self.assertEqual(minimal["ats_readability"]["contact_info"]["email"], False)
        self.assertTrue(strong["ats_readability"]["contact_info"]["email"])
        self.assertTrue(strong["ats_readability"]["has_dates"])
        self.assertGreater(len(minimal["suggestions"]), len(strong["suggestions"]))

    def test_missing_required_keywords_and_skills_populated(self):
        partial_resume = """
        Sam Lee | sam@example.com | +1 555 000 1111
        Skills: Python
        Education: B.Tech Computer Science (2022 - 2026)
        """
        res = ResumeAnalyzer.analyze_resume(partial_resume)
        self.assertIn("Python", res["skills_found"])
        self.assertGreater(len(res["missing_skills"]), 0)
        self.assertGreater(len(res["missing_keywords"]), 0)

    def test_scanned_pdf_metadata_caps_formatting_score_and_warns(self):
        scanned_meta = {
            "page_count": 1,
            "image_count": 1,
            "text_block_count": 0,
            "tabular_block_ratio": 0.0,
            "is_likely_scanned": True,
        }
        res = ResumeAnalyzer.analyze_resume("Name Only Page", pdf_metadata=scanned_meta)
        fmt_cat = next(c for c in res["category_breakdown"] if c["key"] == "ats_formatting")
        self.assertLessEqual(fmt_cat["score"], 2)
        self.assertTrue(res["ats_readability"]["is_likely_scanned"])
        self.assertTrue(any("scanned" in w.lower() for w in res["ats_readability"]["layout_warnings"]))

    def test_unicode_glued_and_standalone_pdf_bullets_detected(self):
        pdf_extracted_resume = """
        Alex Rivera | alex@example.com | +1 555 987 6543 | github.com/alexr

        Work Experience
        Software Engineer, DevCorp (2023 - Present)
        •
        Built backend services using Python and FastAPI serving 2k users.
        \uf0b7Automated CI/CD pipelines reducing release time by 40%.
        ◦Designed PostgreSQL indexing across 15+ tables.
        ➢Collaborated with frontend engineers on React integration.

        Education
        B.Tech Computer Engineering, Tech University (2019 - 2023)
        """
        signals = ResumeParser.extract_signals(pdf_extracted_resume)
        self.assertEqual(signals["bullet_count"], 4)
        self.assertEqual(signals["experience_bullet_count"], 4)
        res = ResumeAnalyzer.analyze_resume(pdf_extracted_resume)
        grammar_cat = next(c for c in res["category_breakdown"] if c["key"] == "grammar_quality")
        self.assertGreaterEqual(grammar_cat["score"], 4)

    def test_education_dates_excluded_from_experience_and_no_summary_false_positive(self):
        summary_only_resume = """
        Pat Taylor | pat@example.com | +1 555 111 2222

        Summary
        Passionate Python developer experienced in algorithmic problem solving and eager for internship opportunities.

        Skills
        Python, SQL

        Education
        B.Tech Computer Science, National University (2021 - 2025)
        High School Diploma (2019 - 2021)
        """
        signals = ResumeParser.extract_signals(summary_only_resume)
        self.assertFalse(signals["parsed"]["has_experience"])
        self.assertFalse(signals["parsed"]["has_internship"])
        self.assertEqual(signals["experience_date_matches"], [])
        self.assertEqual(len(signals["education_date_matches"]), 2)
        res = ResumeAnalyzer.analyze_resume(summary_only_resume)
        exp_cat = next(c for c in res["category_breakdown"] if c["key"] == "experience_projects")
        self.assertLess(exp_cat["score"], 20)

    def test_education_only_with_hsc_ssc_and_wrapped_summary_experience_phrase(self):
        edu_and_summary = """
        Casey Morgan | casey@example.com | +1 555 333 4444

        Summary
        Experienced developer with strong computer science fundamentals.
        Experience in building personal academic scripts and problem solving.

        Skills
        Python, SQL

        Education
        B.Tech Computer Engineering (2021 - 2025)
        HSC (2019 - 2021)
        SSC (2017 - 2019)
        """
        signals = ResumeParser.extract_signals(edu_and_summary)
        self.assertFalse(signals["parsed"]["has_experience"])
        self.assertEqual(signals["experience_date_matches"], [])
        self.assertEqual(len(signals["education_date_matches"]), 3)
        res = ResumeAnalyzer.analyze_resume(edu_and_summary)
        exp_cat = next(c for c in res["category_breakdown"] if c["key"] == "experience_projects")
        self.assertEqual(exp_cat["score"], 0)

    def test_skills_bullets_do_not_grant_experience_bullet_points(self):
        prose_exp_bulleted_skills = """
        Jordan Ray | jordan@example.com | +1 555 444 5555

        Skills
        - Python
        - FastAPI
        - PostgreSQL
        - Docker

        Work Experience
        Software Engineer, CloudLabs (2023 - 2024)
        Built backend services, automated CI pipelines, improved throughput by 25%, and designed schemas handling 2x load.

        Projects
        API Gateway (2022 - 2023)
        Developed FastAPI gateway with JWT auth.

        Education
        B.Tech CS (2018 - 2022)
        """
        signals = ResumeParser.extract_signals(prose_exp_bulleted_skills)
        self.assertGreaterEqual(signals["bullet_count"], 4)
        self.assertEqual(signals["experience_bullet_count"], 0)
        res = ResumeAnalyzer.analyze_resume(prose_exp_bulleted_skills)
        exp_cat = next(c for c in res["category_breakdown"] if c["key"] == "experience_projects")
        self.assertEqual(exp_cat["score"], 18)
        self.assertNotIn("structured bullet", exp_cat["evidence"])

    def test_experience_without_bullets_cannot_reach_full_20_and_keywords_avoid_core_duplication(self):
        unbulleted_resume = """
        Samira Patel | samira@example.com | +1 555 222 3333

        Work Experience
        Intern, AppWorks (2024 - Present)
        Built APIs in Python with FastAPI reducing latency by 25%.

        Projects
        Task Tracker (2023 - 2024)
        Developed Django backend handling 500+ users.

        Education
        B.Tech IT (2021 - 2025)
        """
        res = ResumeAnalyzer.analyze_resume(unbulleted_resume)
        exp_cat = next(c for c in res["category_breakdown"] if c["key"] == "experience_projects")
        self.assertLess(exp_cat["score"], 20)

        # Keyword Match must not merely repeat core role skills 1-for-1
        detected_role = res["detected_role"]
        self.assertTrue(detected_role)
        kw_cat = next(c for c in res["category_breakdown"] if c["key"] == "keyword_match")
        self.assertEqual(kw_cat["max_score"], 20)

    def test_skill_aliases_and_rest_api_vs_api_deduplication(self):
        catalog = ["PostgreSQL", "Kubernetes", "React", "Node.js", "REST API", "API"]
        text_compound_only = "Built Postgres, K8s, React.js, Node, and RESTful APIs services."
        matched = find_skills_in_text(catalog, text_compound_only)
        self.assertIn("PostgreSQL", matched)
        self.assertIn("Kubernetes", matched)
        self.assertIn("React", matched)
        self.assertIn("Node.js", matched)
        self.assertIn("REST API", matched)
        self.assertNotIn("API", matched)

        # Reversed order must also suppress generic API when only REST API is present
        matched_rev = find_skills_in_text(["API", "REST API"], "Designed REST API backend.")
        self.assertEqual(matched_rev, ["REST API"])

        # Separate independent API mention alongside REST API should match both
        matched_both = find_skills_in_text(["REST API", "API"], "Designed REST API endpoints and third-party API gateways.")
        self.assertEqual(matched_both, ["REST API", "API"])


class TestCrossRoleSkillGap(unittest.IsolatedAsyncioTestCase):
    async def test_cross_role_skill_gap_matches_full_resume_text(self):
        hybrid_resume = """
        Frontend & Cloud Developer | github.com/hybrid
        Skills: HTML, CSS, JavaScript, React, TypeScript, Tailwind CSS, Vite, Axios, Next.js,
        Python, FastAPI, Postgres, Docker, Git
        """
        mock_db = MagicMock()
        mock_db.resumes.find_one = AsyncMock(
            return_value={"email": "hybrid@test.dev", "resume_text": hybrid_resume}
        )
        with patch("app.services.skill_gap_service.db", mock_db):
            gap = await SkillGapService.analyze_skill_gap("hybrid@test.dev", "Backend Developer")
        self.assertTrue(gap["success"])
        self.assertIn("python", gap["core_skills"]["matched"])
        self.assertIn("fastapi", gap["core_skills"]["matched"])
        self.assertIn("postgresql", gap["secondary_skills"]["matched"])
        self.assertIn("docker", gap["bonus_skills"]["matched"])


class TestPDFValidation(unittest.TestCase):
    def test_invalid_empty_and_encrypted_pdfs_rejected(self):
        # Empty 0-byte PDF
        with tempfile.NamedTemporaryFile(suffix=".pdf", delete=False) as tf:
            empty_path = tf.name
        try:
            with self.assertRaises(ValueError):
                inspect_pdf(empty_path)
        finally:
            os.remove(empty_path)

        # Fake/corrupt non-PDF content
        with tempfile.NamedTemporaryFile(suffix=".pdf", delete=False) as tf:
            tf.write(b"this is plain text not a pdf")
            corrupt_path = tf.name
        try:
            with self.assertRaises(ValueError):
                inspect_pdf(corrupt_path)
        finally:
            os.remove(corrupt_path)

        # Encrypted PDF
        with tempfile.NamedTemporaryFile(suffix=".pdf", delete=False) as tf:
            enc_path = tf.name
        doc = fitz.open()
        page = doc.new_page()
        page.insert_text((50, 50), "Confidential Resume")
        doc.save(enc_path, encryption=fitz.PDF_ENCRYPT_AES_256, owner_pw="owner", user_pw="secret")
        doc.close()
        try:
            with self.assertRaises(ValueError):
                inspect_pdf(enc_path)
        finally:
            os.remove(enc_path)


class TestJobCompatibility(unittest.TestCase):
    def test_job_description_matching_kept_separate_from_general_ats(self):
        jd = """
        Required Qualifications:
        - 1+ years of experience with Python, FastAPI, PostgreSQL, Kubernetes, AWS, and CI/CD.
        - Bachelor's degree in Computer Science.
        Preferred:
        - GraphQL and Redis experience.
        """
        without_jd = ResumeAnalyzer.analyze_resume(SAMPLE_WELL_FORMATTED_RESUME)
        with_jd = ResumeAnalyzer.analyze_resume(SAMPLE_WELL_FORMATTED_RESUME, job_description=jd)

        self.assertEqual(without_jd["ats_score"], with_jd["ats_score"])
        self.assertIsNone(without_jd["job_compatibility"])

        jc = with_jd["job_compatibility"]
        self.assertIsNotNone(jc)
        self.assertGreaterEqual(jc["compatibility_score"], 0)
        self.assertLessEqual(jc["compatibility_score"], 100)
        self.assertIn("Python", jc["required_skills"]["matched"])
        self.assertIn("AWS", jc["required_skills"]["matched"])
        self.assertIn("Kubernetes", jc["required_skills"]["missing"])
        self.assertIn("CI/CD", jc["required_skills"]["missing"])
        self.assertIn("Redis", jc["preferred_skills"]["matched"])
        self.assertIn("GraphQL", jc["preferred_skills"]["missing"])
        self.assertTrue(jc["education_requirement"]["met"])
        self.assertTrue(jc["experience_requirement"]["met"])
        self.assertGreater(len(jc["recommendations"]), 0)

    def test_unrelated_jd_or_empty_jd_returns_zero(self):
        empty_jd = JobMatchService.match_resume_with_job(SAMPLE_WELL_FORMATTED_RESUME, "   ")
        self.assertEqual(empty_jd["compatibility_score"], 0)

        unrelated_jd = JobMatchService.match_resume_with_job(
            SAMPLE_WELL_FORMATTED_RESUME,
            "Looking for a licensed pastry chef with 5 years of bakery management."
        )
        self.assertEqual(unrelated_jd["compatibility_score"], 0)

    def test_jd_without_preferred_skills_grants_no_free_bonus_and_generic_terms_do_not_inflate(self):
        minimal_no_match = """
        Alex Kim | alex@example.com
        Skills: PHP, Laravel
        """
        jd_no_pref = """
        Required Skills:
        Python, Kubernetes, Terraform, Go
        """
        no_match = JobMatchService.match_resume_with_job(minimal_no_match, jd_no_pref)
        self.assertEqual(no_match["preferred_skills"]["matched"], [])
        self.assertEqual(no_match["preferred_skills"]["missing"], [])
        # Previously empty preferred gave +10 + edu +5 = 15 even with 0 matched skills
        self.assertLessEqual(no_match["compatibility_score"], 5)

        generic_only_jd = "Seeking an engineer passionate about Cloud, API, Performance, Security, and Backend."
        generic_score = JobMatchService.match_resume_with_job(SAMPLE_WELL_FORMATTED_RESUME, generic_only_jd)
        self.assertLessEqual(generic_score["compatibility_score"], 30)

    def test_jd_required_preferred_neutral_header_reset_and_aliases(self):
        jd = """
        Required Qualifications:
        - Postgres and K8s orchestration
        - Familiarity with CI/CD is a plus in our agile team
        Preferred:
        - GraphQL experience
        About the Team:
        - Production Node and React.js applications using RESTful APIs
        """
        matched = JobMatchService.match_resume_with_job(SAMPLE_WELL_FORMATTED_RESUME, jd)
        self.assertIn("PostgreSQL", matched["required_skills"]["matched"])
        self.assertIn("Node.js", matched["required_skills"]["matched"])
        self.assertIn("Kubernetes", matched["required_skills"]["missing"])
        self.assertIn("GraphQL", matched["preferred_skills"]["missing"])
        self.assertNotIn("API", matched["matched_keywords"])
        self.assertNotIn("API", matched["missing_keywords"])


class TestGeminiValidation(unittest.TestCase):
    def test_malformed_or_unavailable_gemini_responses_handled_gracefully(self):
        self.assertTrue(validate_gemini_resume_feedback(None).get("error"))
        self.assertTrue(validate_gemini_resume_feedback(["bad"]).get("error"))
        self.assertTrue(validate_gemini_resume_feedback({}).get("error"))

        cleaned = validate_gemini_resume_feedback({
            "summary": "  Solid backend foundation.  ",
            "strengths": ["Python", "", 42],
            "weaknesses": "should-ignore-non-list",
            "ats_suggestions": ["Add metrics"],
        })
        self.assertFalse(cleaned.get("error"))
        self.assertEqual(cleaned["summary"], "Solid backend foundation.")
        self.assertEqual(cleaned["strengths"], ["Python"])
        self.assertEqual(cleaned["weaknesses"], [])
        self.assertEqual(cleaned["ats_suggestions"], ["Add metrics"])

        with patch.object(GeminiService, "_call_with_retry", return_value=MagicMock(text="not-json{")):
            err_json = GeminiService.analyze_resume(SAMPLE_WELL_FORMATTED_RESUME)
            self.assertTrue(err_json.get("error"))

        with patch.object(GeminiService, "_call_with_retry", side_effect=RuntimeError("503 UNAVAILABLE")):
            err_503 = GeminiService.analyze_resume(SAMPLE_WELL_FORMATTED_RESUME)
            self.assertTrue(err_503.get("error"))
            self.assertIn("temporarily overloaded", err_503["message"])


class TestResumeAPIEndpoints(unittest.IsolatedAsyncioTestCase):
    async def test_resume_upload_analyze_jd_and_comparison_flow(self):
        test_email = "resume_upgrade_test@devmentor.ai"
        test_password = "TestPassword123!"
        uploaded_paths = []

        await db.users.delete_many({"email": test_email})
        await db.resumes.delete_many({"email": test_email})

        try:
            transport = ASGITransport(app=app)
            async with AsyncClient(transport=transport, base_url="http://test") as client:
                reg = await client.post("/auth/register", json={
                    "full_name": "Resume Test User",
                    "email": test_email,
                    "password": test_password,
                })
                self.assertEqual(reg.status_code, 200)

                login = await client.post("/auth/login", data={
                    "username": test_email,
                    "password": test_password,
                })
                self.assertEqual(login.status_code, 200)
                headers = {"Authorization": f"Bearer {login.json()['access_token']}"}

                # 1. Invalid non-PDF rejected cleanly
                bad_ext = await client.post(
                    "/resume/upload",
                    files={"file": ("resume.txt", b"hello", "text/plain")},
                    headers=headers,
                )
                self.assertEqual(bad_ext.status_code, 200)
                self.assertFalse(bad_ext.json()["success"])

                # 2. Corrupted .pdf bytes rejected cleanly
                corrupt_pdf = await client.post(
                    "/resume/upload",
                    files={"file": ("corrupt.pdf", b"not-a-pdf", "application/pdf")},
                    headers=headers,
                )
                self.assertEqual(corrupt_pdf.status_code, 200)
                self.assertFalse(corrupt_pdf.json()["success"])

                # 3. Upload minimal resume first
                doc1 = fitz.open()
                p1 = doc1.new_page()
                p1.insert_text((50, 50), SAMPLE_MINIMAL_RESUME)
                pdf1 = doc1.tobytes()
                doc1.close()

                up1 = await client.post(
                    "/resume/upload",
                    files={"file": ("v1_resume.pdf", pdf1, "application/pdf")},
                    headers=headers,
                )
                self.assertEqual(up1.status_code, 200)
                self.assertTrue(up1.json()["success"])
                uploaded_paths.append(os.path.join("uploads", "resumes", f"{test_email.replace('@', '_')}_v1_resume.pdf"))

                # Ensure upload timestamp separates v1 and v2 deterministically
                await asyncio.sleep(0.05)

                # 4. Upload stronger second resume
                doc2 = fitz.open()
                p2 = doc2.new_page()
                p2.insert_text((50, 50), SAMPLE_WELL_FORMATTED_RESUME)
                pdf2 = doc2.tobytes()
                doc2.close()

                up2 = await client.post(
                    "/resume/upload",
                    files={"file": ("v2_resume.pdf", pdf2, "application/pdf")},
                    headers=headers,
                )
                self.assertEqual(up2.status_code, 200)
                self.assertTrue(up2.json()["success"])
                uploaded_paths.append(os.path.join("uploads", "resumes", f"{test_email.replace('@', '_')}_v2_resume.pdf"))

                # 5. Analyze without JD (backward compatible empty body)
                an_no_jd = await client.post("/resume/analyze", json={}, headers=headers)
                self.assertEqual(an_no_jd.status_code, 200)
                data_no_jd = an_no_jd.json()
                self.assertTrue(data_no_jd["success"])
                a1 = data_no_jd["analysis"]
                self.assertEqual(len(a1["category_breakdown"]), 7)
                self.assertIsNotNone(a1["previous_comparison"])
                self.assertGreater(a1["previous_comparison"]["score_delta"], 0)
                self.assertIsNone(a1["job_compatibility"])

                # 6. Analyze with JD (general score stays identical; job compatibility computed separately)
                an_with_jd = await client.post(
                    "/resume/analyze",
                    json={"job_description": "Required: Python, FastAPI, Docker, Kubernetes, AWS."},
                    headers=headers,
                )
                self.assertEqual(an_with_jd.status_code, 200)
                a2 = an_with_jd.json()["analysis"]
                self.assertEqual(a2["ats_score"], a1["ats_score"])
                self.assertIsNotNone(a2["job_compatibility"])
                self.assertIn("Kubernetes", a2["job_compatibility"]["missing_skills"])

                # 7. Dashboard & Statistics backward compatibility
                dash = await client.get("/dashboard/", headers=headers)
                stats = await client.get("/statistics/", headers=headers)
                self.assertEqual(dash.status_code, 200)
                self.assertEqual(stats.status_code, 200)
                self.assertEqual(dash.json()["dashboard"]["resume_score"], a1["resume_score"])
                self.assertEqual(stats.json()["statistics"]["resume_score"], a1["resume_score"])
        finally:
            await db.users.delete_many({"email": test_email})
            await db.resumes.delete_many({"email": test_email})
            for p in uploaded_paths:
                if os.path.exists(p):
                    os.remove(p)


if __name__ == "__main__":
    unittest.main()

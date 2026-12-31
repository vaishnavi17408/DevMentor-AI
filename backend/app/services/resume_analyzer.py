from typing import Optional

from app.utils.resume_parser import ResumeParser
from app.utils.skill_matcher import find_skills_in_text
from app.constants.job_role import JOB_ROLES
from app.constants.career_data import CAREER_DATA
from app.services.role_detector import RoleDetector
from app.services.career_match_service import CareerMatchService


class ResumeAnalyzer:

    CATEGORY_WEIGHTS = {
        "skills_match": ("Skills Match", 25),
        "experience_projects": ("Work Experience & Projects", 20),
        "keyword_match": ("Keyword Match", 20),
        "education_relevance": ("Education Relevance", 10),
        "ats_formatting": ("ATS Formatting & Readability", 10),
        "technical_skills": ("Technical Skills", 10),
        "grammar_quality": ("Grammar & Content Quality", 5),
    }

    @staticmethod
    def _build_category(key: str, score: int, evidence: str) -> dict:
        label, max_score = ResumeAnalyzer.CATEGORY_WEIGHTS[key]
        clamped = max(0, min(int(score), max_score))
        pct = round((clamped / max_score) * 100) if max_score > 0 else 0
        return {
            "key": key,
            "label": label,
            "score": clamped,
            "max_score": max_score,
            "percentage": pct,
            "evidence": evidence,
        }

    @staticmethod
    def analyze_resume(
        resume_text: str,
        pdf_metadata: Optional[dict] = None,
        job_description: Optional[str] = None,
    ):
        safe_text = resume_text or ""
        stripped = safe_text.strip()

        signals = ResumeParser.extract_signals(safe_text, pdf_metadata=pdf_metadata)
        parsed = signals["parsed"]
        technical_skills = signals["technical_skills"]
        readability = signals["readability"]

        # Guard empty or unreadable resume
        if len(stripped) < 10:
            zero_breakdown = [
                ResumeAnalyzer._build_category(
                    key, 0, "No extractable resume text was found to evaluate this category."
                )
                for key in ResumeAnalyzer.CATEGORY_WEIGHTS
            ]
            return {
                "detected_role": "",
                "resume_score": 0,
                "ats_score": 0,
                "job_readiness": 0,
                "resume_sections": parsed,
                "skills_found": [],
                "missing_skills": [],
                "technical_skills": [],
                "matched_keywords": [],
                "missing_keywords": [],
                "category_breakdown": zero_breakdown,
                "ats_readability": readability,
                "job_compatibility": None,
                "recommended_courses": [],
                "recommended_projects": [],
                "recommended_certifications": [],
                "interview_topics": [],
                "roadmap": [],
                "suggestions": [
                    "Upload a text-selectable PDF resume (not a blank or image-only scan)."
                ],
                "career_matches": [],
                "ai_feedback": None,
            }

        # Detect Best Role & Career Match
        detected_role = RoleDetector.detect_role(safe_text)
        career_matches = CareerMatchService.calculate_match(safe_text)

        role_data = JOB_ROLES.get(detected_role, {})
        core_skills = role_data.get("core", [])
        secondary_skills = role_data.get("secondary", [])
        bonus_skills = role_data.get("bonus", [])
        role_skills = core_skills + secondary_skills + bonus_skills

        career = CAREER_DATA.get(detected_role, {})

        # Boundary-safe role skill matching (fixes C++, C#, Node.js)
        found_skills = find_skills_in_text(role_skills, safe_text)
        found_lower = {s.lower() for s in found_skills}
        missing_skills = [skill for skill in role_skills if skill.lower() not in found_lower]

        # 1. Skills Match (25 points)
        skill_points = 0
        max_skill_points = 0
        matched_core = 0
        matched_secondary = 0
        matched_bonus = 0

        for skill in core_skills:
            max_skill_points += 5
            if skill.lower() in found_lower:
                skill_points += 5
                matched_core += 1

        for skill in secondary_skills:
            max_skill_points += 3
            if skill.lower() in found_lower:
                skill_points += 3
                matched_secondary += 1

        for skill in bonus_skills:
            max_skill_points += 1
            if skill.lower() in found_lower:
                skill_points += 1
                matched_bonus += 1

        skills_match_score = (
            round((skill_points / max_skill_points) * 25)
            if max_skill_points > 0
            else 0
        )
        skills_evidence = (
            f"Matched {matched_core}/{len(core_skills)} core, "
            f"{matched_secondary}/{len(secondary_skills)} secondary, and "
            f"{matched_bonus}/{len(bonus_skills)} bonus skills for {detected_role}."
            if detected_role
            else "No target developer role skills matched."
        )

        # 2. Work Experience & Projects (20 points)
        # Uses experience/project timeline dates (excluding education dates) and bullet evidence
        exp_score = 0
        exp_notes = []
        if parsed["has_experience"]:
            exp_score += 5
            exp_notes.append("experience/internship section found")
        if parsed["has_projects"]:
            exp_score += 5
            exp_notes.append("projects section found")
        exp_date_count = len(signals.get("experience_date_matches", signals["date_matches"]))
        if exp_date_count >= 2:
            exp_score += 4
            exp_notes.append(f"{exp_date_count} experience/project date ranges detected")
        elif exp_date_count == 1:
            exp_score += 2
            exp_notes.append("1 experience/project date range detected")
        exp_bullet_count = signals.get("experience_bullet_count", 0)
        if exp_bullet_count >= 3:
            exp_score += 2
            exp_notes.append(f"{exp_bullet_count} structured bullet points")
        elif exp_bullet_count >= 1:
            exp_score += 1
            exp_notes.append(f"{exp_bullet_count} structured bullet point")
        verb_count = len(signals["action_verbs_found"])
        if verb_count >= 4:
            exp_score += 2
        elif verb_count >= 1:
            exp_score += 1
        metric_count = len(signals["metric_matches"])
        if metric_count >= 2:
            exp_score += 2
            exp_notes.append(f"{metric_count} measurable impact metrics")
        elif metric_count == 1:
            exp_score += 1
            exp_notes.append("1 measurable impact metric")
        exp_evidence = (
            "Detected: " + ", ".join(exp_notes) + "."
            if exp_notes
            else "No work experience, projects, bullets, or timeline dates detected."
        )

        # 3. Keyword Match (20 points — domain concepts & tooling distinct from core Skills Match)
        core_set = {s.strip().lower() for s in core_skills}
        secondary_set = {s.strip().lower() for s in secondary_skills}
        role_keywords = []
        seen_kw = set()
        candidate_keywords = (
            [kw for kw in career.get("interview_topics", []) if kw.strip().lower() not in core_set]
            + list(bonus_skills)
            + [
                kw
                for kw in (
                    "Git", "Docker", "REST API", "CI/CD", "Unit Testing",
                    "OOP", "Data Structures", "System Design", "Authentication",
                )
                if kw.lower() not in core_set and kw.lower() not in secondary_set
            ]
        )
        # Fallback to secondary skills only when role has very few bonus/topic terms
        if len(candidate_keywords) < 6:
            candidate_keywords.extend(secondary_skills)

        for kw in candidate_keywords:
            kw_low = kw.strip().lower()
            if kw_low and kw_low not in seen_kw:
                seen_kw.add(kw_low)
                role_keywords.append(kw)

        matched_keywords = find_skills_in_text(role_keywords, safe_text)
        matched_kw_lower = {k.lower() for k in matched_keywords}
        missing_keywords = [k for k in role_keywords if k.lower() not in matched_kw_lower]
        keyword_match_score = (
            round((len(matched_keywords) / len(role_keywords)) * 20)
            if role_keywords
            else 0
        )
        keyword_evidence = (
            f"Matched {len(matched_keywords)}/{len(role_keywords)} domain & workflow keywords for {detected_role}."
            if role_keywords
            else "No role keywords matched."
        )

        # 4. Education Relevance (10 points)
        edu_score = 0
        edu_notes = []
        if parsed["has_education"]:
            edu_score += 6
            edu_notes.append("education/degree details detected")
            lower_text = safe_text.lower()
            if any(term in lower_text for term in ("computer", "software", "information technology", "b.tech", "b.e", "m.tech", "bca", "mca", "cgpa", "gpa")):
                edu_score += 2
                edu_notes.append("CS/engineering degree or GPA indicator")
        if parsed["has_certification"]:
            edu_score += 2
            edu_notes.append("certifications listed")
        edu_evidence = (
            "Detected: " + ", ".join(edu_notes) + "."
            if edu_notes
            else "No degree, institution, or certification indicators detected."
        )

        # 5. ATS Formatting & Readability (10 points)
        fmt_score = 0
        word_count = signals["word_count"]
        if not readability["is_likely_scanned"]:
            if word_count >= 120:
                fmt_score += 2
            elif word_count >= 50:
                fmt_score += 1
        if parsed["has_email"]:
            fmt_score += 2
        if parsed["has_phone"]:
            fmt_score += 1
        if parsed["has_github"] or parsed["has_linkedin"]:
            fmt_score += 1
        if len(signals["headings_found"]) >= 3:
            fmt_score += 2
        elif len(signals["headings_found"]) >= 1:
            fmt_score += 1
        if signals["has_dates"]:
            fmt_score += 1
        meta = pdf_metadata or {}
        if not readability["is_likely_scanned"] and meta.get("tabular_block_ratio", 0.0) < 0.45:
            fmt_score += 1
        if readability["is_likely_scanned"]:
            fmt_score = min(fmt_score, 2)
        fmt_evidence = (
            f"{word_count} words extracted, {len(signals['headings_found'])} standard sections found"
            + ("; layout warnings noted." if readability["layout_warnings"] else ", clean text readability.")
        )

        # 6. Technical Skills (10 points)
        tech_count = len(technical_skills)
        if tech_count >= 10:
            tech_score = 10
        elif tech_count >= 7:
            tech_score = 8
        elif tech_count >= 5:
            tech_score = 6
        elif tech_count >= 3:
            tech_score = 4
        elif tech_count >= 1:
            tech_score = 2
        else:
            tech_score = 0
        tech_evidence = f"{tech_count} recognized technical skills identified ({', '.join(technical_skills[:6])}{'...' if tech_count > 6 else ''})." if tech_count else "No recognized technical skills identified."

        # 7. Grammar & Content Quality (5 points)
        quality_score = 0
        bullet_count = signals["bullet_count"]
        if bullet_count >= 4:
            quality_score += 2
        elif bullet_count >= 1:
            quality_score += 1
        if verb_count >= 4:
            quality_score += 1
        if metric_count >= 2:
            quality_score += 1
        if word_count >= 100 and not any("non-standard characters" in w for w in readability["layout_warnings"]):
            quality_score += 1
        quality_evidence = f"{bullet_count} bullet items, {verb_count} action verbs, {metric_count} quantified metrics."

        category_breakdown = [
            ResumeAnalyzer._build_category("skills_match", skills_match_score, skills_evidence),
            ResumeAnalyzer._build_category("experience_projects", exp_score, exp_evidence),
            ResumeAnalyzer._build_category("keyword_match", keyword_match_score, keyword_evidence),
            ResumeAnalyzer._build_category("education_relevance", edu_score, edu_evidence),
            ResumeAnalyzer._build_category("ats_formatting", fmt_score, fmt_evidence),
            ResumeAnalyzer._build_category("technical_skills", tech_score, tech_evidence),
            ResumeAnalyzer._build_category("grammar_quality", quality_score, quality_evidence),
        ]

        total_score = max(0, min(100, sum(cat["score"] for cat in category_breakdown)))
        ats_score = total_score

        # Derived readiness grounded in role skill match + overall ATS score (no arbitrary +5 offset)
        role_pct = career_matches[0]["match_percentage"] if career_matches else 0
        job_readiness = max(0, min(100, round(0.55 * ats_score + 0.45 * role_pct)))

        # Suggestions grounded strictly in missing signals
        suggestions = []
        if not parsed["has_email"] or not parsed["has_phone"]:
            suggestions.append("Include clearly formatted contact info (email and phone number).")
        if not parsed["has_github"]:
            suggestions.append("Add your GitHub profile URL.")
        if not parsed["has_linkedin"]:
            suggestions.append("Add your LinkedIn profile URL.")
        if not parsed["has_experience"]:
            suggestions.append("Add a dedicated Work Experience or Internships section with dates.")
        if not parsed["has_projects"]:
            suggestions.append("Add technical projects describing tools used and your contributions.")
        if not parsed["has_certification"]:
            suggestions.append("Include relevant technical certifications if available.")
        if metric_count == 0:
            suggestions.append("Quantify achievements with numbers or percentages (e.g., latency reduced by 30%).")
        if bullet_count < 3:
            suggestions.append("Format experience and project details as concise action-verb bullet points.")
        if missing_skills:
            top_missing = ", ".join(missing_skills[:5])
            suggestions.append(f"Consider building skills in missing {detected_role} areas: {top_missing}.")

        # Optional Job Description Compatibility (kept separate from general ATS score; populated in Phase 3)
        job_compatibility = None
        if job_description and job_description.strip():
            from app.services.job_match_service import JobMatchService
            job_compatibility = JobMatchService.match_resume_with_job(safe_text, job_description)

        return {
            "detected_role": detected_role,
            "resume_score": total_score,
            "ats_score": ats_score,
            "job_readiness": job_readiness,
            "resume_sections": parsed,
            "skills_found": found_skills,
            "missing_skills": missing_skills,
            "technical_skills": technical_skills,
            "matched_keywords": matched_keywords,
            "missing_keywords": missing_keywords,
            "category_breakdown": category_breakdown,
            "ats_readability": readability,
            "job_compatibility": job_compatibility,
            "recommended_courses": career.get("courses", []),
            "recommended_projects": career.get("projects", []),
            "recommended_certifications": career.get("certifications", []),
            "interview_topics": career.get("interview_topics", []),
            "roadmap": career.get("roadmap", []),
            "suggestions": suggestions,
            "career_matches": career_matches,
            "ai_feedback": None,
        }
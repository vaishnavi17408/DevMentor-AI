import re

from app.constants.job_role import JOB_ROLES
from app.constants.skills import SKILLS
from app.utils.resume_parser import ResumeParser
from app.utils.skill_matcher import find_skills_in_text

DOMAIN_CONCEPT_KEYWORDS = [
    "Microservices", "System Design", "Data Structures", "Algorithms",
    "OOP", "CI/CD", "Agile", "Scrum", "Unit Testing", "Integration Testing",
    "Serverless", "Authentication", "Authorization", "Containerization",
]

GENERIC_DOMAIN_KEYWORDS = [
    "API", "Cloud", "Backend", "Frontend", "Full Stack",
    "Database", "Performance", "Scalability", "Security", "DevOps", "Debugging",
]

DOMAIN_KEYWORDS = DOMAIN_CONCEPT_KEYWORDS + GENERIC_DOMAIN_KEYWORDS
GENERIC_KEYWORD_SET = {kw.lower() for kw in GENERIC_DOMAIN_KEYWORDS}
GENERIC_KEYWORD_WEIGHT = 0.35

PREFERRED_HEADER_RE = re.compile(
    r"\b(?:preferred|nice\s+to\s+have|good\s+to\s+have|bonus|plus|desired|optional)\b",
    re.IGNORECASE,
)
REQUIRED_HEADER_RE = re.compile(
    r"\b(?:required|requirements|must\s+have|qualifications|mandatory|responsibilities|skills\s+needed|core\s+skills|tech\s+stack|minimum)\b",
    re.IGNORECASE,
)
NEUTRAL_HEADER_RE = re.compile(
    r"^(?:about(?:\s+us|\s+the\s+(?:role|company|team|position))?|company\s+overview|role\s+overview|job\s+summary|overview|summary|benefits|perks|compensation|salary|location|what\s+we\s+offer|why\s+join\s+us|education|experience)\s*:?$",
    re.IGNORECASE,
)
YEARS_EXP_RE = re.compile(r"\b(\d{1,2})\s*(?:\+|-\s*\d{1,2})?\s*years?\s+(?:of\s+)?experience\b", re.IGNORECASE)
JD_EDU_RE = re.compile(
    r"\b(?:b\.?\s*tech|b\.?\s*e\.?|b\.?\s*s\.?|m\.?\s*tech|m\.?\s*s\.?|bachelor(?:'s)?|master(?:'s)?|computer\s+science|engineering\s+degree|degree)\b",
    re.IGNORECASE,
)


def _all_known_skills() -> list[str]:
    merged = list(SKILLS)
    seen = {s.lower() for s in merged}
    for data in JOB_ROLES.values():
        for bucket in ("core", "secondary", "bonus"):
            for s in data.get(bucket, []):
                low = s.lower()
                if low not in seen:
                    seen.add(low)
                    merged.append(s)
    return merged


def _split_required_preferred_text(jd_text: str) -> tuple[str, str]:
    """Split JD lines into required vs. preferred segments, resetting state on neutral headings."""
    required_lines = []
    preferred_lines = []
    in_preferred = False

    for raw_line in jd_text.splitlines():
        line = raw_line.strip()
        if not line:
            continue

        head_part, trailing = line.split(":", 1) if ":" in line else (line, "")
        clean_head = re.sub(r"^[#*\-\s]+", "", head_part).strip()
        is_short_header = len(clean_head.split()) <= 6

        if PREFERRED_HEADER_RE.search(clean_head) and not REQUIRED_HEADER_RE.search(clean_head) and is_short_header:
            in_preferred = True
            line = trailing.strip()
            if not line:
                continue
        elif REQUIRED_HEADER_RE.search(clean_head) and is_short_header:
            in_preferred = False
            line = trailing.strip()
            if not line:
                continue
        elif NEUTRAL_HEADER_RE.match(clean_head):
            in_preferred = False
            line = trailing.strip()
            if not line:
                continue

        if in_preferred or re.search(r"\((?:preferred|optional|nice\s+to\s+have|plus|bonus)\)", line, re.IGNORECASE):
            preferred_lines.append(line)
        else:
            required_lines.append(line)

    return "\n".join(required_lines), "\n".join(preferred_lines)


def _extract_project_section(resume_text: str) -> str:
    lines = resume_text.splitlines()
    captured = []
    in_projects = False
    for line in lines:
        low = line.strip().lower()
        if re.match(r"^(?:projects|personal\s+projects|academic\s+projects|key\s+projects)\b", low):
            in_projects = True
            captured.append(line)
            continue
        if in_projects and re.match(
            r"^(?:education|experience|work\s+experience|skills|certifications|summary|achievements)\b",
            low,
        ):
            break
        if in_projects:
            captured.append(line)
    return "\n".join(captured) if captured else resume_text


class JobMatchService:

    @staticmethod
    def match_resume_with_job(resume_text: str, job_description: str):
        safe_resume = resume_text or ""
        safe_jd = (job_description or "").strip()

        if not safe_jd:
            return {
                "compatibility_score": 0,
                "match_percentage": 0,
                "matched_skills": [],
                "missing_skills": [],
                "required_skills": {"matched": [], "missing": []},
                "preferred_skills": {"matched": [], "missing": []},
                "matched_keywords": [],
                "missing_keywords": [],
                "experience_requirement": {"met": False, "jd_requirement": "None provided", "detail": "No job description provided."},
                "education_requirement": {"met": False, "jd_requirement": "None provided", "detail": "No job description provided."},
                "project_relevance": {"score": 0, "matched_terms": [], "detail": "No job description provided."},
                "recommendations": ["Paste a target job description to calculate compatibility."],
            }

        all_skills = _all_known_skills()
        req_text, pref_text = _split_required_preferred_text(safe_jd)

        req_skills = find_skills_in_text(all_skills, req_text)
        req_set = {s.lower() for s in req_skills}
        pref_skills = [
            s for s in find_skills_in_text(all_skills, pref_text)
            if s.lower() not in req_set
        ]

        # If all JD skills fell into preferred text only, still treat JD skills cleanly
        all_jd_skills = req_skills + pref_skills
        resume_matched_all = find_skills_in_text(all_jd_skills, safe_resume)
        resume_matched_lower = {s.lower() for s in resume_matched_all}

        matched_req = [s for s in req_skills if s.lower() in resume_matched_lower]
        missing_req = [s for s in req_skills if s.lower() not in resume_matched_lower]

        matched_pref = [s for s in pref_skills if s.lower() in resume_matched_lower]
        missing_pref = [s for s in pref_skills if s.lower() not in resume_matched_lower]

        matched_skills = matched_req + matched_pref
        missing_skills = missing_req + missing_pref

        # Technical Keywords: distinct domain concepts/terms in JD without duplicating REST API + API
        keyword_pool = list(all_jd_skills)
        seen_kw = {k.lower() for k in keyword_pool}
        jd_domain_terms = find_skills_in_text(DOMAIN_KEYWORDS, safe_jd)
        for dk in jd_domain_terms:
            if dk.lower() not in seen_kw:
                seen_kw.add(dk.lower())
                keyword_pool.append(dk)

        # Preserve deduplicated display lists without counting API alongside REST API
        matched_keywords = find_skills_in_text(keyword_pool, safe_resume)
        matched_kw_lower = {k.lower() for k in matched_keywords}
        # Also run suppression on keyword_pool vs JD so "API" isn't falsely treated as missing if JD only said "REST API"
        filtered_jd_pool = find_skills_in_text(keyword_pool, safe_jd) if keyword_pool else []
        missing_keywords = [k for k in filtered_jd_pool if k.lower() not in matched_kw_lower]

        # Score non-skill extra domain keywords separately from skill lists to avoid double counting,
        # and down-weight generic words (API, Cloud, Performance, Security)
        extra_jd_keywords = [k for k in filtered_jd_pool if k.lower() not in {s.lower() for s in all_jd_skills}]
        scoring_keywords = extra_jd_keywords if (all_jd_skills and extra_jd_keywords) else filtered_jd_pool

        # Experience requirement check
        signals = ResumeParser.extract_signals(safe_resume)
        parsed = signals["parsed"]
        exp_date_count = len(signals.get("experience_date_matches", signals["date_matches"]))
        years_matches = YEARS_EXP_RE.findall(safe_jd)
        jd_min_years = min((int(y) for y in years_matches), default=None)
        if jd_min_years is not None:
            jd_exp_desc = f"{jd_min_years}+ years of experience"
            exp_met = parsed["has_experience"] and (jd_min_years <= 1 or exp_date_count >= 2)
        elif re.search(r"\b(?:intern|internship|fresher|entry[\s-]level|graduate)\b", safe_jd, re.IGNORECASE):
            jd_exp_desc = "Entry-level / internship or project experience"
            exp_met = parsed["has_experience"] or parsed["has_projects"]
        else:
            jd_exp_desc = "Not explicitly specified"
            exp_met = parsed["has_experience"] or parsed["has_projects"]

        exp_detail = (
            "Resume shows relevant experience/internship and timeline dates."
            if exp_met
            else "Add clear work experience, internship details, and employment dates matching role seniority."
        )

        # Education requirement check
        jd_edu_match = JD_EDU_RE.search(safe_jd)
        if jd_edu_match:
            jd_edu_desc = jd_edu_match.group(0)
            edu_met = parsed["has_education"]
            edu_detail = (
                "Resume includes matching degree/education background."
                if edu_met
                else f"Job mentions '{jd_edu_desc}', but no matching education section was detected."
            )
        else:
            jd_edu_desc = "Not explicitly specified"
            edu_met = True
            edu_detail = "No mandatory degree restriction stated in the job description."

        # Project relevance check
        project_text = _extract_project_section(safe_resume)
        project_matched_terms = find_skills_in_text(filtered_jd_pool, project_text)
        project_rel_pct = (
            round((len(project_matched_terms) / len(filtered_jd_pool)) * 100)
            if filtered_jd_pool
            else (100 if parsed["has_projects"] else 0)
        )
        project_detail = (
            f"Projects demonstrate {len(project_matched_terms)}/{len(filtered_jd_pool)} target role terms."
            if filtered_jd_pool
            else ("Projects section detected." if parsed["has_projects"] else "No technical projects section found.")
        )

        # Deterministic Job Compatibility Score (0 - 100), with fair weight redistribution when preferred is absent
        def _kw_weight(term: str) -> float:
            return GENERIC_KEYWORD_WEIGHT if term.lower() in GENERIC_KEYWORD_SET else 1.0

        kw_total_w = sum(_kw_weight(k) for k in scoring_keywords)
        kw_matched_w = sum(_kw_weight(k) for k in scoring_keywords if k.lower() in matched_kw_lower)
        kw_ratio = (kw_matched_w / kw_total_w) if kw_total_w > 0 else 0.0

        if req_skills and pref_skills:
            req_weight, pref_weight, kw_weight = 45, 10, 25
        elif req_skills and not pref_skills:
            # Redistribute unused 10 preferred points rather than granting a free 10-point bonus
            req_weight, pref_weight, kw_weight = 52, 0, 28
        elif pref_skills and not req_skills:
            req_weight, pref_weight, kw_weight = 0, 50, 30
        else:
            # JD has only domain keywords (no specific tool/skill catalog entries)
            req_weight, pref_weight, kw_weight = 0, 0, 80

        req_ratio = (len(matched_req) / len(req_skills)) if req_skills else 0.0
        pref_ratio = (len(matched_pref) / len(pref_skills)) if pref_skills else 0.0
        exp_proj_ratio = (0.5 if exp_met else 0.0) + (0.5 * (project_rel_pct / 100.0))
        edu_ratio = 1.0 if edu_met else 0.0

        compatibility_score = round(
            req_ratio * req_weight
            + pref_ratio * pref_weight
            + kw_ratio * kw_weight
            + exp_proj_ratio * 15
            + edu_ratio * 5
        )
        # Prevent generic prose words alone (API, Cloud, Performance) from yielding inflated scores
        has_specific_terms = bool(all_jd_skills or any(k.lower() not in GENERIC_KEYWORD_SET for k in filtered_jd_pool))
        if not filtered_jd_pool:
            compatibility_score = 0
        elif not has_specific_terms:
            compatibility_score = min(compatibility_score, 30)
        compatibility_score = max(0, min(100, compatibility_score))

        # Actionable grounded recommendations
        recommendations = []
        if missing_req:
            recommendations.append(
                f"Highlight experience or build projects using required skills: {', '.join(missing_req[:6])}."
            )
        if missing_pref:
            recommendations.append(
                f"Consider adding preferred qualifications if applicable: {', '.join(missing_pref[:5])}."
            )
        non_skill_missing_kw = [k for k in missing_keywords if k not in missing_skills]
        if non_skill_missing_kw:
            recommendations.append(
                f"Incorporate relevant role terminology where accurate: {', '.join(non_skill_missing_kw[:5])}."
            )
        if not exp_met:
            recommendations.append(f"Clarify experience alignment ({jd_exp_desc}) with dates and outcomes.")
        if not edu_met:
            recommendations.append(f"Explicitly list your degree/academic qualification matching '{jd_edu_desc}'.")
        if project_rel_pct < 40 and parsed["has_projects"]:
            recommendations.append("Tailor project bullet points to emphasize technologies requested in this job.")
        if not recommendations:
            recommendations.append("Strong alignment! Tailor your top summary bullets directly to this role's priorities.")

        return {
            "compatibility_score": compatibility_score,
            "match_percentage": compatibility_score,
            "matched_skills": matched_skills,
            "missing_skills": missing_skills,
            "required_skills": {
                "matched": matched_req,
                "missing": missing_req,
            },
            "preferred_skills": {
                "matched": matched_pref,
                "missing": missing_pref,
            },
            "matched_keywords": matched_keywords,
            "missing_keywords": missing_keywords,
            "experience_requirement": {
                "met": exp_met,
                "jd_requirement": jd_exp_desc,
                "detail": exp_detail,
            },
            "education_requirement": {
                "met": edu_met,
                "jd_requirement": jd_edu_desc,
                "detail": edu_detail,
            },
            "project_relevance": {
                "score": project_rel_pct,
                "matched_terms": project_matched_terms,
                "detail": project_detail,
            },
            "recommendations": recommendations,
        }
import re
from functools import lru_cache

SKILL_ALIASES: dict[str, tuple[str, ...]] = {
    "postgresql": ("postgresql", "postgres"),
    "kubernetes": ("kubernetes", "k8s"),
    "react": ("react", "react.js", "reactjs"),
    "node.js": ("node.js", "nodejs", "node js", "node"),
    "rest api": ("rest api", "rest apis", "restful api", "restful apis", "restful"),
}

# Compound "* API" expressions whose trailing "api" token should not also count as standalone "API".
COMPOUND_API_TERM_RE = re.compile(
    r"\b(?:rest(?:ful)?|graphql|openai|web|soap|grpc)\s+apis?\b",
    re.IGNORECASE,
)


@lru_cache(maxsize=512)
def _compile_skill_pattern(skill_lower: str) -> re.Pattern:
    """Compile a boundary-safe regex pattern that handles symbolic skills like C++, C#, Node.js, and .NET."""
    escaped = re.escape(skill_lower)
    # Single-character language names (C, R) must not match inside dashed/dotted tokens like Objective-C or R.D.
    if len(skill_lower) == 1:
        return re.compile(rf"(?<![a-z0-9_+#.\-/]){escaped}(?![a-z0-9_+#.\-])")
    return re.compile(rf"(?<![a-z0-9_+#.]){escaped}(?!(?:[a-z0-9_+#]|\.[a-z0-9_]))")


def _variants_for(skill_lower: str) -> tuple[str, ...]:
    return SKILL_ALIASES.get(skill_lower, (skill_lower,))


def _find_variant_spans(skill_lower: str, text_lower: str) -> list[tuple[int, int]]:
    spans: list[tuple[int, int]] = []
    for variant in _variants_for(skill_lower):
        for match in _compile_skill_pattern(variant).finditer(text_lower):
            spans.append((match.start(), match.end()))
    return spans


def skill_in_text(skill: str, text_lower: str) -> bool:
    """Return True when skill (or a recognized alias) appears as a standalone technical term."""
    if not skill or not text_lower:
        return False
    cleaned = skill.strip().lower()
    if not cleaned:
        return False
    return any(_compile_skill_pattern(v).search(text_lower) is not None for v in _variants_for(cleaned))


def find_skills_in_text(skills: list[str] | tuple[str, ...] | set[str], text: str) -> list[str]:
    """Return matched skills in order, resolving aliases and avoiding REST API / API double counting."""
    if not text:
        return []
    text_lower = text.lower()

    # Pre-collect spans of compound API phrases (REST API, RESTful APIs, OpenAI API, etc.)
    # so standalone "API" is only matched when an independent API mention exists outside them.
    compound_api_spans: list[tuple[int, int]] = [
        (m.start(), m.end()) for m in COMPOUND_API_TERM_RE.finditer(text_lower)
    ]
    for skill in skills:
        key = skill.strip().lower()
        if key != "api" and key.endswith(" api"):
            compound_api_spans.extend(_find_variant_spans(key, text_lower))

    found = []
    seen = set()
    for skill in skills:
        key = skill.strip().lower()
        if not key or key in seen:
            continue

        if key == "api":
            api_spans = _find_variant_spans("api", text_lower)
            has_independent_api = any(
                not any(cs <= start and end <= ce for cs, ce in compound_api_spans)
                for start, end in api_spans
            )
            if has_independent_api:
                seen.add(key)
                found.append(skill)
            continue

        if skill_in_text(skill, text_lower):
            seen.add(key)
            found.append(skill)
    return found

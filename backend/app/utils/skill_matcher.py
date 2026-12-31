import re
from functools import lru_cache


@lru_cache(maxsize=512)
def _compile_skill_pattern(skill_lower: str) -> re.Pattern:
    """Compile a boundary-safe regex pattern that handles symbolic skills like C++, C#, Node.js, and .NET."""
    escaped = re.escape(skill_lower)
    # Single-character language names (C, R) must not match inside dashed/dotted tokens like Objective-C or R.D.
    if len(skill_lower) == 1:
        return re.compile(rf"(?<![a-z0-9_+#.\-/]){escaped}(?![a-z0-9_+#.\-])")
    return re.compile(rf"(?<![a-z0-9_+#.]){escaped}(?!(?:[a-z0-9_+#]|\.[a-z0-9_]))")


def skill_in_text(skill: str, text_lower: str) -> bool:
    """Return True when skill appears as a standalone technical term in lowercased text."""
    if not skill or not text_lower:
        return False
    cleaned = skill.strip().lower()
    if not cleaned:
        return False
    return bool(_compile_skill_pattern(cleaned).search(text_lower))


def find_skills_in_text(skills: list[str] | tuple[str, ...] | set[str], text: str) -> list[str]:
    """Return skills from `skills` that appear in `text`, preserving order and deduplicating case-insensitively."""
    if not text:
        return []
    text_lower = text.lower()
    found = []
    seen = set()
    for skill in skills:
        key = skill.strip().lower()
        if not key or key in seen:
            continue
        if skill_in_text(skill, text_lower):
            seen.add(key)
            found.append(skill)
    return found

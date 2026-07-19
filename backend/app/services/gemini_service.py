import json
import re

import google.generativeai as genai
from fastapi import HTTPException, status

from app.config import settings

_configured = False


def _ensure_configured() -> None:
    global _configured
    if not settings.gemini_api_key:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="GEMINI_API_KEY is not configured on the server.",
        )
    if not _configured:
        genai.configure(api_key=settings.gemini_api_key)
        _configured = True


def _extract_json(raw_text: str) -> str:
    """Gemini sometimes wraps JSON in markdown code fences; strip them."""
    text = raw_text.strip()
    text = re.sub(r"^```(?:json)?", "", text).strip()
    text = re.sub(r"```$", "", text).strip()
    return text


def generate_questions(job_role: str, experience_level: str, question_count: int) -> list[dict]:
    _ensure_configured()

    model = genai.GenerativeModel(settings.gemini_model)

    prompt = f"""You are an expert technical interviewer.
Generate exactly {question_count} high-quality technical interview questions
(with complete, correct, and concise answers) for the following candidate profile:

Job role: {job_role}
Experience level: {experience_level}

Rules:
- Mix conceptual, practical, and scenario-based questions appropriate for the experience level.
- Each answer should be thorough enough to actually teach the concept (3-6 sentences,
  or short bullet points / code snippets where helpful).
- Return ONLY valid JSON, no markdown fences, no commentary, in exactly this shape:

{{
  "questions": [
    {{"question": "...", "answer": "..."}}
  ]
}}
"""

    try:
        response = model.generate_content(prompt)
        raw_text = response.text or ""
    except Exception as exc:  # noqa: BLE001
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail=f"Failed to reach Gemini API: {exc}",
        ) from exc

    cleaned = _extract_json(raw_text)

    try:
        data = json.loads(cleaned)
        questions = data["questions"]
        if not isinstance(questions, list) or not questions:
            raise ValueError("Empty questions list")
    except (json.JSONDecodeError, KeyError, ValueError) as exc:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Gemini returned an unexpected response format. Please try again.",
        ) from exc

    normalized = []
    for item in questions[:question_count]:
        q = str(item.get("question", "")).strip()
        a = str(item.get("answer", "")).strip()
        if q and a:
            normalized.append({"question": q, "answer": a})

    if not normalized:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Gemini did not return any usable questions. Please try again.",
        )

    return normalized


def generate_explanation(topic: str, context: str | None = None) -> str:
    _ensure_configured()

    model = genai.GenerativeModel(settings.gemini_model)

    context_block = f"\nAdditional context (interview question/answer this relates to):\n{context}\n" if context else ""

    prompt = f"""You are a patient technical mentor helping someone prepare for interviews.
Explain the following concept clearly and simply, as if teaching it for the first time.
Use short paragraphs and/or bullet points, include a small example if useful, and keep it
focused (roughly 120-250 words).
{context_block}
Concept to explain: {topic}

Return plain text only (no markdown headers, no JSON).
"""

    try:
        response = model.generate_content(prompt)
        text = (response.text or "").strip()
    except Exception as exc:  # noqa: BLE001
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail=f"Failed to reach Gemini API: {exc}",
        ) from exc

    if not text:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Gemini did not return an explanation. Please try again.",
        )

    return text

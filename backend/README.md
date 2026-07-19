# AI Interview Prep — Backend

FastAPI + SQLite backend for the AI Interview Prep app. Uses `uv` for dependency
management, `argon2` for password hashing, JWT for auth, and the Gemini API for
generating interview questions/answers and on-demand explanations.

## Setup

```bash
cd backend
uv sync
cp .env.example .env
# edit .env and set SECRET_KEY and GEMINI_API_KEY
```

## Run (dev)

```bash
uv run uvicorn app.main:app --reload
```

API docs will be available at http://127.0.0.1:8000/docs

## Project layout

```
app/
  main.py          FastAPI app + CORS + router registration
  config.py        Settings loaded from .env
  database.py      SQLite engine/session setup
  models.py        SQLAlchemy models (User, InterviewSession, Question)
  schemas.py       Pydantic request/response models
  security.py      Argon2 hashing + JWT helpers
  deps.py          get_db / get_current_user dependencies
  routers/
    auth.py        /auth/register, /auth/login, /auth/me
    sessions.py     /sessions (create/list/get/delete) — generates Q&A via Gemini
    questions.py    /questions/pinned, /questions/{id}/pin
    explain.py      /explain — on-demand AI concept explanations
  services/
    gemini_service.py   Gemini API wrapper (question generation + explanations)
```

## Notes

- The SQLite file (`interview_prep.db`) is created automatically on first run.
- All `/sessions`, `/questions`, and `/explain` routes require a `Bearer` JWT
  from `/auth/login` or `/auth/register`.

from datetime import datetime

from pydantic import BaseModel, EmailStr, Field


# ---------- Auth ----------

class UserRegister(BaseModel):
    full_name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    id: str
    full_name: str
    email: EmailStr
    created_at: datetime

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut


# ---------- Questions ----------

class QuestionOut(BaseModel):
    id: str
    question_text: str
    answer_text: str
    is_pinned: bool
    order_index: int

    class Config:
        from_attributes = True


class QuestionPinUpdate(BaseModel):
    is_pinned: bool


# ---------- Sessions ----------

class SessionCreate(BaseModel):
    job_role: str = Field(min_length=2, max_length=150)
    experience_level: str = Field(min_length=2, max_length=50)
    question_count: int = Field(default=8, ge=3, le=20)


class SessionOut(BaseModel):
    id: str
    job_role: str
    experience_level: str
    question_count: int
    created_at: datetime

    class Config:
        from_attributes = True


class SessionDetailOut(SessionOut):
    questions: list[QuestionOut] = []


# ---------- Explain ----------

class ExplainRequest(BaseModel):
    topic: str = Field(min_length=2, max_length=500)
    context: str | None = Field(default=None, max_length=2000)


class ExplainResponse(BaseModel):
    explanation: str

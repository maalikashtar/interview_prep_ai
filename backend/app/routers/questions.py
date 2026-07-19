from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session, joinedload

from app.deps import get_current_user, get_db
from app.models import InterviewSession, Question, User
from app.schemas import QuestionOut, QuestionPinUpdate

router = APIRouter(prefix="/questions", tags=["questions"])


def _get_owned_question(question_id: str, db: Session, user: User) -> Question:
    question = (
        db.query(Question)
        .join(InterviewSession)
        .filter(Question.id == question_id, InterviewSession.user_id == user.id)
        .first()
    )
    if not question:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Question not found.")
    return question


@router.get("/pinned", response_model=list[QuestionOut])
def list_pinned_questions(
    db: Session = Depends(get_db), current_user: User = Depends(get_current_user)
):
    questions = (
        db.query(Question)
        .join(InterviewSession)
        .filter(InterviewSession.user_id == current_user.id, Question.is_pinned.is_(True))
        .order_by(Question.created_at.desc())
        .all()
    )
    return questions


@router.patch("/{question_id}/pin", response_model=QuestionOut)
def set_pin(
    question_id: str,
    payload: QuestionPinUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    question = _get_owned_question(question_id, db, current_user)
    question.is_pinned = payload.is_pinned
    db.commit()
    db.refresh(question)
    return question

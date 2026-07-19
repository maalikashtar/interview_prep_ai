from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session, selectinload

from app.deps import get_current_user, get_db
from app.models import InterviewSession, Question, User
from app.schemas import SessionCreate, SessionDetailOut, SessionOut
from app.services.gemini_service import generate_questions

router = APIRouter(prefix="/sessions", tags=["sessions"])


@router.post("", response_model=SessionDetailOut, status_code=status.HTTP_201_CREATED)
def create_session(
    payload: SessionCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    generated = generate_questions(
        job_role=payload.job_role,
        experience_level=payload.experience_level,
        question_count=payload.question_count,
    )

    session = InterviewSession(
        user_id=current_user.id,
        job_role=payload.job_role.strip(),
        experience_level=payload.experience_level.strip(),
        question_count=len(generated),
    )
    db.add(session)
    db.flush()  # get session.id before adding questions

    for idx, item in enumerate(generated):
        db.add(
            Question(
                session_id=session.id,
                order_index=idx,
                question_text=item["question"],
                answer_text=item["answer"],
            )
        )

    db.commit()
    db.refresh(session)
    return session


@router.get("", response_model=list[SessionOut])
def list_sessions(
    db: Session = Depends(get_db), current_user: User = Depends(get_current_user)
):
    sessions = (
        db.query(InterviewSession)
        .filter(InterviewSession.user_id == current_user.id)
        .order_by(InterviewSession.created_at.desc())
        .all()
    )
    return sessions


@router.get("/{session_id}", response_model=SessionDetailOut)
def get_session(
    session_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    session = (
        db.query(InterviewSession)
        .options(selectinload(InterviewSession.questions))
        .filter(InterviewSession.id == session_id, InterviewSession.user_id == current_user.id)
        .first()
    )
    if not session:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Session not found.")
    return session


@router.delete("/{session_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_session(
    session_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    session = (
        db.query(InterviewSession)
        .filter(InterviewSession.id == session_id, InterviewSession.user_id == current_user.id)
        .first()
    )
    if not session:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Session not found.")

    db.delete(session)
    db.commit()

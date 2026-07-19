from fastapi import APIRouter, Depends

from app.deps import get_current_user
from app.models import User
from app.schemas import ExplainRequest, ExplainResponse
from app.services.gemini_service import generate_explanation

router = APIRouter(prefix="/explain", tags=["explain"])


@router.post("", response_model=ExplainResponse)
def explain_concept(
    payload: ExplainRequest, current_user: User = Depends(get_current_user)
):
    explanation = generate_explanation(topic=payload.topic, context=payload.context)
    return ExplainResponse(explanation=explanation)

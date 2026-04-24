from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from services.gemini_service import generate_content

router = APIRouter()


class ContentRequest(BaseModel):
    niche: str = Field(..., min_length=2, max_length=100, description="Content niche (e.g. fitness, cooking, tech)")
    audience: str = Field(..., min_length=2, max_length=100, description="Target audience description")
    platform: str = Field(..., description="Platform: Instagram or YouTube")

    class Config:
        json_schema_extra = {
            "example": {
                "niche": "fitness & wellness",
                "audience": "busy professionals aged 25-40",
                "platform": "Instagram",
            }
        }


class ContentResponse(BaseModel):
    success: bool
    niche: str
    audience: str
    platform: str
    data: dict


@router.post("/generate", response_model=ContentResponse)
async def generate(request: ContentRequest):
    if request.platform not in ["Instagram", "YouTube"]:
        raise HTTPException(status_code=400, detail="Platform must be 'Instagram' or 'YouTube'")

    try:
        result = await generate_content(
            niche=request.niche,
            audience=request.audience,
            platform=request.platform,
        )
        return ContentResponse(
            success=True,
            niche=request.niche,
            audience=request.audience,
            platform=request.platform,
            data=result,
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Content generation failed: {str(e)}")

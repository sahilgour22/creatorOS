from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.content import router as content_router
import uvicorn

app = FastAPI(
    title="CreatorOS API",
    description="AI-powered content generation for creators",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(content_router, prefix="/api")


@app.get("/")
async def root():
    return {"message": "CreatorOS API is running 🚀", "status": "healthy"}


@app.get("/health")
async def health():
    return {"status": "ok"}


if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)

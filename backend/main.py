from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from services.ai_services import AIService

app = FastAPI()
ai_service = AIService()

origins = [
    "http://localhost:4200"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Question(BaseModel):
    question: str


@app.get("/")
def home():
    return {
        "message": "Welcome to CareerPilot AI Backend"
    }


@app.post("/ask")
def ask_ai(data: Question):

    response = ai_service.get_response(data.question)

    return {
        "answer": response
    }
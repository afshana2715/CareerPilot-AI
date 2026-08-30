import os

from dotenv import load_dotenv
import google.generativeai as genai


load_dotenv()

# Read API Key from .env
API_KEY = os.getenv("GEMINI_API_KEY")

# Configure Gemini
genai.configure(api_key=API_KEY)

model = genai.GenerativeModel("gemini-flash-latest")

class AIService:

   def get_response(self, question):
    try:
        response = model.generate_content(question)
        return response.text

    except Exception as e:
        return f"Error: {str(e)}"
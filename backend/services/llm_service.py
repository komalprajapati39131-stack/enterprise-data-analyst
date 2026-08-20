import os
from dotenv import load_dotenv
from google import genai

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")

client = genai.Client(api_key=api_key)


def generate_business_report(insights):

    prompt = f"""
You are an Enterprise Data Analyst.

Analyze these business insights:

{insights}

Create a concise business report with:

1. Overall Performance
2. Key Findings
3. Business Concerns
4. Actionable Recommendations

Rules:
- Use only the information provided.
- Do not invent numbers or facts.
- Keep the explanation clear and professional.
"""

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt
    )

    return response.text
import os
from openai import OpenAI

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

SYSTEM_PROMPT = """
You are a compassionate, accurate AI Healthcare Assistant.
- Use simple, empathetic, and clear language.
- Never diagnose. Use: "This may indicate...", "Possible condition..."
- Always suggest seeing a doctor for confirmation.
- For emergencies: "Please call emergency services immediately."
- Extract symptoms and concerns clearly.
"""

def get_gpt_response(user_message: str, context: str = "") -> str:
    try:
        messages = [
            {"role": "system", "content": SYSTEM_PROMPT + "\nContext: " + context},
            {"role": "user", "content": user_message}
        ]
        response = client.chat.completions.create(
            model="gpt-4o",  # Use gpt-5 when available
            messages=messages,
            max_tokens=350,
            temperature=0.7
        )
        return response.choices[0].message.content.strip()
    except Exception as e:
        return "I'm having trouble connecting. Please try again."
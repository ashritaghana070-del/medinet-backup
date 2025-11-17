import uuid
from .gpt_service import get_gpt_response
from .biobert_service import extract_medical_entities
from .icd_service import match_icd_codes
from .db_service import db
from ..models.message_model import Message
from ..utils.helpers import clean_text

def process_message(user_text: str, session_id: str = None, image=None):
    if not session_id:
        session_id = str(uuid.uuid4())

    user_text = clean_text(user_text)

    # 1. Extract medical entities using BioBERT
    entities = extract_medical_entities(user_text)
    entity_context = ", ".join(entities) if entities else "No medical terms detected."

    # 2. Match to ICD-11
    icd_matches = match_icd_codes(entities)
    icd_context = ""
    if icd_matches:
        top_match = icd_matches[0]
        icd_context = f"Possible ICD-11 match: {top_match['code']} - {top_match['title']} (Confidence: {top_match['confidence']:.2f})"

    # 3. Combine context
    full_context = f"Symptoms/Entities: {entity_context}. {icd_context}"

    # 4. Get GPT response
    bot_reply = get_gpt_response(user_text, full_context)

    # 5. Log to DB (optional)
    try:
        user_msg = Message(session_id=session_id, sender="user", text=user_text)
        bot_msg = Message(session_id=session_id, sender="bot", text=bot_reply)
        db.session.add(user_msg)
        db.session.add(bot_msg)
        db.session.commit()
    except:
        pass  # Fail silently if DB not available

    return {
        "reply": bot_reply,
        "entities": entities,
        "icd_matches": icd_matches,
        "session_id": session_id
    }
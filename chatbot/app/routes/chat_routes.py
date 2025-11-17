from flask import Blueprint, request, jsonify
from ..services.chatbot_service import process_message

chat_bp = Blueprint('chat', __name__)

@chat_bp.route('/chat', methods=['POST'])
def chat():
    data = request.get_json() or {}
    message = data.get('message', '')
    session_id = data.get('session_id')
    image = request.files.get('image')  # Future: OCR support

    if not message.strip():
        return jsonify({"error": "Message is required"}), 400

    result = process_message(message, session_id, image)

    return jsonify({
        "reply": result["reply"],
        "entities": result["entities"],
        "icd_matches": result["icd_matches"],
        "session_id": result["session_id"]
    })
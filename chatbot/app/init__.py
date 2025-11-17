from flask import Flask
from flask_cors import CORS
from .routes.chat_routes import chat_bp
from .services.db_service import db, init_db

def create_app():
    app = Flask(__name__)
    app.config.from_pyfile('utils/config.py')

    # Enable CORS
    CORS(app, resources={r"/api/*": {"origins": "*"}})

    # Initialize DB
    db.init_app(app)
    with app.app_context():
        init_db()

    # Register routes
    app.register_blueprint(chat_bp, url_prefix='/api')

    return app
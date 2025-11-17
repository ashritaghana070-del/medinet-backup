from flask_sqlalchemy import SQLAlchemy
import os

db = SQLAlchemy()

def init_db():
    from ..models.message_model import Message
    db.create_all()
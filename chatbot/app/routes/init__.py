"""
Routes package initializer.
Imports and exposes all route blueprints for registration in the main app.
"""

from .chat_routes import chat_bp

# Optional: Add more blueprints here in the future
# from .auth_routes import auth_bp
# from .medicine_routes import medicine_bp

__all__ = ["chat_bp"]
import os
from flask import Flask
from app.config import Config
from app.routes import viewer_bp


def create_app() -> Flask:
    app = Flask(
        __name__,
        template_folder=os.path.join(Config.BASE_DIR, 'templates'),
        static_folder=os.path.join(Config.BASE_DIR, 'static')
    )
    app.config.from_object(Config)
    app.register_blueprint(viewer_bp)
    return app
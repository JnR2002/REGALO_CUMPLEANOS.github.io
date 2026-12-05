import os


class Config:
    BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
    PROJECT_ROOT = os.path.abspath(os.path.join(BASE_DIR, '..'))
    UPLOAD_FOLDER = os.path.join(BASE_DIR, 'static', 'uploads')
    DATA_FILE = os.path.join(PROJECT_ROOT, 'data.json')
    TARGET_MONTH = 12
    UNLOCK_HOUR = 0
    UNLOCK_MINUTE = 20
from flask import Blueprint, render_template, jsonify
from app.storage import get_filtered_days_for_viewer

viewer_bp = Blueprint('viewer', __name__)


@viewer_bp.route('/')
def index():
    return render_template('index.html')


@viewer_bp.route('/api/dias', methods=['GET'])
def get_dias():
    return jsonify(get_filtered_days_for_viewer())
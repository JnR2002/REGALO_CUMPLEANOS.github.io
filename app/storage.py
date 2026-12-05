import os
import json
from datetime import datetime
from app.config import Config


def load_all_days() -> dict:
    if not os.path.exists(Config.DATA_FILE):
        return {}
    file_obj = None
    try:
        file_obj = open(Config.DATA_FILE, 'r', encoding='utf-8')
        return json.load(file_obj)
    except (json.JSONDecodeError, OSError):
        return {}
    finally:
        if file_obj is not None:
            file_obj.close()


def get_unlocked_max_day(now: datetime | None = None) -> int:

    current = now or datetime.now()

    if current.month < Config.TARGET_MONTH:
        return 0
    if current.month > Config.TARGET_MONTH:
        return 31

    passed_unlock_time = (
        current.hour > Config.UNLOCK_HOUR
        or (current.hour == Config.UNLOCK_HOUR and current.minute >= Config.UNLOCK_MINUTE)
    )
    max_day = current.day if passed_unlock_time else (current.day - 1)
    return max(0, min(31, max_day))


def get_filtered_days_for_viewer() -> dict:

    raw_days = load_all_days()
    max_unlocked = get_unlocked_max_day()
    now = datetime.now()

    result = {}
    sequence_intact = True

    for day in range(1, 32):
        day_key = str(day)
        entry = raw_days.get(day_key, {})
        has_content = bool(entry.get('carta') or entry.get('imagen') or entry.get('audio'))

        is_time_unlocked = day <= max_unlocked
        is_available = sequence_intact and is_time_unlocked and has_content

        if is_available:
            result[day_key] = {
                'unlocked': True,
                'titulo': entry.get('titulo', f'Recuerdo del día {day}'),
                'carta': entry.get('carta', ''),
                'imagen': entry.get('imagen', ''),
                'audio': entry.get('audio', '')
            }
        else:
            sequence_intact = False
            reason = 'time' if not is_time_unlocked else 'upcoming'
            result[day_key] = {
                'unlocked': False,
                'lock_reason': reason,
                'unlock_label': f"{str(day).zfill(2)} dic · 00:20",
                'titulo': 'Sobre sellado',
                'carta': '',
                'imagen': '',
                'audio': ''
            }

    return {
        'server_time': now.isoformat(),
        'month': now.month,
        'day': now.day,
        'max_unlocked': max_unlocked,
        'days': result
    }
const TOTAL_DAYS = 31;
const SPECIAL_DAYS = [5, 20, 25, 31];

const state = {
    daysData: {},
    maxUnlocked: 0,
    serverMonth: null,
    serverDay: null,
    currentDay: null
};

const KITTY_PHRASES = [
    "Cada día a las 00:20 se desbloquea un nuevo sobre para ti 🎀",
    "Regula la luz de lámpara arriba si lees de madrugada 🕯️",
    "Feliz cumpleaños y feliz Navidad, Lucero ✨",
    "Hay notas de voz escondidas en cada sobre desbloqueado 🎶"
];

document.addEventListener('DOMContentLoaded', () => {
    initLampControl();
    initKittyInteraction();
    initModalControls();
    fetchViewerData();
    // Revisa automáticamente cada 30 segundos por si cruza las 00:20 mientras está dentro
    setInterval(fetchViewerData, 30000);
});

function initLampControl() {
    const slider = document.getElementById('lamp-slider');
    slider.addEventListener('input', (e) => {
        const val = Number(e.target.value);
        const brightness = val / 100;
        const warmth = ((105 - val) / 50) * 0.28;
        document.documentElement.style.setProperty('--lamp-brightness', brightness.toFixed(2));
        document.documentElement.style.setProperty('--lamp-warmth', warmth.toFixed(2));
    });
}

function initKittyInteraction() {
    const kitty = document.getElementById('kitty-companion');
    const speech = document.getElementById('kitty-speech');
    let idx = 0;

    kitty.addEventListener('click', () => {
        idx = (idx + 1) % KITTY_PHRASES.length;
        speech.textContent = KITTY_PHRASES[idx];
    });
}

async function fetchViewerData() {
    try {
        const res = await fetch('/api/dias');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const payload = await res.json();

        const isFirstLoad = state.serverMonth === null;
        state.daysData = payload.days || {};
        state.maxUnlocked = payload.max_unlocked ?? 0;
        state.serverMonth = payload.month;
        state.serverDay = payload.day;

        updateStatusPill();
        renderCalendarGrid();

        if (isFirstLoad) {
            triggerSpecialDateCelebration(payload.month, payload.day);
        }
    } catch (err) {
        console.error('Error cargando calendario:', err);
    }
}

function updateStatusPill() {
    const pill = document.getElementById('unlock-status-pill');
    const unlockedCount = Object.values(state.daysData).filter(d => d.unlocked).length;
    pill.textContent = `✦ ${unlockedCount} de ${TOTAL_DAYS} sobres abiertos`;
}

function renderCalendarGrid() {
    const grid = document.getElementById('days-grid');
    grid.innerHTML = '';

    for (let day = 1; day <= TOTAL_DAYS; day++) {
        const entry = state.daysData[String(day)] || { unlocked: false };
        const isUnlocked = Boolean(entry.unlocked);
        const sealIcon = isUnlocked ? (SPECIAL_DAYS.includes(day) ? '🦋' : '❄') : '🔒';

        const card = document.createElement('button');
        card.type = 'button';
        card.className = `envelope-card ${isUnlocked ? '' : 'locked'}`;

        if (isUnlocked) {
            card.innerHTML = `
                <div class="card-tape"></div>
                <div class="card-top-row">
                    <span class="env-number">${String(day).padStart(2, '0')}</span>
                    <span class="wax-seal">${sealIcon}</span>
                </div>
                <p class="env-preview-title">${entry.titulo}</p>
                <span class="env-cta">
                    ABRIR CARTA →
                    ${entry.imagen ? '📷' : ''}
                    ${entry.audio ? '🎵' : ''}
                </span>
            `;
            card.addEventListener('click', () => openDayModal(day));
        } else {
            const subLabel = entry.lock_reason === 'time'
                ? `Disponible ${entry.unlock_label}`
                : 'Aún escribiéndose con cariño...';
            card.innerHTML = `
                <div class="card-tape"></div>
                <div class="card-top-row">
                    <span class="env-number">${String(day).padStart(2, '0')}</span>
                    <span class="wax-seal">${sealIcon}</span>
                </div>
                <p class="env-preview-title">${subLabel}</p>
                <span class="env-cta">SOBRE SELLADO</span>
            `;
            card.addEventListener('click', () => handleLockedClick(card, day, entry));
        }

        grid.appendChild(card);
    }
}

let toastTimer = null;
function handleLockedClick(cardEl, day, entry) {
    cardEl.classList.remove('shake');
    void cardEl.offsetWidth;
    cardEl.classList.add('shake');

    const toast = document.getElementById('locked-toast');
    if (entry.lock_reason === 'time') {
        toast.textContent = `🔒 El sobre ${String(day).padStart(2, '0')} se abre el ${day} de diciembre a partir de las 00:20.`;
    } else {
        toast.textContent = `🕯️ Este sobre se habilitará en orden cuando los días anteriores estén listos.`;
    }

    toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add('hidden'), 3800);
}

/* Animación de 1 minuto (60,000 ms) para 5 dic, 25 dic y 1 ene */
function triggerSpecialDateCelebration(month, day) {
    let config = null;

    if (month === 12 && day === 5) {
        config = {
            tag: '05 DE DICIEMBRE · TU DÍA',
            title: '¡Feliz Cumpleaños, Lucero! 🎂',
            subtitle: 'Hoy celebramos tu vida, tu camino y todo lo increíble que eres.',
            colors: ['#f4b8c8', '#d6cdea', '#ffe599', '#ffffff']
        };
    } else if (month === 12 && day === 25) {
        config = {
            tag: '25 DE DICIEMBRE · NAVIDAD',
            title: '¡Feliz Navidad! 🎄✨',
            subtitle: 'Que esta noche esté llena de paz, luz cálida y momentos bonitos.',
            colors: ['#b8e0d2', '#f4b8c8', '#ffe599', '#ffffff']
        };
    } else if (month === 1 && day === 1) {
        config = {
            tag: '01 DE ENERO · NUEVO COMIENZO',
            title: '¡Feliz Año Nuevo! 🎆✨',
            subtitle: 'Por un año lleno de metas cumplidas, salud y mucha felicidad.',
            colors: ['#ffe599', '#d6cdea', '#f4b8c8', '#b8e0d2']
        };
    }

    if (!config) return;

    const overlay = document.getElementById('celebration-overlay');
    const closeBtn = document.getElementById('close-celebration-btn');
    document.getElementById('celebration-tag').textContent = config.tag;
    document.getElementById('celebration-title').textContent = config.title;
    document.getElementById('celebration-subtitle').textContent = config.subtitle;

    overlay.classList.remove('hidden');
    const stopParticles = startCelebrationParticles(config.colors);

    const dismiss = () => {
        stopParticles();
        overlay.classList.add('hidden');
    };

    closeBtn.addEventListener('click', dismiss, { once: true });
    // Se cierra automáticamente tras 1 minuto exacto (60,000 ms)
    setTimeout(dismiss, 60000);
}

function startCelebrationParticles(colors) {
    const canvas = document.getElementById('celebration-canvas');
    const ctx = canvas.getContext('2d');
    let running = true;

    const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 75 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        r: Math.random() * 4 + 2,
        speedY: Math.random() * 1.6 + 0.7,
        speedX: (Math.random() - 0.5) * 0.8,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.6 + 0.4
    }));

    function animate() {
        if (!running) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (const p of particles) {
            p.y += p.speedY;
            p.x += p.speedX;
            if (p.y > canvas.height) {
                p.y = -10;
                p.x = Math.random() * canvas.width;
            }
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.alpha;
            ctx.fill();
        }
        requestAnimationFrame(animate);
    }

    animate();

    return () => {
        running = false;
        window.removeEventListener('resize', resize);
    };
}

function formatSeconds(sec) {
    if (!Number.isFinite(sec)) return '0:00';
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    return `${mins}:${String(secs).padStart(2, '0')}`;
}

function initModalControls() {
    const modal = document.getElementById('letter-modal');
    const closeBtn = document.getElementById('close-modal-btn');
    const audio = document.getElementById('modal-audio');
    const playBtn = document.getElementById('play-pause-btn');
    const progress = document.getElementById('audio-progress');
    const timeLabel = document.getElementById('audio-time');

    const closeModal = () => {
        audio.pause();
        playBtn.textContent = '▶';
        modal.classList.add('hidden');
    };

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    playBtn.addEventListener('click', () => {
        if (audio.paused) {
            audio.play();
            playBtn.textContent = '❚❚';
        } else {
            audio.pause();
            playBtn.textContent = '▶';
        }
    });

    audio.addEventListener('loadedmetadata', () => {
        timeLabel.textContent = `0:00 / ${formatSeconds(audio.duration)}`;
    });

    audio.addEventListener('timeupdate', () => {
        if (audio.duration) {
            progress.value = (audio.currentTime / audio.duration) * 100;
            timeLabel.textContent = `${formatSeconds(audio.currentTime)} / ${formatSeconds(audio.duration)}`;
        }
    });

    audio.addEventListener('ended', () => {
        playBtn.textContent = '▶';
        progress.value = 0;
    });

    progress.addEventListener('input', () => {
        if (audio.duration) {
            audio.currentTime = (progress.value / 100) * audio.duration;
        }
    });
}

function openDayModal(day) {
    const entry = state.daysData[String(day)];
    if (!entry || !entry.unlocked) return;

    state.currentDay = day;
    const paddedDay = String(day).padStart(2, '0');
    const titleText = entry.titulo || `Recuerdo del día ${day}`;

    document.getElementById('modal-day-seal').textContent = day;
    document.getElementById('modal-day-badge').textContent = `NOCHE ${paddedDay} · DICIEMBRE`;
    document.getElementById('modal-title').textContent = titleText;
    document.getElementById('modal-letter-text').textContent = entry.carta;

    const polaroid = document.getElementById('polaroid-wrapper');
    const imgEl = document.getElementById('modal-image');
    const captionEl = document.getElementById('polaroid-caption');
    if (entry.imagen) {
        imgEl.src = entry.imagen;
        captionEl.textContent = `Noche ${paddedDay} · ${titleText}`;
        polaroid.classList.remove('hidden');
    } else {
        polaroid.classList.add('hidden');
    }

    const audioBox = document.getElementById('audio-box');
    const audioEl = document.getElementById('modal-audio');
    const playBtn = document.getElementById('play-pause-btn');
    const trackTitle = document.getElementById('audio-track-title');
    const timeLabel = document.getElementById('audio-time');

    audioEl.pause();
    playBtn.textContent = '▶';
    timeLabel.textContent = '0:00 / 0:00';

    if (entry.audio) {
        audioEl.src = entry.audio;
        trackTitle.textContent = `Nota de voz #${day} · ${titleText}`;
        audioBox.classList.remove('hidden');
    } else {
        audioEl.removeAttribute('src');
        audioBox.classList.add('hidden');
    }

    document.getElementById('letter-modal').classList.remove('hidden');
}
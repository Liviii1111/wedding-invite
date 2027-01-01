// ===== 1. INTRO VIDEO (assets/intro.mp4) & MUSIC =====
const INTRO_VIDEO_SRC = 'assets/intro.mp4';
const introScreen = document.getElementById('intro-screen');
const introVideo = document.getElementById('intro-video');
const videoFallback = document.getElementById('video-fallback');
const enterBtn = document.getElementById('enter-btn');
const mainContent = document.getElementById('main-content');
const bgMusic = document.getElementById('bg-music');
const musicToggle = document.getElementById('music-toggle');
const musicIcon = document.getElementById('music-icon');

function tryPlayIntroVideo() {
  if (!introVideo) return;
  const sourceEl = introVideo.querySelector('source');
  if (sourceEl && sourceEl.getAttribute('src') !== INTRO_VIDEO_SRC) {
    sourceEl.setAttribute('src', INTRO_VIDEO_SRC);
    introVideo.load();
  }
  introVideo.muted = true;
  introVideo.play().catch(() => {
    if (videoFallback) videoFallback.classList.remove('hidden');
  });
}

if (introVideo) {
  introVideo.addEventListener('error', () => {
    if (videoFallback) {
      videoFallback.textContent = 'Intro video unavailable — tap “Click Here” to continue';
      videoFallback.classList.remove('hidden');
    }
  });
  window.addEventListener('DOMContentLoaded', tryPlayIntroVideo);
}

enterBtn.addEventListener('click', () => {
  if (introVideo) introVideo.pause();
  introScreen.style.opacity = '0';
  setTimeout(() => {
    introScreen.classList.add('hidden');
    mainContent.classList.remove('hidden');
    musicToggle.classList.remove('hidden');
    initRiverPath();
    handleScrollAnimations();
  }, 750);

  bgMusic.volume = 0.5;
  bgMusic.play().catch(() => {});
});

musicToggle.addEventListener('click', () => {
  if (bgMusic.paused) {
    bgMusic.play();
    musicIcon.textContent = '🔊';
  } else {
    bgMusic.pause();
    musicIcon.textContent = '🔇';
  }
});

// ===== 2. FALLING LOTUS PETALS =====
const petalsCanvas = document.getElementById('petals-canvas');
const pCtx = petalsCanvas.getContext('2d');
let petals = [];

function resizePetals() {
  petalsCanvas.width = window.innerWidth;
  petalsCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizePetals);
resizePetals();

const petalColors = [
  'rgba(244, 182, 194, 0.78)',
  'rgba(232, 145, 168, 0.7)',
  'rgba(255, 224, 232, 0.8)'
];

for (let i = 0; i < 28; i++) {
  petals.push({
    x: Math.random() * petalsCanvas.width,
    y: Math.random() * petalsCanvas.height,
    r: 6 + Math.random() * 8,
    speedY: 0.7 + Math.random() * 1.1,
    speedX: Math.random() * 0.8 - 0.4,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.03,
    color: petalColors[Math.floor(Math.random() * petalColors.length)]
  });
}

function drawPetals() {
  pCtx.clearRect(0, 0, petalsCanvas.width, petalsCanvas.height);
  petals.forEach((p) => {
    pCtx.save();
    pCtx.translate(p.x, p.y);
    pCtx.rotate(p.angle);
    pCtx.beginPath();
    pCtx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2);
    pCtx.fillStyle = p.color;
    pCtx.fill();
    pCtx.restore();

    p.y += p.speedY;
    p.x += p.speedX + Math.sin(p.y * 0.015) * 0.35;
    p.angle += p.spin;

    if (p.y > petalsCanvas.height + 20) {
      p.y = -20;
      p.x = Math.random() * petalsCanvas.width;
    }
  });
  requestAnimationFrame(drawPetals);
}
drawPetals();

// ===== 3. THREE SEPARATE LOTUS SCRATCH/TAP REVEAL =====
function drawLotusBlossom(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);
  const cx = w / 2;
  const cy = h * 0.62;

  // Green leaf base
  ctx.save();
  [-0.7, -0.35, 0, 0.35, 0.7].forEach((rot) => {
    ctx.save();
    ctx.translate(cx, cy + 12);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(0, 10, 10, 20, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#c5c78a';
    ctx.fill();
    ctx.restore();
  });

  // Back pink petals
  const backAngles = [-1.05, -0.58, 0, 0.58, 1.05];
  backAngles.forEach((ang) => {
    ctx.save();
    ctx.translate(cx, cy + 8);
    ctx.rotate(ang);
    const grad = ctx.createLinearGradient(0, -48, 0, 8);
    grad.addColorStop(0, '#dc5b84');
    grad.addColorStop(0.55, '#f6b3c6');
    grad.addColorStop(1, '#fff3ee');
    ctx.beginPath();
    ctx.moveTo(0, 6);
    ctx.bezierCurveTo(-18, -10, -16, -38, 0, -50);
    ctx.bezierCurveTo(16, -38, 18, -10, 0, 6);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.restore();
  });

  // Front soft petals
  const frontAngles = [-0.42, 0, 0.42];
  frontAngles.forEach((ang) => {
    ctx.save();
    ctx.translate(cx, cy + 10);
    ctx.rotate(ang);
    const grad = ctx.createLinearGradient(0, -38, 0, 10);
    grad.addColorStop(0, '#ec7fa1');
    grad.addColorStop(0.5, '#fbd0db');
    grad.addColorStop(1, '#fff9f5');
    ctx.beginPath();
    ctx.moveTo(0, 8);
    ctx.bezierCurveTo(-15, -6, -13, -30, 0, -40);
    ctx.bezierCurveTo(13, -30, 15, -6, 0, 8);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.restore();
  });

  // Golden center
  ctx.beginPath();
  ctx.ellipse(cx, cy - 2, 14, 7, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#f2cf4c';
  ctx.fill();
  ctx.restore();
}

function initLotusReveals() {
  const units = document.querySelectorAll('.lotus-reveal-unit');

  units.forEach((unit) => {
    const canvas = unit.querySelector('.lotus-scratch-canvas');
    const ctx = canvas.getContext('2d');
    drawLotusBlossom(ctx, canvas.width, canvas.height);

    let scratching = false;
    let scratchCount = 0;

    function revealUnit() {
      unit.classList.add('revealed');
    }

    function scratchAt(e) {
      if (!scratching || unit.classList.contains('revealed')) return;
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      const x = ((clientX - rect.left) / rect.width) * canvas.width;
      const y = ((clientY - rect.top) / rect.height) * canvas.height;

      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();

      scratchCount++;
      if (scratchCount > 10) revealUnit();
    }

    canvas.addEventListener('click', revealUnit);
    canvas.addEventListener('mousedown', (e) => { scratching = true; scratchAt(e); });
    canvas.addEventListener('mousemove', scratchAt);
    window.addEventListener('mouseup', () => { scratching = false; });

    canvas.addEventListener('touchstart', (e) => { scratching = true; scratchAt(e); }, { passive: true });
    canvas.addEventListener('touchmove', (e) => { e.preventDefault(); scratchAt(e); }, { passive: false });
    window.addEventListener('touchend', () => { scratching = false; });
  });

  const revealAllBtn = document.getElementById('reveal-all-lotuses');
  if (revealAllBtn) {
    revealAllBtn.addEventListener('click', () => {
      units.forEach((u) => u.classList.add('revealed'));
    });
  }
}
initLotusReveals();

// ===== 4. COUNTDOWN TIMER =====
const weddingDate = new Date('2027-03-12T08:00:00+05:30').getTime();

function updateCountdown() {
  const now = Date.now();
  const diff = weddingDate - now;

  if (diff <= 0) {
    document.getElementById('countdown').innerHTML = '<h4>Today is the day! 💍</h4>';
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById('days').textContent = String(days).padStart(2, '0');
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}
setInterval(updateCountdown, 1000);
updateCountdown();

// ===== 5. CURVY RIVER TIMELINE & SLIDING LOTUS =====
let riverPathLength = 0;

function initRiverPath() {
  const progressPath = document.getElementById('river-progress-path');
  if (!progressPath) return;
  riverPathLength = progressPath.getTotalLength();
  progressPath.style.strokeDasharray = `${riverPathLength} ${riverPathLength}`;
  progressPath.style.strokeDashoffset = riverPathLength;
}

function handleScrollAnimations() {
  const reveals = document.querySelectorAll('.reveal, .reveal-item');
  const triggerBottom = window.innerHeight * 0.86;

  reveals.forEach((el) => {
    const top = el.getBoundingClientRect().top;
    if (top < triggerBottom) {
      el.classList.add('visible');
    }
  });

  const timeline = document.getElementById('river-timeline');
  const progressPath = document.getElementById('river-progress-path');
  const lotusRunner = document.getElementById('river-lotus-runner');

  if (timeline && progressPath && riverPathLength > 0) {
    const rect = timeline.getBoundingClientRect();
    const viewMid = window.innerHeight * 0.55;
    const pct = Math.min(1, Math.max(0, (viewMid - rect.top) / rect.height));

    // Draw curvy river line
    progressPath.style.strokeDashoffset = riverPathLength * (1 - pct);

    // Move lotus smoothly along the exact SVG curve
    const pt = progressPath.getPointAtLength(riverPathLength * pct);
    if (lotusRunner) {
      lotusRunner.style.left = `${(pt.x / 360) * 100}%`;
      lotusRunner.style.top = `${(pt.y / 1120) * 100}%`;
      lotusRunner.style.transform = `translate(-50%, -50%) rotate(${Math.sin(pct * Math.PI * 6) * 20}deg)`;
    }

    timeline.querySelectorAll('.river-item').forEach((item) => {
      const itemTop = item.getBoundingClientRect().top;
      item.classList.toggle('active', itemTop < viewMid);
    });
  }
}

window.addEventListener('scroll', handleScrollAnimations, { passive: true });
window.addEventListener('resize', () => {
  initRiverPath();
  handleScrollAnimations();
});
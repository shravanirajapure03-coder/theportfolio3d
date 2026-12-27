(() => {
  'use strict';

  /* ═══════════════════════════════════════════════════════════════════════
     1. SMOOTH SCROLL-ANIMATION ENGINE (74 cleaned 1920x908 frames)
     ═══════════════════════════════════════════════════════════════════════ */
  const FRAME_COUNT = 74;
  const FRAME_PATH = (index) =>
    `frames-clean/ezgif-frame-${String(index + 1).padStart(3, '0')}.jpg`;

  const canvas = document.getElementById('scene');
  const ctx = canvas.getContext('2d', { alpha: false });
  const scrimEl = document.querySelector('.canvas-scrim');
  const progressBar = document.querySelector('.scroll-progress');
  const siteHeader = document.getElementById('site-header');

  const frames = new Array(FRAME_COUNT).fill(null);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let targetFrame = 0;
  let currentFrame = 0;
  let lastDrawnKey = '';
  let rafId = null;
  let lastTime = 0;
  let viewWidth = 0;
  let viewHeight = 0;

  const DAMPING = 10;

  function getScrollProgress() {
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    return Math.min(1, Math.max(0, window.scrollY / maxScroll));
  }

  function updateChrome() {
    const p = getScrollProgress();
    if (progressBar) {
      progressBar.style.width = `${(p * 100).toFixed(2)}%`;
    }
    if (siteHeader) {
      siteHeader.classList.toggle('scrolled', window.scrollY > 28);
    }
    // Keep hero portrait bright & cinematic, gently deepen scrim for cards below
    if (scrimEl) {
      const heroBlend = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.85)));
      const alpha = 0.08 + heroBlend * 0.56;
      scrimEl.style.setProperty('--scrim-alpha', alpha.toFixed(3));
    }
  }

  function findNearestLoaded(index) {
    if (frames[index]) return frames[index];
    for (let offset = 1; offset < FRAME_COUNT; offset++) {
      if (index - offset >= 0 && frames[index - offset]) {
        return frames[index - offset];
      }
      if (index + offset < FRAME_COUNT && frames[index + offset]) {
        return frames[index + offset];
      }
    }
    return null;
  }

  function drawImageCover(img, alpha = 1) {
    if (!img) return;
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    if (!iw || !ih) return;

    const scale = Math.max(viewWidth / iw, viewHeight / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (viewWidth - dw) * 0.5;
    const dy = (viewHeight - dh) * 0.5;

    ctx.globalAlpha = alpha;
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  function render(force = false) {
    const clamped = Math.min(FRAME_COUNT - 1, Math.max(0, currentFrame));
    const lowerIdx = Math.floor(clamped);
    const upperIdx = Math.min(FRAME_COUNT - 1, lowerIdx + 1);
    const frac = clamped - lowerIdx;

    const renderKey = `${lowerIdx}:${upperIdx}:${Math.round(frac * 100)}`;
    if (!force && renderKey === lastDrawnKey) return;

    ctx.globalAlpha = 1;
    ctx.fillStyle = '#05060a';
    ctx.fillRect(0, 0, viewWidth, viewHeight);

    const imgA = findNearestLoaded(lowerIdx);
    const imgB = findNearestLoaded(upperIdx);

    if (!imgA && !imgB) return;

    if (lowerIdx === upperIdx || !imgB || imgA === imgB || frac <= 0.01) {
      drawImageCover(imgA || imgB, 1);
    } else if (frac >= 0.99) {
      drawImageCover(imgB, 1);
    } else {
      drawImageCover(imgA, 1);
      drawImageCover(imgB, frac);
    }

    ctx.globalAlpha = 1;
    lastDrawnKey = renderKey;
  }

  function tick(now) {
    if (!lastTime) lastTime = now;
    const dt = Math.min(0.05, (now - lastTime) * 0.001);
    lastTime = now;

    if (reducedMotion) {
      currentFrame = targetFrame;
      render();
      rafId = null;
      lastTime = 0;
      return;
    }

    const diff = targetFrame - currentFrame;
    if (Math.abs(diff) < 0.001) {
      currentFrame = targetFrame;
      render();
      rafId = null;
      lastTime = 0;
      return;
    }

    const factor = 1 - Math.exp(-DAMPING * dt);
    currentFrame += diff * factor;
    render();

    rafId = requestAnimationFrame(tick);
  }

  function startLoop() {
    if (rafId === null) {
      lastTime = 0;
      rafId = requestAnimationFrame(tick);
    }
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    viewWidth = window.innerWidth;
    viewHeight = window.innerHeight;
    canvas.width = Math.round(viewWidth * dpr);
    canvas.height = Math.round(viewHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    targetFrame = getScrollProgress() * (FRAME_COUNT - 1);
    render(true);
    updateChrome();
  }

  async function loadFrame(index) {
    const url = FRAME_PATH(index);
    try {
      const response = await fetch(url);
      if (!response.ok) return;
      const blob = await response.blob();
      let asset;
      if (typeof createImageBitmap === 'function') {
        asset = await createImageBitmap(blob);
      } else {
        asset = await new Promise((resolve, reject) => {
          const img = new Image();
          img.onload = () => resolve(img);
          img.onerror = reject;
          img.src = URL.createObjectURL(blob);
        });
      }
      frames[index] = asset;
      const activeLow = Math.floor(currentFrame);
      if (index === 0 || Math.abs(index - activeLow) <= 1 || !lastDrawnKey) {
        render(true);
      }
    } catch {
      const img = new Image();
      img.src = url;
      img.onload = () => {
        frames[index] = img;
        render(true);
      };
    }
  }

  function preloadAllFrames() {
    loadFrame(0);
    const indices = [];
    for (let i = 1; i < FRAME_COUNT; i++) indices.push(i);
    const concurrency = 8;
    let cursor = 0;
    function next() {
      if (cursor >= indices.length) return;
      const idx = indices[cursor++];
      loadFrame(idx).finally(next);
    }
    for (let w = 0; w < concurrency; w++) next();
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  canvas.addEventListener('dblclick', toggleFullscreen);
  window.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.key === 'f' || e.key === 'F') {
      toggleFullscreen();
    }
  });

  window.addEventListener(
    'scroll',
    () => {
      targetFrame = getScrollProgress() * (FRAME_COUNT - 1);
      updateChrome();
      startLoop();
    },
    { passive: true }
  );

  window.addEventListener('resize', resize, { passive: true });

  resize();
  currentFrame = targetFrame;
  preloadAllFrames();
  startLoop();

  /* ═══════════════════════════════════════════════════════════════════════
     2. ORIGINAL SVG PROJECT CONCEPT ARTWORK
     ═══════════════════════════════════════════════════════════════════════ */
  const ARTWORK = {
    smarthomex: () => `
      <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concept dashboard visual for SmartHomeX AI">
        <defs>
          <linearGradient id="shxBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0e1320"/>
            <stop offset="100%" stop-color="#171018"/>
          </linearGradient>
          <linearGradient id="shxAccent" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#ff6b3d"/>
            <stop offset="100%" stop-color="#ff9966"/>
          </linearGradient>
        </defs>
        <rect width="480" height="300" fill="url(#shxBg)"/>
        <circle cx="390" cy="40" r="110" fill="#ff6b3d" opacity="0.1"/>
        <circle cx="60" cy="260" r="120" fill="#9b8cff" opacity="0.12"/>
        <!-- Dashboard Shell -->
        <rect x="28" y="28" width="424" height="244" rx="14" fill="rgba(12,15,24,0.88)" stroke="rgba(255,255,255,0.12)"/>
        <rect x="44" y="46" width="120" height="10" rx="5" fill="#f4f5f7" opacity="0.88"/>
        <rect x="44" y="62" width="76" height="6" rx="3" fill="#ff6b3d" opacity="0.8"/>
        <circle cx="422" cy="52" r="5" fill="#3ee8a6"/>
        <text x="380" y="56" fill="#9aa4b4" font-family="IBM Plex Mono, monospace" font-size="9">ESP32</text>
        <!-- 4 Relay Tiles -->
        <g font-family="IBM Plex Mono, monospace" font-size="9">
          <rect x="44" y="88" width="90" height="64" rx="10" fill="rgba(255,107,61,0.14)" stroke="rgba(255,107,61,0.5)"/>
          <circle cx="60" cy="105" r="5" fill="#ff6b3d"/>
          <text x="54" y="130" fill="#f4f5f7" font-weight="600">LIGHT</text>
          <text x="54" y="143" fill="#ff9f80">ON</text>
          <rect x="145" y="88" width="90" height="64" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)"/>
          <circle cx="161" cy="105" r="5" fill="#9b8cff"/>
          <text x="155" y="130" fill="#f4f5f7" font-weight="600">FAN</text>
          <text x="155" y="143" fill="#9aa4b4">RELAY 2</text>
          <rect x="246" y="88" width="90" height="64" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)"/>
          <circle cx="262" cy="105" r="5" fill="#3ee8a6"/>
          <text x="256" y="130" fill="#f4f5f7" font-weight="600">MOTOR</text>
          <text x="256" y="143" fill="#9aa4b4">RELAY 3</text>
          <rect x="347" y="88" width="89" height="64" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)"/>
          <circle cx="363" cy="105" r="5" fill="#6bc5ff"/>
          <text x="357" y="130" fill="#f4f5f7" font-weight="600">EXHAUST</text>
          <text x="357" y="143" fill="#9aa4b4">RELAY 4</text>
        </g>
        <!-- Sensor Bars -->
        <g font-family="IBM Plex Mono, monospace" font-size="9">
          <rect x="44" y="168" width="191" height="86" rx="10" fill="rgba(255,255,255,0.035)" stroke="rgba(255,255,255,0.09)"/>
          <text x="58" y="190" fill="#9aa4b4">DHT11 · TEMP / HUM</text>
          <rect x="58" y="205" width="150" height="6" rx="3" fill="rgba(255,255,255,0.1)"/>
          <rect x="58" y="205" width="96" height="6" rx="3" fill="url(#shxAccent)"/>
          <text x="58" y="232" fill="#9aa4b4">MQ-2 · GAS INTERLOCK</text>
          <rect x="58" y="241" width="150" height="5" rx="2.5" fill="rgba(62,232,166,0.28)"/>
          <rect x="246" y="168" width="190" height="86" rx="10" fill="rgba(255,255,255,0.035)" stroke="rgba(255,255,255,0.09)"/>
          <text x="260" y="190" fill="#9aa4b4">INA219 · POWER FLOW</text>
          <polyline points="260,236 286,226 312,230 338,208 364,218 390,198 420,210" fill="none" stroke="#9b8cff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      </svg>`,

    offershield: () => `
      <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concept analysis visual for OfferShield AI">
        <defs>
          <linearGradient id="osBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#131020"/>
            <stop offset="100%" stop-color="#0b111c"/>
          </linearGradient>
        </defs>
        <rect width="480" height="300" fill="url(#osBg)"/>
        <circle cx="90" cy="60" r="110" fill="#9b8cff" opacity="0.14"/>
        <circle cx="410" cy="240" r="110" fill="#ff6b3d" opacity="0.11"/>
        <!-- Document Panel -->
        <rect x="34" y="34" width="218" height="232" rx="14" fill="rgba(14,16,26,0.9)" stroke="rgba(255,255,255,0.12)"/>
        <rect x="52" y="54" width="90" height="8" rx="4" fill="#f4f5f7" opacity="0.85"/>
        <rect x="52" y="72" width="174" height="5" rx="2.5" fill="rgba(255,255,255,0.18)"/>
        <rect x="52" y="85" width="152" height="5" rx="2.5" fill="rgba(255,255,255,0.14)"/>
        <rect x="52" y="106" width="180" height="26" rx="6" fill="rgba(255,107,61,0.14)" stroke="rgba(255,107,61,0.42)"/>
        <rect x="62" y="116" width="128" height="5" rx="2.5" fill="#ff9d7a"/>
        <rect x="52" y="146" width="166" height="5" rx="2.5" fill="rgba(255,255,255,0.14)"/>
        <rect x="52" y="160" width="144" height="5" rx="2.5" fill="rgba(255,255,255,0.12)"/>
        <rect x="52" y="180" width="180" height="26" rx="6" fill="rgba(155,140,255,0.14)" stroke="rgba(155,140,255,0.4)"/>
        <rect x="62" y="190" width="110" height="5" rx="2.5" fill="#c7beff"/>
        <rect x="52" y="224" width="92" height="24" rx="12" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)"/>
        <text x="68" y="239" fill="#cfd5e2" font-family="IBM Plex Mono, monospace" font-size="8.5">SAMPLE TEXT</text>
        <!-- Risk Gauge Panel -->
        <rect x="270" y="34" width="176" height="128" rx="14" fill="rgba(14,16,26,0.9)" stroke="rgba(255,255,255,0.12)"/>
        <text x="288" y="57" fill="#9aa4b4" font-family="IBM Plex Mono, monospace" font-size="8.5">RISK INDICATOR</text>
        <path d="M 306 130 A 52 52 0 0 1 410 130" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="10" stroke-linecap="round"/>
        <path d="M 306 130 A 52 52 0 0 1 384 85" fill="none" stroke="#ff6b3d" stroke-width="10" stroke-linecap="round"/>
        <text x="358" y="128" text-anchor="middle" fill="#f4f5f7" font-family="Space Grotesk, sans-serif" font-size="14" font-weight="700">REVIEW</text>
        <!-- TruVexa Bubble -->
        <rect x="270" y="178" width="176" height="88" rx="14" fill="rgba(155,140,255,0.14)" stroke="rgba(155,140,255,0.4)"/>
        <circle cx="290" cy="199" r="6" fill="#9b8cff"/>
        <text x="303" y="202" fill="#f4f5f7" font-family="IBM Plex Mono, monospace" font-size="9" font-weight="600">TruVexa AI</text>
        <rect x="286" y="216" width="138" height="5" rx="2.5" fill="rgba(255,255,255,0.35)"/>
        <rect x="286" y="229" width="118" height="5" rx="2.5" fill="rgba(255,255,255,0.22)"/>
        <rect x="286" y="242" width="90" height="5" rx="2.5" fill="rgba(255,255,255,0.16)"/>
      </svg>`,

    vision: () => `
      <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concept visual of hand landmark tracking for AI Vision Assistant">
        <defs>
          <linearGradient id="cvBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0b101b"/>
            <stop offset="100%" stop-color="#140d1d"/>
          </linearGradient>
        </defs>
        <rect width="480" height="300" fill="url(#cvBg)"/>
        <!-- Subtle grid -->
        <g stroke="rgba(255,255,255,0.05)" stroke-width="1">
          <line x1="0" y1="60" x2="480" y2="60"/><line x1="0" y1="120" x2="480" y2="120"/>
          <line x1="0" y1="180" x2="480" y2="180"/><line x1="0" y1="240" x2="480" y2="240"/>
          <line x1="120" y1="0" x2="120" y2="300"/><line x1="240" y1="0" x2="240" y2="300"/>
          <line x1="360" y1="0" x2="360" y2="300"/>
        </g>
        <!-- Camera Reticle -->
        <g stroke="#ff6b3d" stroke-width="2.5" fill="none" stroke-linecap="round">
          <path d="M40 58 V36 H62"/><path d="M418 36 H440 V58"/>
          <path d="M40 242 V264 H62"/><path d="M418 264 H440 V242"/>
        </g>
        <!-- Hand Landmark Skeleton -->
        <g stroke="#9b8cff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.9">
          <polyline points="210,230 165,195 142,162 126,138"/>
          <polyline points="210,230 190,165 186,120 185,84"/>
          <polyline points="210,230 218,158 220,106 222,68"/>
          <polyline points="210,230 244,164 252,118 258,84"/>
          <polyline points="210,230 266,184 282,150 294,126"/>
          <line x1="165" y1="195" x2="266" y2="184" opacity="0.55"/>
        </g>
        <g fill="#ff6b3d" stroke="#0b0d14" stroke-width="1.5">
          <circle cx="210" cy="230" r="5.5"/>
          <circle cx="165" cy="195" r="4"/><circle cx="142" cy="162" r="4"/><circle cx="126" cy="138" r="4.5"/>
          <circle cx="190" cy="165" r="4"/><circle cx="186" cy="120" r="4"/><circle cx="185" cy="84" r="4.5"/>
          <circle cx="218" cy="158" r="4"/><circle cx="220" cy="106" r="4"/><circle cx="222" cy="68" r="4.5"/>
          <circle cx="244" cy="164" r="4"/><circle cx="252" cy="118" r="4"/><circle cx="258" cy="84" r="4.5"/>
          <circle cx="266" cy="184" r="4"/><circle cx="282" cy="150" r="4"/><circle cx="294" cy="126" r="4.5"/>
        </g>
        <!-- Code tag -->
        <rect x="320" y="206" width="108" height="44" rx="8" fill="rgba(10,12,20,0.86)" stroke="rgba(255,255,255,0.14)"/>
        <text x="332" y="224" fill="#9b8cff" font-family="IBM Plex Mono, monospace" font-size="8.5">cv2 + mp.hands</text>
        <text x="332" y="240" fill="#d6dbe4" font-family="IBM Plex Mono, monospace" font-size="8.5">21 landmarks</text>
      </svg>`,

    esp32: () => `
      <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schematic visual of ESP32 smart home prototype">
        <rect width="480" height="300" fill="#0d111a"/>
        <circle cx="240" cy="150" r="145" fill="#ff6b3d" opacity="0.08"/>
        <!-- Traces -->
        <g stroke="rgba(255,107,61,0.45)" stroke-width="2" fill="none" stroke-linecap="round">
          <path d="M180 120 H110 V88"/><path d="M180 150 H96"/>
          <path d="M180 180 H110 V212"/><path d="M300 120 H368 V88"/>
          <path d="M300 150 H384"/><path d="M300 180 H368 V212"/>
        </g>
        <!-- ESP32 Module -->
        <rect x="180" y="88" width="120" height="124" rx="12" fill="#141926" stroke="rgba(255,255,255,0.22)" stroke-width="1.5"/>
        <rect x="198" y="106" width="84" height="58" rx="6" fill="#23293a" stroke="rgba(255,255,255,0.16)"/>
        <text x="240" y="140" text-anchor="middle" fill="#f4f5f7" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600">ESP32</text>
        <text x="240" y="185" text-anchor="middle" fill="#9aa4b4" font-family="IBM Plex Mono, monospace" font-size="8.5">4-CH RELAY HUB</text>
        <!-- Side Nodes -->
        <g font-family="IBM Plex Mono, monospace" font-size="8.5" text-anchor="middle">
          <rect x="52" y="58" width="76" height="30" rx="8" fill="rgba(155,140,255,0.14)" stroke="rgba(155,140,255,0.42)"/>
          <text x="90" y="77" fill="#e6e2ff">DHT11</text>
          <rect x="36" y="135" width="76" height="30" rx="8" fill="rgba(255,107,61,0.14)" stroke="rgba(255,107,61,0.42)"/>
          <text x="74" y="154" fill="#ffd2c2">MQ-2 GAS</text>
          <rect x="52" y="212" width="76" height="30" rx="8" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.2)"/>
          <text x="90" y="231" fill="#dbe0eb">BUZZER</text>
          <rect x="352" y="58" width="76" height="30" rx="8" fill="rgba(62,232,166,0.12)" stroke="rgba(62,232,166,0.38)"/>
          <text x="390" y="77" fill="#cbffeb">LIGHTS</text>
          <rect x="368" y="135" width="76" height="30" rx="8" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.2)"/>
          <text x="406" y="154" fill="#dbe0eb">FAN</text>
          <rect x="352" y="212" width="76" height="30" rx="8" fill="rgba(255,196,86,0.12)" stroke="rgba(255,196,86,0.38)"/>
          <text x="390" y="231" fill="#ffe5ad">SOLAR</text>
        </g>
      </svg>`,

    sprayer: () => `
      <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Line-art schematic for Smart Agriculture Sprayer prototype">
        <rect width="480" height="300" fill="#0d1216"/>
        <circle cx="360" cy="70" r="110" fill="#3ee8a6" opacity="0.07"/>
        <circle cx="110" cy="240" r="110" fill="#ff6b3d" opacity="0.08"/>
        <!-- Chassis Line Diagram -->
        <g stroke="#d6dbe4" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <rect x="148" y="128" width="184" height="58" rx="12" fill="rgba(255,255,255,0.04)"/>
          <!-- Tank -->
          <rect x="192" y="74" width="96" height="54" rx="10" fill="rgba(155,140,255,0.12)" stroke="#9b8cff"/>
          <!-- Wheels / Motors -->
          <circle cx="176" cy="206" r="24" fill="#141923" stroke="#ff6b3d"/>
          <circle cx="176" cy="206" r="8" fill="#ff6b3d"/>
          <circle cx="304" cy="206" r="24" fill="#141923" stroke="#ff6b3d"/>
          <circle cx="304" cy="206" r="8" fill="#ff6b3d"/>
          <!-- Spray Nozzles -->
          <path d="M148 156 H98 L76 142"/>
          <path d="M332 156 H382 L404 142"/>
        </g>
        <!-- Spray Arcs -->
        <g stroke="#3ee8a6" stroke-width="1.5" stroke-dasharray="3 4" opacity="0.7">
          <line x1="76" y1="142" x2="42" y2="112"/><line x1="76" y1="142" x2="36" y2="148"/><line x1="76" y1="142" x2="46" y2="176"/>
          <line x1="404" y1="142" x2="438" y2="112"/><line x1="404" y1="142" x2="444" y2="148"/><line x1="404" y1="142" x2="434" y2="176"/>
        </g>
        <!-- Labels -->
        <g font-family="IBM Plex Mono, monospace" font-size="8.5" fill="#9aa4b4" text-anchor="middle">
          <text x="240" y="104" fill="#ded8ff">24V PUMP</text>
          <text x="240" y="160" fill="#f4f5f7">WIRELESS CONTROL</text>
          <text x="176" y="252">12V MOTOR</text>
          <text x="304" y="252">12V MOTOR</text>
        </g>
      </svg>`,

    aitools: () => `
      <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mini browser dashboard mockup for Akshay AI Tools">
        <rect width="480" height="300" fill="#0f0f19"/>
        <circle cx="95" cy="55" r="120" fill="#9b8cff" opacity="0.14"/>
        <circle cx="400" cy="240" r="120" fill="#ff6b3d" opacity="0.12"/>
        <rect x="34" y="34" width="412" height="232" rx="14" fill="rgba(13,15,24,0.92)" stroke="rgba(255,255,255,0.14)"/>
        <!-- Browser Top Bar -->
        <circle cx="56" cy="54" r="4" fill="#ff6b3d"/>
        <circle cx="71" cy="54" r="4" fill="#ffc456"/>
        <circle cx="86" cy="54" r="4" fill="#3ee8a6"/>
        <rect x="112" y="45" width="236" height="18" rx="9" fill="rgba(255,255,255,0.06)"/>
        <text x="128" y="57" fill="#a8b0bf" font-family="IBM Plex Mono, monospace" font-size="8.5">akshay-ai-tools.online</text>
        <!-- Tool Grid -->
        <g font-family="IBM Plex Mono, monospace" font-size="9">
          <rect x="52" y="84" width="120" height="74" rx="10" fill="rgba(255,107,61,0.12)" stroke="rgba(255,107,61,0.38)"/>
          <text x="66" y="114" fill="#f4f5f7" font-weight="600">PRODUCTIVITY</text>
          <text x="66" y="131" fill="#ffb399" font-size="7.5">Daily AI helpers</text>
          <rect x="180" y="84" width="120" height="74" rx="10" fill="rgba(155,140,255,0.12)" stroke="rgba(155,140,255,0.38)"/>
          <text x="194" y="114" fill="#f4f5f7" font-weight="600">WRITING</text>
          <text x="194" y="131" fill="#cfc6ff" font-size="7.5">Content utilities</text>
          <rect x="308" y="84" width="120" height="74" rx="10" fill="rgba(255,255,255,0.045)" stroke="rgba(255,255,255,0.12)"/>
          <text x="322" y="114" fill="#f4f5f7" font-weight="600">DEVELOPER</text>
          <text x="322" y="131" fill="#9aa4b4" font-size="7.5">Coding utilities</text>
          <rect x="52" y="170" width="184" height="74" rx="10" fill="rgba(255,255,255,0.045)" stroke="rgba(255,255,255,0.12)"/>
          <text x="66" y="200" fill="#f4f5f7" font-weight="600">DOCUMENTS &amp; TEXT</text>
          <text x="66" y="217" fill="#9aa4b4" font-size="7.5">Student workflows</text>
          <rect x="244" y="170" width="184" height="74" rx="10" fill="rgba(62,232,166,0.09)" stroke="rgba(62,232,166,0.32)"/>
          <text x="258" y="200" fill="#f4f5f7" font-weight="600">CREATIVE AI</text>
          <text x="258" y="217" fill="#a8f5d5" font-size="7.5">Ongoing platform</text>
        </g>
      </svg>`,
  };

  /* ═══════════════════════════════════════════════════════════════════════
     3. VERIFIED PORTFOLIO DATA (verbatim from CLAUDE.md — zero invented facts)
     ═══════════════════════════════════════════════════════════════════════ */
  const PROJECTS = [
    {
      id: 'smarthomex-ai',
      title: 'SmartHomeX AI',
      category: 'IoT · Embedded Systems · Full Stack',
      filters: ['iot', 'fullstack'],
      art: 'smarthomex',
      summary:
        'An ESP32-powered smart-home platform connecting physical devices to a cloud dashboard for remote control, live monitoring and safety alerts.',
      details: [
        'ESP32 with 4-channel relay control for light, fan, motor and exhaust fan.',
        'DHT11 temperature / humidity monitoring and MQ-2 gas detection with a safety interlock concept.',
        'INA219 voltage, current, power and energy monitoring.',
        'React + TypeScript dashboard backed by Supabase / PostgreSQL; ESP32 communicates over Wi-Fi / HTTPS.',
        'Includes voice assistant, scheduling, automation and alerts as part of the described platform.',
        'Engineering focus: sensor integration, relay control, firmware, cloud sync, debugging and safety mechanisms.',
      ],
      stack: ['ESP32', 'React', 'TypeScript', 'Supabase', 'PostgreSQL', 'DHT11 / MQ-2 / INA219'],
      links: [
        { label: 'Project link', url: 'https://lnkd.in/daHh4fUp' },
        { label: 'Open link', url: 'https://lnkd.in/df3aSuM4' },
      ],
    },
    {
      id: 'offershield-ai',
      title: 'OfferShield AI',
      category: 'Generative AI · Full Stack · Hacktoberfest 2026',
      filters: ['ai', 'fullstack'],
      art: 'offershield',
      summary:
        'An AI-assisted job and internship offer analyzer designed to help students spot potential warning signs before trusting an opportunity.',
      details: [
        'AI-assisted risk-indicator tool analyzing offer content for potential recruitment-scam warning signs (not a legal or fraud-certification service).',
        'Includes the TruVexa AI conversational assistant for risk insights and verification recommendations.',
        'Akshay’s role: project lead, frontend and backend integration, AI integration, TruVexa assistant and deployment.',
        'Submitted to Hacktoberfest 2026.',
      ],
      stack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Gemini API', 'InsForge', 'PostgreSQL', 'Vercel'],
      links: [{ label: 'Project link', url: 'https://lnkd.in/dwdDemKb' }],
    },
    {
      id: 'ai-vision-assistant',
      title: 'AI Vision Assistant',
      category: 'Python · Computer Vision',
      filters: ['vision', 'ai'],
      art: 'vision',
      summary:
        'A webcam-based computer-vision project exploring real-time hand tracking and gesture recognition.',
      details: [
        'Real-time hand tracking and basic gesture recognition from live webcam input.',
        'Keyboard-triggered screenshot capture.',
        'Built with Python, OpenCV and MediaPipe.',
        'Learning focus: image processing, hand-landmark detection and practical Python development.',
      ],
      stack: ['Python', 'OpenCV', 'MediaPipe'],
      links: [{ label: 'Project link', url: 'https://lnkd.in/dUw9B9CA' }],
    },
    {
      id: 'esp32-smart-home-prototype',
      title: 'ESP32 Smart Home Automation System',
      category: 'IoT · Hardware Prototyping',
      filters: ['iot'],
      art: 'esp32',
      summary:
        'An earlier hands-on smart-home prototype exploring appliance control, environmental monitoring and connected embedded systems.',
      details: [
        'Earlier physical prototype distinct from the expanded cloud-connected SmartHomeX AI platform.',
        'ESP32 microcontroller and 4-channel relay module with DHT11 temperature/humidity and MQ-2 gas/smoke sensors.',
        'Includes buzzer, fan, lights, exhaust control and solar panel as part of the prototype description.',
        'Focus: hardware wiring, sensor integration, relay control and troubleshooting.',
      ],
      stack: ['ESP32', 'C++ (Arduino)', 'DHT11', 'MQ-2', '4-Channel Relay'],
      links: [{ label: 'Open link', url: 'https://lnkd.in/du83MVAP' }],
    },
    {
      id: 'smart-agriculture-sprayer',
      title: 'Smart Agriculture Sprayer',
      category: 'Agriculture Technology · Wireless Control · Hardware',
      filters: ['iot'],
      art: 'sprayer',
      summary:
        'A wireless agricultural spraying prototype designed to explore controlled spraying and reduce repetitive manual effort.',
      details: [
        'Uses two 12V DC motors, one 24V water pump and two push buttons for front and rear spraying control.',
        'Wireless control concept with manually assembled electrical connections.',
        'Akshay assembled the electrical connections and integrated the motors, pump and control mechanism without a ready-made controller.',
        'Presented strictly as an exploratory hardware prototype.',
      ],
      stack: ['12V DC Motors', '24V Pump', 'Wireless Control', 'Manual Wiring'],
      links: [],
    },
    {
      id: 'akshay-ai-tools',
      title: 'Akshay AI Tools',
      category: 'Web Development · AI Utilities',
      filters: ['ai', 'fullstack'],
      art: 'aitools',
      summary:
        'A personal AI tools platform bringing productivity, content creation, developer and document utilities into one place.',
      details: [
        'Brings together AI-powered productivity, writing/content, developer/coding and document/text utilities.',
        'Built with student-focused and creative AI workflows in mind.',
        'An ongoing personal web development project.',
      ],
      stack: ['Web Development', 'AI Utilities', 'Productivity'],
      links: [{ label: 'Visit website', url: 'https://akshay-ai-tools.online' }],
    },
  ];

  const CERTIFICATES = [
    {
      title: 'Gen AI Certification Program',
      issuer: 'FutureSkills Prime / Nasscom',
      tier: 'Gold Category — 98%',
      tierClass: 'gold',
      date: '11 Dec 2026',
      certId: 'FSP/2026/12/10574929',
      file: 'assets/certificates/gen-ai-certification-gold-98.pdf',
      type: 'pdf',
    },
    {
      title: 'Python Programming for Artificial Intelligence',
      issuer: 'FutureSkills Prime / Nasscom',
      tier: 'Gold Category — 77%',
      tierClass: 'gold',
      date: '11 Dec 2026',
      certId: 'FSP/2026/12/10574528',
      file: 'assets/certificates/python-for-ai-gold-77.pdf',
      type: 'pdf',
    },
    {
      title: 'Course on Python',
      issuer: 'FutureSkills Prime / Nasscom',
      tier: 'Gold Category — 70%',
      tierClass: 'gold',
      date: '11 Dec 2026',
      certId: 'FSP/2026/12/10574829',
      file: 'assets/certificates/python-course-gold-70.pdf',
      type: 'pdf',
    },
    {
      title: 'Full Stack Web Development Hybrid Training Program',
      issuer: 'FutureSkills Prime / Nasscom',
      tier: 'Silver Category — 69%',
      tierClass: 'silver',
      date: '11 Dec 2026',
      certId: 'FSP/2026/12/10574679',
      file: 'assets/certificates/full-stack-web-development-silver-69.pdf',
      type: 'pdf',
    },
    {
      title: 'IoT Workshop — Certificate of Appreciation',
      issuer: 'Robotics and Advanced Technologies Team, NIAT',
      tier: 'Workshop Appreciation',
      tierClass: 'workshop',
      date: '2 Nov 2026',
      certId: '',
      file: 'assets/certificates/niat-iot-workshop-certificate.webp',
      type: 'image',
    },
  ];

  /* ═══════════════════════════════════════════════════════════════════════
     4. RENDER PROJECTS & CERTIFICATES
     ═══════════════════════════════════════════════════════════════════════ */
  const projectsGrid = document.getElementById('projects-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');

  function renderProjects(filter = 'all') {
    const visible =
      filter === 'all'
        ? PROJECTS
        : PROJECTS.filter((p) => p.filters.includes(filter));

    projectsGrid.innerHTML = visible
      .map(
        (p) => `
        <article class="project-card reveal visible">
          <div class="project-visual">
            ${ARTWORK[p.art]()}
            <span class="concept-badge">Concept visual</span>
          </div>
          <div class="project-body">
            <span class="project-category">${p.category}</span>
            <h3 class="project-title">${p.title}</h3>
            <p class="project-summary">${p.summary}</p>
            <div class="project-footer">
              <button class="project-detail-btn" type="button" data-project-id="${p.id}">
                View details →
              </button>
              <div class="project-ext-links">
                ${p.links
                  .slice(0, 2)
                  .map(
                    (l) =>
                      `<a class="icon-link" href="${l.url}" target="_blank" rel="noreferrer">${l.label} ↗</a>`
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </article>`
      )
      .join('');
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.dataset.filter);
    });
  });

  renderProjects('all');

  const certsGrid = document.getElementById('certs-grid');
  certsGrid.innerHTML = CERTIFICATES.map(
    (c, idx) => `
      <article class="cert-card glass-panel reveal">
        <div class="cert-top">
          <span class="cert-badge ${c.tierClass}">${c.tier}</span>
          <span class="cert-date">${c.date}</span>
        </div>
        <h3 class="cert-title">${c.title}</h3>
        <p class="cert-issuer">${c.issuer}</p>
        ${c.certId ? `<p class="cert-id">ID: ${c.certId}</p>` : ''}
        <div class="cert-actions">
          <button class="project-detail-btn" type="button" data-cert-index="${idx}">
            Preview certificate →
          </button>
          <a class="icon-link" href="${c.file}" target="_blank" rel="noreferrer">Open ↗</a>
        </div>
      </article>`
  ).join('');

  /* ═══════════════════════════════════════════════════════════════════════
     5. ACCESSIBLE MODALS (Project Case Study & Certificate Preview)
     ═══════════════════════════════════════════════════════════════════════ */
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalDialog = document.getElementById('modal-dialog');
  const modalContent = document.getElementById('modal-content');
  let lastFocusedEl = null;

  function openModal(html, wide = false) {
    lastFocusedEl = document.activeElement;
    modalDialog.classList.toggle('wide', wide);
    modalContent.innerHTML = html;
    modalBackdrop.classList.add('open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    const closeBtn = modalDialog.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!modalBackdrop.classList.contains('open')) return;
    modalBackdrop.classList.remove('open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    modalContent.innerHTML = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.addEventListener('click', (e) => {
    const projectBtn = e.target.closest('[data-project-id]');
    if (projectBtn) {
      const p = PROJECTS.find((item) => item.id === projectBtn.dataset.projectId);
      if (!p) return;
      openModal(`
        <div class="modal-head">
          <div>
            <span class="project-category">${p.category}</span>
            <h2 id="modal-title" class="section-title" style="font-size:1.75rem;margin-top:0.25rem;">${p.title}</h2>
          </div>
          <button class="modal-close" type="button" aria-label="Close modal" data-close-modal>✕</button>
        </div>
        <div class="modal-visual">${ARTWORK[p.art]()}</div>
        <p style="color:#d6dbe4;font-size:0.98rem;line-height:1.68;">${p.summary}</p>
        <h3 class="modal-section-label">Key details</h3>
        <ul class="modal-list">
          ${p.details.map((d) => `<li>${d}</li>`).join('')}
        </ul>
        <h3 class="modal-section-label">Technologies &amp; components</h3>
        <div class="chip-list">
          ${p.stack.map((s) => `<span class="chip">${s}</span>`).join('')}
        </div>
        ${
          p.links.length
            ? `<div class="modal-actions">
                ${p.links
                  .map(
                    (l, i) =>
                      `<a class="btn ${i === 0 ? 'btn-primary' : 'btn-ghost'} btn-sm" href="${l.url}" target="_blank" rel="noreferrer">${l.label} ↗</a>`
                  )
                  .join('')}
              </div>`
            : `<div class="modal-actions"><span class="form-note">Exploratory hardware prototype — no live demo link supplied.</span></div>`
        }
      `);
      return;
    }

    const certBtn = e.target.closest('[data-cert-index]');
    if (certBtn) {
      const c = CERTIFICATES[Number(certBtn.dataset.certIndex)];
      if (!c) return;
      const previewHtml =
        c.type === 'pdf'
          ? `<iframe class="cert-preview-frame" src="${c.file}" title="${c.title}"></iframe>`
          : `<img class="cert-preview-img" src="${c.file}" alt="${c.title}" />`;

      openModal(
        `
        <div class="modal-head">
          <div>
            <span class="project-category">${c.issuer} · ${c.date}</span>
            <h2 id="modal-title" class="section-title" style="font-size:1.55rem;margin-top:0.25rem;">${c.title}</h2>
            <p class="cert-id" style="margin-top:0.35rem;">${c.tier}${c.certId ? ` · ID: ${c.certId}` : ''}</p>
          </div>
          <button class="modal-close" type="button" aria-label="Close modal" data-close-modal>✕</button>
        </div>
        ${previewHtml}
        <div class="modal-actions">
          <a class="btn btn-primary btn-sm" href="${c.file}" target="_blank" rel="noreferrer">Open original file ↗</a>
          <button class="btn btn-ghost btn-sm" type="button" data-close-modal>Close</button>
        </div>
        `,
        true
      );
      return;
    }

    if (e.target.closest('[data-close-modal]') || e.target === modalBackdrop) {
      closeModal();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      setMobileMenu(false);
    }
  });

  /* ═══════════════════════════════════════════════════════════════════════
     6. NAVIGATION, MOBILE MENU, COPY EMAIL, MAILTO FORM, REVEALS
     ═══════════════════════════════════════════════════════════════════════ */
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');

  function setMobileMenu(open) {
    mobileNav.classList.toggle('open', open);
    mobileBtn.setAttribute('aria-expanded', String(open));
  }

  mobileBtn.addEventListener('click', () => {
    setMobileMenu(!mobileNav.classList.contains('open'));
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  // Active nav highlighting via IntersectionObserver
  const navAnchors = document.querySelectorAll('.nav-links a, .mobile-nav-list a');
  const sections = document.querySelectorAll('main section[id]');
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navAnchors.forEach((a) => {
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
  );
  sections.forEach((s) => navObserver.observe(s));

  // Scroll reveal observer
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // Copy email button
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = 'bhorakshay146@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = 'Copied!';
        copyEmailBtn.classList.add('copied');
        setTimeout(() => {
          copyEmailBtn.textContent = 'Copy';
          copyEmailBtn.classList.remove('copied');
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // Frontend-only mailto form composer
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cf-name').value.trim();
      const email = document.getElementById('cf-email').value.trim();
      const message = document.getElementById('cf-message').value.trim();
      const subject = encodeURIComponent(
        name ? `Portfolio inquiry from ${name}` : 'Portfolio inquiry'
      );
      const body = encodeURIComponent(
        `${message}\n\n—\n${name || 'Visitor'}${email ? ` (${email})` : ''}`
      );
      window.location.href = `mailto:bhorakshay146@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  // Dynamic footer year & back-to-top
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const backTopBtn = document.getElementById('back-to-top');
  if (backTopBtn) {
    backTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    });
  }
})();

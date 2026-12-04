/* ==========================================================================
   QA WRAPPED 2026 (v4 — РАСПАКОВКА DIRECTOR'S CUT)
   100% Real Studio MP3 Crossfade Engine + Audio-Reactive Canvas + PNG Exporter
   ========================================================================== */

const AudioDirector = (() => {
  let ctx = null, analyser = null, freqData = null;
  let enabled = false;
  let currentKey = null;
  let activeSlot = null; // { key, audio, gainNode, fadeId }
  let audioConnected = false;
  const pool = new Map(); // trackKey -> { audio, connected }

  function ensureCtx() {
    if (ctx) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      ctx = new AC();
      analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = 0.8;
      freqData = new Uint8Array(analyser.frequencyBinCount);
    } catch {}
  }

  function getAudio(trackKey) {
    if (pool.has(trackKey)) return pool.get(trackKey);
    const tr = TRACKS[trackKey] || TRACKS.parallel;
    const audio = new Audio(tr.file);
    audio.loop = true;
    audio.preload = 'auto';
    if (location.protocol.startsWith('http')) audio.crossOrigin = 'anonymous';
    audio.volume = 0;
    const entry = { audio, connected: false };
    pool.set(trackKey, entry);
    return entry;
  }

  function preload(trackKey) {
    if (!trackKey || !TRACKS[trackKey]) return;
    getAudio(trackKey);
  }

  function connectAnalyser(entry) {
    if (entry.connected || !ctx || !analyser || !location.protocol.startsWith('http')) return;
    try {
      const src = ctx.createMediaElementSource(entry.audio);
      src.connect(analyser);
      analyser.connect(ctx.destination);
      entry.connected = true;
      audioConnected = true;
    } catch {}
  }

  function fadeVolume(audio, fromVol, toVol, ms, onDone) {
    const start = performance.now();
    let raf = null;
    function step(now) {
      const p = Math.min(1, (now - start) / ms);
      const v = fromVol + (toVol - fromVol) * p;
      try { audio.volume = Math.max(0, Math.min(1, v)); } catch {}
      if (p < 1) raf = requestAnimationFrame(step);
      else if (onDone) onDone();
    }
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }

  async function playTrack(trackKey) {
    currentKey = trackKey;
    if (!enabled) return;
    ensureCtx();
    if (ctx && ctx.state === 'suspended') {
      try { await ctx.resume(); } catch {}
    }

    if (activeSlot && activeSlot.key === trackKey) return;

    // Smooth fade out previous track (520ms)
    if (activeSlot) {
      const prev = activeSlot;
      if (prev.cancelFade) prev.cancelFade();
      const startVol = prev.audio.volume;
      prev.cancelFade = fadeVolume(prev.audio, startVol, 0, 520, () => {
        try { prev.audio.pause(); } catch {}
      });
      activeSlot = null;
    }

    const entry = getAudio(trackKey);
    connectAnalyser(entry);
    try {
      if (entry.audio.ended || entry.audio.currentTime > 26) entry.audio.currentTime = 0;
      entry.audio.volume = 0;
      await entry.audio.play();
    } catch {}

    const slot = { key: trackKey, audio: entry.audio, cancelFade: null };
    slot.cancelFade = fadeVolume(entry.audio, 0, 0.88, 560);
    activeSlot = slot;
  }

  function enable(trackKey) {
    enabled = true;
    playTrack(trackKey || currentKey || 'parallel');
  }

  function disable() {
    enabled = false;
    if (activeSlot) {
      const prev = activeSlot;
      if (prev.cancelFade) prev.cancelFade();
      fadeVolume(prev.audio, prev.audio.volume, 0, 260, () => {
        try { prev.audio.pause(); } catch {}
      });
      activeSlot = null;
    }
  }

  function toggle(trackKey) {
    enabled ? disable() : enable(trackKey);
    return enabled;
  }

  function getBassEnergy() {
    if (!enabled) return 0;
    if (audioConnected && analyser && freqData) {
      analyser.getByteFrequencyData(freqData);
      let sum = 0;
      for (let i = 0; i < 8; i++) sum += freqData[i];
      const e = sum / (8 * 255);
      if (e > 0.01) return e;
    }
    // Gentle rhythmic pulse fallback on local file:// where WebAudio CORS blocks MediaElementSource
    const tr = TRACKS[currentKey] || TRACKS.parallel;
    const beat = (performance.now() / 1000) * (tr.bpm / 60) * Math.PI * 2;
    return 0.16 + Math.pow(Math.max(0, Math.sin(beat)), 4) * 0.28;
  }

  return { playTrack, preload, enable, disable, toggle, isEnabled: () => enabled, getBassEnergy };
})();

/* ==========================================================================
   REAL-TIME AUDIO-REACTIVE TOPOGRAPHIC / IMPULSE CANVAS
   ========================================================================== */
function initVisualizer() {
  const canvas = document.getElementById('vizCanvas');
  const g = canvas.getContext('2d');
  let phase = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = canvas.clientWidth * dpr;
    canvas.height = canvas.clientHeight * dpr;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  function frame() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    g.clearRect(0, 0, w, h);
    const bass = AudioDirector.getBassEnergy();
    phase += 0.014 + bass * 0.04;

    if (bass > 0.02) {
      const cx = w * 0.5, cy = h * 0.44;
      for (let r = 0; r < 5; r++) {
        const baseR = 75 + r * 58 + bass * (24 + r * 10);
        g.beginPath();
        for (let a = 0; a <= Math.PI * 2 + 0.1; a += 0.14) {
          const wobble = Math.sin(a * 3 + phase + r) * (6 + bass * 18) + Math.cos(a * 2 - phase) * 5;
          const x = cx + Math.cos(a) * (baseR + wobble);
          const y = cy + Math.sin(a) * (baseR * 1.15 + wobble);
          a === 0 ? g.moveTo(x, y) : g.lineTo(x, y);
        }
        g.closePath();
        g.strokeStyle = `rgba(255,255,255,${0.18 - r * 0.028})`;
        g.lineWidth = 1.2 + bass * 1.5;
        g.stroke();
      }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* ==========================================================================
   1080x1920 FULL-BLEED NANO BANANA ART PNG EXPORTER
   ========================================================================== */
function exportHeroPNG(heroId) {
  const h = HERO_CARDS[heroId];
  if (!h) return;
  const W = 1080, H = 1920;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => drawPoster(img);
  img.onerror = () => drawPoster(null);
  img.src = h.art;

  function drawPoster(artImg) {
    g.fillStyle = '#090b0e';
    g.fillRect(0, 0, W, H);
    if (artImg) {
      // Cover-fit 9:16 art cleanly
      const scale = Math.max(W / artImg.width, H / artImg.height);
      const dw = artImg.width * scale, dh = artImg.height * scale;
      g.drawImage(artImg, (W - dw) / 2, 0, dw, dh);
    }

    // Editorial dark vignette bottom for sharp typography
    const vig = g.createLinearGradient(0, 0, 0, H);
    vig.addColorStop(0, 'rgba(8,10,13,0.52)');
    vig.addColorStop(0.28, 'rgba(8,10,13,0.02)');
    vig.addColorStop(0.54, 'rgba(8,10,13,0.12)');
    vig.addColorStop(0.76, 'rgba(8,10,13,0.92)');
    vig.addColorStop(1, 'rgba(8,10,13,0.99)');
    g.fillStyle = vig;
    g.fillRect(0, 0, W, H);

    // Top "✸ РАСПАКОВКА • QA 2026"
    g.fillStyle = '#fff000';
    g.font = '900 32px "Unbounded", sans-serif';
    g.textAlign = 'center';
    g.fillText('✸ РАСПАКОВКА • QA 2026', W / 2, 118);
    g.textAlign = 'left';

    // Badge pill
    g.fillStyle = h.color;
    roundRect(g, 76, 1120, 440, 54, 27);
    g.fill();
    g.fillStyle = '#090a0c';
    g.font = '700 22px "JetBrains Mono", monospace';
    g.fillText(h.badge, 106, 1155);

    // Hero Name & Role
    g.fillStyle = '#ffffff';
    g.font = '900 66px "Unbounded", sans-serif';
    g.fillText(h.name, 76, 1255);

    g.fillStyle = h.color;
    g.font = '800 38px "Unbounded", sans-serif';
    g.fillText(h.role, 76, 1315);

    // Metrics strip
    g.strokeStyle = 'rgba(255,255,255,0.24)';
    g.lineWidth = 2;
    g.beginPath(); g.moveTo(76, 1365); g.lineTo(W - 76, 1365); g.stroke();
    g.beginPath(); g.moveTo(76, 1515); g.lineTo(W - 76, 1515); g.stroke();

    const colW = (W - 152) / 3;
    h.metrics.forEach(([v, l], i) => {
      const mx = 76 + i * colW;
      g.fillStyle = '#fff';
      g.font = '900 44px "Unbounded", sans-serif';
      g.fillText(v, mx, 1435);
      g.fillStyle = 'rgba(255,255,255,0.75)';
      g.font = '500 24px "Golos Text", sans-serif';
      g.fillText(l, mx, 1480);
    });

    // Quote
    g.fillStyle = h.color;
    g.fillRect(76, 1565, 9, 120);
    g.fillStyle = '#fff';
    g.font = '700 34px "Golos Text", sans-serif';
    wrapText(g, h.quote, 108, 1605, W - 184, 46);

    // Footer
    g.fillStyle = 'rgba(255,255,255,0.55)';
    g.font = '600 22px "JetBrains Mono", monospace';
    g.fillText('ЛАВКА × ЯНДЕКС.ПРО', 76, 1825);
    g.fillStyle = h.color;
    g.textAlign = 'right';
    g.fillText(h.footer, W - 76, 1825);

    const a = document.createElement('a');
    a.download = `qa_raspakovka_2026_${h.id}.png`;
    a.href = c.toDataURL('image/png');
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
}

function roundRect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r); g.closePath();
}

function wrapText(g, text, x, y, maxW, lh) {
  let line = '', cy = y;
  for (const w of text.split(' ')) {
    const test = line ? line + ' ' + w : w;
    if (g.measureText(test).width > maxW && line) { g.fillText(line, x, cy); line = w; cy += lh; }
    else line = test;
  }
  if (line) g.fillText(line, x, cy);
}

/* ==========================================================================
   MAIN STORIES CONTROLLER (42 SLIDES)
   ========================================================================== */
(function initApp() {
  const slidesEl = document.getElementById('slides');
  const dashBar = document.getElementById('dashBar');
  const stage = document.getElementById('stage');
  const shell = document.getElementById('shell');
  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  const btnSound = document.getElementById('btnSound');
  const btnClean = document.getElementById('btnClean');
  const cleanNotice = document.getElementById('cleanNotice');
  const slideNumTag = document.getElementById('slideNumTag');
  const npPill = document.getElementById('npPill');
  const npText = document.getElementById('npText');
  const cueLeft = document.getElementById('cueLeft');
  const cueRight = document.getElementById('cueRight');
  const tapHint = document.getElementById('tapHint');
  const scrubber = document.getElementById('scrubber');
  const scrubLbl = document.getElementById('scrubLbl');
  const toast = document.getElementById('toast');

  const TOTAL = SLIDES.length;
  scrubber.max = TOTAL;

  const slideNodes = [];
  const dashes = [];

  SLIDES.forEach((s, i) => {
    const sec = document.createElement('section');
    sec.className = `slide ${s.world}`;
    if (s.art) sec.style.backgroundImage = `url('${s.art}')`;
    sec.innerHTML = s.html;
    slidesEl.appendChild(sec);
    slideNodes.push(sec);

    const d = document.createElement('div');
    d.className = 'dash';
    d.addEventListener('click', (e) => { e.stopPropagation(); goTo(i); });
    dashBar.appendChild(d);
    dashes.push(d);
  });

  // Render charts on Slide 16
  const hChart = document.getElementById('chartHours');
  if (hChart) {
    const hData = [[8,60],[9,386],[10,1426],[11,1511],[12,1464],[13,1081],[14,1095],[15,1488],[16,867],[17,729],[18,353],[19,124]];
    const maxH = 1511;
    hChart.innerHTML = hData.map(([h,v]) =>
      `<div class="vb"><div class="vb-fill ${v>=1480?'peak':''}" style="height:${Math.max(8,Math.round(v/maxH*100))}%"></div><span class="vb-l">${h}</span></div>`
    ).join('');
  }
  const mChart = document.getElementById('chartMonths');
  if (mChart) {
    const mData = [['Апр',546],['Май',1373],['Июн',1059],['Июл',1082],['Авг',764],['Сен',975],['Окт',2208],['Ноя',2183],['Дек',520]];
    const maxM = 2208;
    mChart.innerHTML = mData.map(([m,v]) =>
      `<div class="vb"><div class="vb-fill ${v>=2100?'peak':''}" style="height:${Math.max(10,Math.round(v/maxM*100))}%"></div><span class="vb-l">${m}</span></div>`
    ).join('');
  }

  let cur = 0, interacted = false, cleanMode = false, cueTimer = null, toastTimer = null;

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  function updateSoundUI() {
    const on = AudioDirector.isEnabled();
    btnSound.classList.toggle('on', on);
    btnSound.textContent = on ? '🔊' : '🔇';
    npPill.classList.toggle('playing', on);
  }

  function flashCue(dir, cx, cy) {
    const el = dir === 'right' ? cueRight : cueLeft;
    cueLeft.classList.remove('pop'); cueRight.classList.remove('pop');
    el.classList.add('pop');
    clearTimeout(cueTimer);
    cueTimer = setTimeout(() => el.classList.remove('pop'), 230);
    if (typeof cx === 'number' && typeof cy === 'number') {
      const rect = shell.getBoundingClientRect();
      const rip = document.createElement('div');
      rip.className = 'tap-ripple';
      rip.style.left = (cx - rect.left) + 'px';
      rip.style.top = (cy - rect.top) + 'px';
      shell.appendChild(rip);
      setTimeout(() => rip.remove(), 320);
    }
  }

  function animateCounts(node) {
    node.querySelectorAll('[data-count]').forEach(el => {
      const target = parseInt(el.getAttribute('data-count'), 10);
      const t0 = performance.now();
      function step(now) {
        const p = Math.min(1, (now - t0) / 560);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString('ru-RU');
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  function setClean(on) {
    cleanMode = on;
    shell.classList.toggle('clean-mode', on);
    if (on) {
      cleanNotice.classList.add('show');
      setTimeout(() => cleanNotice.classList.remove('show'), 1500);
    }
  }

  let lastTrack = null;
  function goTo(idx) {
    idx = Math.max(0, Math.min(TOTAL - 1, idx));
    cur = idx;
    if (cur > 0 && !interacted) { interacted = true; tapHint.style.opacity = '0'; }

    const s = SLIDES[cur];
    slideNodes.forEach((n, i) => n.classList.toggle('active', i === cur));
    dashes.forEach((d, i) => {
      d.classList.toggle('done', i < cur);
      d.classList.toggle('active', i === cur);
    });
    shell.classList.toggle('light-slide', !!s.light);
    stage.style.setProperty('--amb', s.amb || 'rgba(255,43,38,0.22)');

    slideNumTag.textContent = `${cur + 1}/${TOTAL}`;
    scrubber.value = cur + 1;
    scrubLbl.textContent = `Слайд ${cur + 1} / ${TOTAL}`;
    btnPrev.disabled = cur === 0;
    btnNext.disabled = cur === TOTAL - 1;

    const tr = TRACKS[s.track] || TRACKS.parallel;
    npText.textContent = tr.label;
    if (s.track !== lastTrack) {
      lastTrack = s.track;
      AudioDirector.playTrack(s.track);
    }
    // Preload next distinct chapter track so crossfade is instant
    for (let k = cur + 1; k < TOTAL; k++) {
      if (SLIDES[k].track !== s.track) { AudioDirector.preload(SLIDES[k].track); break; }
    }
    animateCounts(slideNodes[cur]);
  }

  function next(e) {
    if (cleanMode) { setClean(false); return; }
    if (cur < TOTAL - 1) { flashCue('right', e?.clientX, e?.clientY); goTo(cur + 1); }
  }
  function prev(e) {
    if (cleanMode) { setClean(false); return; }
    if (cur > 0) { flashCue('left', e?.clientX, e?.clientY); goTo(cur - 1); }
  }

  btnPrev.addEventListener('click', () => prev());
  btnNext.addEventListener('click', () => next());
  document.getElementById('tapLeft').addEventListener('click', (e) => prev(e));
  document.getElementById('tapRight').addEventListener('click', (e) => {
    if (!interacted && !AudioDirector.isEnabled()) { AudioDirector.enable(SLIDES[cur].track); updateSoundUI(); }
    next(e);
  });

  btnSound.addEventListener('click', (e) => {
    e.stopPropagation();
    AudioDirector.toggle(SLIDES[cur].track);
    updateSoundUI();
  });
  btnClean.addEventListener('click', (e) => { e.stopPropagation(); setClean(!cleanMode); });
  scrubber.addEventListener('input', () => goTo(parseInt(scrubber.value, 10) - 1));

  // Delegate interactive clicks inside slides
  slidesEl.addEventListener('click', async (e) => {
    const startBtn = e.target.closest('#btnStart');
    if (startBtn) { e.stopPropagation(); AudioDirector.enable(SLIDES[1].track); updateSoundUI(); next(); return; }

    const restartBtn = e.target.closest('#btnRestart');
    if (restartBtn) { e.stopPropagation(); goTo(0); return; }

    const toHeroes = e.target.closest('#btnToHeroes');
    if (toHeroes) { e.stopPropagation(); goTo(21); return; }

    const shareAll = e.target.closest('#btnShareAll');
    if (shareAll) {
      e.stopPropagation();
      const base = location.href.split('?')[0];
      const urlLine = base.startsWith('http') ? `\n\nОткрыть (включай звук 🔊): ${base}` : '';
      const txt = `✸ РАСПАКОВКА QA 2026 — Лавка × Яндекс.Про!\n\n42 слайда итогов года по Трекеру + всему чату + коллекционные карточки с выгрузкой в PNG 9:16:\n• 989 закрытых задач | 993 созданных тикета | 3 466 на радаре\n• 29 критов и блокеров | 76 эскалаций | 10 711 сообщений\n• Угадайки, чек Лавки, ночной чат 04:11 и саундтрек из 14 треков!${urlLine}`;
      try { await navigator.clipboard.writeText(txt); showToast('Тизер со ссылкой скопирован!'); } catch { alert(txt); }
      return;
    }

    const jumpHero = e.target.closest('[data-jump-hero]');
    if (jumpHero) {
      e.stopPropagation();
      const id = jumpHero.getAttribute('data-jump-hero');
      if (!AudioDirector.isEnabled()) { AudioDirector.enable(SLIDES[HERO_CARDS[id].slideIdx].track); updateSoundUI(); }
      goTo(HERO_CARDS[id].slideIdx);
      return;
    }

    const jumpArc = e.target.closest('[data-jump-arc]');
    if (jumpArc) {
      e.stopPropagation();
      const id = jumpArc.getAttribute('data-jump-arc');
      if (!AudioDirector.isEnabled()) { AudioDirector.enable(SLIDES[HERO_CARDS[id].arcIdx].track); updateSoundUI(); }
      goTo(HERO_CARDS[id].arcIdx);
      return;
    }

    const pngBtn = e.target.closest('[data-png]');
    if (pngBtn) {
      e.stopPropagation();
      exportHeroPNG(pngBtn.getAttribute('data-png'));
      showToast('PNG 1080×1920 сохранён!');
      return;
    }

    const linkBtn = e.target.closest('[data-link]');
    if (linkBtn) {
      e.stopPropagation();
      const id = linkBtn.getAttribute('data-link');
      const link = `${location.href.split('?')[0]}?me=${id}`;
      try { await navigator.clipboard.writeText(link); showToast('Прямая ссылка скопирована!'); } catch { alert(link); }
      return;
    }

    const qBtn = e.target.closest('.quiz-btn');
    if (qBtn) {
      e.stopPropagation();
      const box = qBtn.closest('[data-quiz]');
      const qid = box.getAttribute('data-quiz');
      box.querySelectorAll('.quiz-btn').forEach(b => {
        b.classList.add(b.getAttribute('data-ok') === '1' ? 'correct' : 'wrong');
      });
      const rev = document.getElementById('rev-' + qid);
      if (rev) rev.classList.add('show');
      return;
    }
  });

  // Keyboard & Touch swipe
  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); next(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
    if (e.key === 'm' || e.key === 'M') { AudioDirector.toggle(SLIDES[cur].track); updateSoundUI(); }
    if (e.key === 'Escape' && cleanMode) setClean(false);
  });

  let tx = 0, ty = 0;
  shell.addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  shell.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) dx < 0 ? next() : prev();
  }, { passive: true });

  initVisualizer();

  // Deep-link ?me=...
  const me = new URLSearchParams(location.search).get('me');
  if (me && HERO_CARDS[me]) goTo(HERO_CARDS[me].slideIdx);
  else goTo(0);
})();

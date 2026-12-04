/* ==========================================================================
   QA WRAPPED 2026 (v4 — РАСПАКОВКА DIRECTOR'S CUT)
   Hybrid Real-MP3 + Audio-Reactive Canvas + Nano Banana PNG Exporter
   ========================================================================== */

const AudioDirector = (() => {
  let ctx = null, master = null, analyser = null, freqData = null;
  let enabled = false;
  let currentTrackKey = null;
  let activeAudioEl = null;
  let synthTimer = null, synthStep = 0, noiseBuf = null;
  const mp3Cache = new Map(); // key -> 'ok' | 'missing'

  function ensureCtx() {
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    ctx = new AC();
    analyser = ctx.createAnalyser();
    analyser.fftSize = 128;
    analyser.smoothingTimeConstant = 0.82;
    freqData = new Uint8Array(analyser.frequencyBinCount);

    master = ctx.createGain();
    master.gain.value = 0.65;
    master.connect(analyser);
    analyser.connect(ctx.destination);

    const sr = ctx.sampleRate;
    noiseBuf = ctx.createBuffer(1, sr * 0.2, sr);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }

  function stopSynth() {
    if (synthTimer) { clearInterval(synthTimer); synthTimer = null; }
  }

  function stopMp3() {
    if (activeAudioEl) {
      try { activeAudioEl.pause(); activeAudioEl.currentTime = 0; } catch {}
      activeAudioEl = null;
    }
  }

  // Distinct chapter fallback synths when .mp3 is not yet placed in audio/
  const MOODS = {
    electro: { bpm: 124, chords: [[146.83,220,293.66],[130.81,196,261.63],[116.54,174.61,233.08],[130.81,196,261.63]], bass: [73.42,65.41,58.27,65.41], lead: [587.33,523.25,440,523.25], style: 'house' },
    f1:      { bpm: 122, chords: [[164.81,196,246.94],[146.83,174.61,220],[130.81,164.81,196],[146.83,174.61,220]], bass: [82.41,73.42,65.41,73.42], lead: [659.25,587.33,523.25,493.88], style: 'house' },
    rock:    { bpm: 134, chords: [[110,164.81,220],[130.81,196,261.63],[146.83,220,293.66],[98,146.83,196]], bass: [55,65.41,73.42,49], lead: [440,523.25,587.33,392], style: 'rock' },
    strings: { bpm: 64,  chords: [[116.54,174.61,233.08,277.18],[103.83,155.56,207.65,261.63],[92.5,138.59,185,233.08],[87.31,130.81,174.61,220]], bass: [58.27,51.91,46.25,43.65], lead: [466.16,415.3,369.99,349.23], style: 'strings' },
    cloud:   { bpm: 96,  chords: [[138.59,164.81,207.65],[123.47,146.83,185],[110,138.59,164.81],[123.47,146.83,185]], bass: [69.3,61.74,55,61.74], lead: [415.3,369.99,329.63,369.99], style: 'slow' },
    phonk:   { bpm: 132, chords: [[146.83,174.61,220],[146.83,174.61,220],[130.81,164.81,196],[116.54,146.83,174.61]], bass: [73.42,73.42,65.41,58.27], lead: [587.33,698.46,880,659.25], style: 'phonk' },
    dnb:     { bpm: 168, chords: [[174.61,220,261.63],[164.81,196,246.94],[146.83,174.61,220],[130.81,164.81,196]], bass: [87.31,82.41,73.42,65.41], lead: [698.46,659.25,587.33,523.25], style: 'dnb' },
    rush:    { bpm: 128, chords: [[196,233.08,293.66],[174.61,207.65,261.63],[155.56,196,233.08],[146.83,174.61,220]], bass: [98,87.31,77.78,73.42], lead: [783.99,698.46,622.25,587.33], style: 'phonk' },
    slowed:  { bpm: 92,  chords: [[110,130.81,164.81],[98,123.47,146.83],[87.31,110,130.81],[82.41,98,123.47]], bass: [55,49,43.65,41.2], lead: [440,392,349.23,329.63], style: 'phonk' },
    synth:   { bpm: 118, chords: [[174.61,220,261.63,329.63],[146.83,174.61,220,261.63],[130.81,164.81,196,246.94],[164.81,196,246.94,293.66]], bass: [87.31,73.42,65.41,82.41], lead: [523.25,659.25,587.33,493.88], style: 'house' },
    indie:   { bpm: 108, chords: [[196,246.94,293.66,369.99],[164.81,196,246.94,293.66],[130.81,164.81,196,246.94],[146.83,185,220,261.63]], bass: [98,82.41,65.41,73.42], lead: [392,493.88,587.33,523.25], style: 'slow' }
  };

  function startSynth(moodName) {
    stopSynth();
    const m = MOODS[moodName] || MOODS.electro;
    synthStep = 0;
    const stepMs = (60 / m.bpm / 4) * 1000;

    function tick() {
      if (!enabled || !ctx) return;
      const t = ctx.currentTime + 0.03;
      const bar = Math.floor(synthStep / 16) % 4;
      const s = synthStep % 16;
      const dur = stepMs / 1000;

      // Kick
      const doKick = m.style === 'strings' ? false
        : m.style === 'dnb' ? (s === 0 || s === 10)
        : m.style === 'phonk' ? (s === 0 || s === 3 || s === 8 || s === 10)
        : (s % 4 === 0);
      if (doKick) {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine'; o.frequency.setValueAtTime(145, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.11);
        g.gain.setValueAtTime(0.55, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
        o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.25);
      }

      // Snare / Clap
      const doSnare = m.style === 'strings' ? false : (s === 4 || s === 12);
      if (doSnare && noiseBuf) {
        const src = ctx.createBufferSource(); src.buffer = noiseBuf;
        const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1450;
        const g = ctx.createGain(); g.gain.setValueAtTime(0.14, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
        src.connect(bp); bp.connect(g); g.connect(master); src.start(t); src.stop(t + 0.13);
      }

      // Hat
      if (m.style !== 'strings' && s % 2 === 1 && noiseBuf) {
        const src = ctx.createBufferSource(); src.buffer = noiseBuf;
        const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 8200;
        const g = ctx.createGain(); g.gain.setValueAtTime(0.045, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
        src.connect(hp); hp.connect(g); g.connect(master); src.start(t); src.stop(t + 0.05);
      }

      // Pad / Strings chord
      if (s === 0) {
        const lp = ctx.createBiquadFilter(); lp.type = 'lowpass';
        lp.frequency.value = m.style === 'strings' ? 1100 : (m.style === 'rock' ? 1600 : 1200);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(m.style === 'strings' ? 0.14 : 0.095, t + (m.style === 'strings' ? 0.5 : 0.1));
        g.gain.exponentialRampToValueAtTime(0.001, t + dur * 16);
        lp.connect(g); g.connect(master);
        m.chords[bar].forEach((f, i) => {
          const o = ctx.createOscillator();
          o.type = m.style === 'rock' ? 'sawtooth' : (i % 2 === 0 ? 'triangle' : 'sawtooth');
          o.frequency.value = f; o.detune.value = (i - 1) * 5;
          o.connect(lp); o.start(t); o.stop(t + dur * 16 + 0.05);
        });
      }

      // Bass
      if (m.style !== 'strings' && (s === 0 || s === 6 || s === 10 || s === 14)) {
        const o = ctx.createOscillator(), lp = ctx.createBiquadFilter(), g = ctx.createGain();
        o.type = (m.style === 'phonk' || m.style === 'rock') ? 'sawtooth' : 'triangle';
        o.frequency.value = m.bass[bar]; lp.type = 'lowpass'; lp.frequency.value = 300;
        g.gain.setValueAtTime(0.3, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur * 3.2);
        o.connect(lp); lp.connect(g); g.connect(master); o.start(t); o.stop(t + dur * 3.4);
      }

      // Lead / Cowbell / Arpeggio
      if (s === 2 || s === 6 || s === 10 || s === 14) {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = m.style === 'phonk' ? 'square' : 'sine';
        o.frequency.value = m.lead[bar];
        g.gain.setValueAtTime(m.style === 'strings' ? 0.05 : 0.065, t);
        g.gain.exponentialRampToValueAtTime(0.0008, t + (m.style === 'strings' ? 0.6 : 0.2));
        if (m.style === 'phonk') {
          const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = m.lead[bar] * 1.3; bp.Q.value = 2.6;
          o.connect(bp); bp.connect(g); g.connect(master);
        } else {
          o.connect(g); g.connect(master);
        }
        o.start(t); o.stop(t + 0.65);
      }
      synthStep = (synthStep + 1) % 64;
    }

    tick();
    synthTimer = setInterval(tick, stepMs);
  }

  async function playTrack(trackKey) {
    currentTrackKey = trackKey;
    if (!enabled) return;
    ensureCtx();
    if (ctx.state === 'suspended') await ctx.resume();
    const tr = TRACKS[trackKey] || TRACKS.parallel;

    // Check if real MP3 exists in audio/ (skip fetch on file:// where CORS can block fetch, try Audio directly)
    let status = mp3Cache.get(trackKey);
    if (!status && location.protocol.startsWith('http')) {
      try {
        const r = await fetch(tr.file, { method: 'HEAD' });
        status = r.ok ? 'ok' : 'missing';
      } catch { status = 'missing'; }
      mp3Cache.set(trackKey, status);
    }

    stopMp3();
    stopSynth();

    if (status === 'ok') {
      const a = new Audio(tr.file);
      a.loop = true;
      a.crossOrigin = 'anonymous';
      try {
        const src = ctx.createMediaElementSource(a);
        src.connect(master);
      } catch {}
      a.volume = 0.85;
      a.play().catch(() => startSynth(tr.mood));
      activeAudioEl = a;
    } else {
      startSynth(tr.mood);
    }
  }

  function enable(trackKey) {
    enabled = true;
    playTrack(trackKey || currentTrackKey || 'parallel');
  }

  function disable() {
    enabled = false;
    stopMp3();
    stopSynth();
  }

  function toggle(trackKey) {
    enabled ? disable() : enable(trackKey);
    return enabled;
  }

  function getBassEnergy() {
    if (!enabled || !analyser || !freqData) return 0;
    analyser.getByteFrequencyData(freqData);
    let sum = 0;
    for (let i = 0; i < 8; i++) sum += freqData[i];
    return sum / (8 * 255);
  }

  return { playTrack, enable, disable, toggle, isEnabled: () => enabled, getBassEnergy };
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

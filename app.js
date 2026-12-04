/* ==========================================================================
   QA WRAPPED 2026 (v4.2 — BULLETPROOF SINGLE-ELEMENT REAL MP3 ENGINE)
   Works reliably on iOS Safari, Android Chrome, Telemost/TG WebView & Desktop!
   ========================================================================== */

const AudioDirector = (() => {
  const player = document.getElementById('storyPlayer');
  let enabled = false;
  let userMuted = false;
  let currentKey = null;
  let playToken = 0;
  let fadeRaf = null;
  const warmed = new Set();

  function cancelFade() {
    if (fadeRaf) { cancelAnimationFrame(fadeRaf); fadeRaf = null; }
  }

  function rampIn() {
    cancelFade();
    const start = performance.now();
    try { player.volume = 0.2; } catch {}
    function step(now) {
      const p = Math.min(1, (now - start) / 360);
      try { player.volume = 0.2 + 0.72 * p; } catch {}
      if (p < 1 && enabled) fadeRaf = requestAnimationFrame(step);
      else fadeRaf = null;
    }
    fadeRaf = requestAnimationFrame(step);
  }

  function preload(trackKey) {
    if (!trackKey || !TRACKS[trackKey] || warmed.has(trackKey)) return;
    warmed.add(trackKey);
    if (location.protocol.startsWith('http')) {
      fetch(TRACKS[trackKey].file).catch(() => {});
    }
  }

  function playTrack(trackKey, forceRestart) {
    if (!trackKey || !TRACKS[trackKey]) trackKey = 'parallel';
    const sameTrack = (currentKey === trackKey);
    currentKey = trackKey;
    if (!enabled) return;

    const tr = TRACKS[trackKey];
    const token = ++playToken;

    if (sameTrack && !forceRestart && !player.paused && player.src && player.src.endsWith(tr.file)) {
      return;
    }

    cancelFade();
    if (!player.src || !player.src.endsWith(tr.file)) {
      player.src = tr.file;
      player.load();
    }
    try { player.muted = false; player.volume = 0.85; } catch {}

    const p = player.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        if (token !== playToken || !enabled) return;
        rampIn();
      }).catch(() => {
        // Retry once when metadata is ready if browser interrupted during src swap
        const onReady = () => {
          player.removeEventListener('canplay', onReady);
          if (token === playToken && enabled) {
            player.play().then(() => { if (token === playToken && enabled) rampIn(); }).catch(() => {});
          }
        };
        player.addEventListener('canplay', onReady, { once: true });
      });
    } else {
      rampIn();
    }
  }

  function autoEnableIfAllowed(trackKey) {
    if (userMuted) return false;
    if (!enabled) {
      enabled = true;
      playTrack(trackKey || currentKey || 'parallel', true);
      return true;
    }
    // If enabled but player somehow paused (e.g. iOS lock/interrupt), resume on next tap!
    if (player.paused && currentKey) {
      player.play().catch(() => {});
    }
    return false;
  }

  // Auto-recover if mobile 4G stalls or interrupts an MP3 stream
  player.addEventListener('error', () => {
    if (!enabled || !currentKey) return;
    const token = playToken;
    setTimeout(() => {
      if (token === playToken && enabled) {
        player.load();
        player.play().catch(() => {});
      }
    }, 450);
  });

  function enable(trackKey) {
    userMuted = false;
    enabled = true;
    playTrack(trackKey || currentKey || 'parallel', true);
  }

  function disable() {
    userMuted = true;
    enabled = false;
    playToken++;
    cancelFade();
    try { player.pause(); } catch {}
  }

  function toggle(trackKey) {
    if (enabled) disable();
    else enable(trackKey);
    return enabled;
  }

  function getBassEnergy() {
    if (!enabled || player.paused) return 0;
    const tr = TRACKS[currentKey] || TRACKS.parallel;
    const t = player.currentTime || (performance.now() / 1000);
    const beat = t * (tr.bpm / 60) * Math.PI * 2;
    return 0.14 + Math.pow(Math.max(0, Math.sin(beat)), 4) * 0.34;
  }

  return {
    playTrack, preload, enable, disable, toggle, autoEnableIfAllowed,
    isEnabled: () => enabled,
    getBassEnergy,
    debugState: () => ({ enabled, userMuted, currentKey, src: player.src, paused: player.paused, time: Number(player.currentTime.toFixed(2)), vol: Number(player.volume.toFixed(2)), readyState: player.readyState })
  };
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
   MAIN STORIES CONTROLLER (45 SLIDES + IOS BOTTOM SHEET TOP-6 EXPLORER)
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
  const ndBloom = document.getElementById('ndBloom');
  const scrubber = document.getElementById('scrubber');
  const scrubLbl = document.getElementById('scrubLbl');
  const toast = document.getElementById('toast');

  // Bottom Sheet elements
  const sheetBackdrop = document.getElementById('sheetBackdrop');
  const detailSheet = document.getElementById('detailSheet');
  const sheetKicker = document.getElementById('sheetKicker');
  const sheetTitle = document.getElementById('sheetTitle');
  const sheetClose = document.getElementById('sheetClose');
  const sheetBody = document.getElementById('sheetBody');
  let sheetOpen = false;

  function renderSheetBars(rows) {
    const max = Math.max(...rows.map(r => r[1]), 1);
    return rows.map(([name, val, sub], idx) => `
      <div class="sh-bar-row">
        <div class="sh-bar-head">
          <span>0${idx + 1} ${name}${sub ? ` <small style="opacity:0.58;font-weight:500">• ${sub}</small>` : ''}</span>
          <span class="sh-bar-val">${val.toLocaleString('ru-RU')}</span>
        </div>
        <div class="sh-bar-track">
          <div class="sh-bar-fill" style="width:${Math.max(8, Math.round(val / max * 100))}%"></div>
        </div>
      </div>
    `).join('');
  }

  function showSheet(kicker, title, bodyHtml) {
    sheetKicker.textContent = kicker;
    sheetTitle.textContent = title;
    sheetBody.innerHTML = bodyHtml;
    sheetBody.scrollTop = 0;
    sheetOpen = true;
    sheetBackdrop.classList.add('open');
    detailSheet.classList.add('open');
    detailSheet.setAttribute('aria-hidden', 'false');
  }

  function closeSheet() {
    if (!sheetOpen) return;
    sheetOpen = false;
    sheetBackdrop.classList.remove('open');
    detailSheet.classList.remove('open');
    detailSheet.setAttribute('aria-hidden', 'true');
  }

  function openSheet(key) {
    const data = SHEETS[key];
    if (!data) return;
    const tabsHtml = data.tabs.length > 1
      ? `<div class="sh-tabs">${data.tabs.map((t, idx) => `<button class="sh-tab ${idx === 0 ? 'active' : ''}" data-sh-tab="${t.id}">${t.label}</button>`).join('')}</div>`
      : '';
    const panelsHtml = data.tabs.map((t, idx) =>
      `<div class="sh-panel" data-sh-panel="${t.id}" style="display:${idx === 0 ? 'block' : 'none'}">${renderSheetBars(t.rows)}</div>`
    ).join('');
    const noteHtml = data.note ? `<div class="sh-note">${data.note}</div>` : '';
    showSheet(data.kicker, data.title, tabsHtml + panelsHtml + noteHtml);
  }

  function openWordSheet(word) {
    const rows = BUZZ_TOPS[word];
    if (!rows) return;
    const total = rows.reduce((acc, r) => acc + r[1], 0);
    const leader = rows[0];
    const pct = Math.round((leader[1] / Math.max(total, 1)) * 100);
    const bodyHtml = renderSheetBars(rows.map(([n, v], i) => [n, v, i === 0 ? `${pct}% всех упоминаний` : ''])) +
      `<div class="sh-note">Главный амбассадор слова «${word}» в 2026 году — <b>${leader[0]}</b> (${leader[1]} из ${total} упоминаний).</div>`;
    showSheet(`СЛОВАРЬ ГОДА • ${total} УПОМИНАНИЙ`, `Кто чаще всех писал «${word}»`, bodyHtml);
  }

  function openDossierSheet(heroId) {
    const h = HERO_CARDS[heroId];
    if (!h || !h.dossier) return;
    const d = h.dossier;
    const kvsHtml = `<div class="sh-kv-grid">${d.kvs.map(([v, l]) =>
      `<div class="sh-kv"><div class="sh-kv-v">${v}</div><div class="sh-kv-l">${l}</div></div>`
    ).join('')}</div>`;
    const metaHtml = `
      <div class="sh-bar-row" style="margin-bottom:8px">
        <div class="sh-bar-head" style="font-size:12px"><span style="opacity:0.65">Главный напарник</span><span>${d.partner}</span></div>
      </div>
      <div class="sh-bar-row" style="margin-bottom:10px">
        <div class="sh-bar-head" style="font-size:12px"><span style="opacity:0.65">Слова-маркеры</span><span style="text-align:right">${d.words}</span></div>
      </div>
    `;
    const noteHtml = `<div class="sh-note">${d.note}</div>`;
    showSheet(`ЛИЧНОЕ ДОСЬЕ 2026 • ${h.badge}`, h.name, kvsHtml + metaHtml + noteHtml);
  }

  sheetClose.addEventListener('click', (e) => { e.stopPropagation(); closeSheet(); });
  sheetBackdrop.addEventListener('click', (e) => { e.stopPropagation(); closeSheet(); });
  detailSheet.addEventListener('click', (e) => {
    e.stopPropagation();
    const tabBtn = e.target.closest('[data-sh-tab]');
    if (tabBtn) {
      const id = tabBtn.getAttribute('data-sh-tab');
      detailSheet.querySelectorAll('[data-sh-tab]').forEach(b => b.classList.toggle('active', b === tabBtn));
      detailSheet.querySelectorAll('[data-sh-panel]').forEach(p => {
        p.style.display = p.getAttribute('data-sh-panel') === id ? 'block' : 'none';
      });
    }
  });

  function triggerNameDropBloom(e) {
    if (!ndBloom || !e) return;
    const rect = shell.getBoundingClientRect();
    const x = (e.clientX || (rect.left + rect.width / 2)) - rect.left;
    const y = (e.clientY || (rect.top + rect.height / 2)) - rect.top;
    ndBloom.style.left = x + 'px';
    ndBloom.style.top = y + 'px';
    ndBloom.classList.remove('fire');
    void ndBloom.offsetWidth;
    ndBloom.classList.add('fire');
  }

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
    d.addEventListener('click', (e) => {
      e.stopPropagation();
      if (AudioDirector.autoEnableIfAllowed(SLIDES[i].track)) updateSoundUI();
      goTo(i);
    });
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
    closeSheet();
    idx = Math.max(0, Math.min(TOTAL - 1, idx));
    cur = idx;
    if (cur > 0) interacted = true;

    const s = SLIDES[cur];
    slideNodes.forEach((n, i) => n.classList.toggle('active', i === cur));
    dashes.forEach((d, i) => {
      d.classList.toggle('done', i < cur);
      d.classList.toggle('active', i === cur);
    });
    shell.classList.toggle('light-slide', !!s.light);
    shell.classList.toggle('gate-slide', !!s.gate);
    stage.style.setProperty('--amb', s.amb || 'rgba(255,43,38,0.22)');

    slideNumTag.textContent = `${cur + 1}/${TOTAL}`;
    scrubber.value = cur + 1;
    scrubLbl.textContent = `Слайд ${cur + 1} / ${TOTAL}`;
    btnPrev.disabled = cur === 0;
    btnNext.disabled = cur === TOTAL - 1;

    const tr = TRACKS[s.track] || TRACKS.parallel;
    npText.textContent = tr.label;
    lastTrack = s.track;
    AudioDirector.playTrack(s.track);
    // Preload next distinct chapter track so switching is instant
    for (let k = cur + 1; k < TOTAL; k++) {
      if (SLIDES[k].track !== s.track) { AudioDirector.preload(SLIDES[k].track); break; }
    }
    animateCounts(slideNodes[cur]);
  }

  function next(e) {
    if (cleanMode) { setClean(false); return; }
    if (cur < TOTAL - 1) {
      const nextTrack = SLIDES[cur + 1].track;
      if (AudioDirector.autoEnableIfAllowed(nextTrack)) updateSoundUI();
      flashCue('right', e?.clientX, e?.clientY);
      goTo(cur + 1);
    }
  }
  function prev(e) {
    if (cleanMode) { setClean(false); return; }
    if (cur > 0) {
      const prevTrack = SLIDES[cur - 1].track;
      if (AudioDirector.autoEnableIfAllowed(prevTrack)) updateSoundUI();
      flashCue('left', e?.clientX, e?.clientY);
      goTo(cur - 1);
    }
  }

  btnPrev.addEventListener('click', () => prev());
  btnNext.addEventListener('click', () => next());

  // Smart Instagram-style tap on #shell (NEVER steals clicks from interactive buttons/cards/sheets!)
  shell.addEventListener('click', (e) => {
    if (sheetOpen) return;
    if (cleanMode) { setClean(false); return; }
    if (e.target.closest('button, a, input, .chrome-top, .now-playing, .detail-sheet, .sheet-backdrop')) return;
    const rect = shell.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    if (relX < 0.30) prev(e);
    else next(e);
  });

  btnSound.addEventListener('click', (e) => {
    e.stopPropagation();
    AudioDirector.toggle(SLIDES[cur].track);
    updateSoundUI();
  });
  btnClean.addEventListener('click', (e) => { e.stopPropagation(); setClean(!cleanMode); });
  scrubber.addEventListener('input', () => {
    const targetIdx = parseInt(scrubber.value, 10) - 1;
    if (AudioDirector.autoEnableIfAllowed(SLIDES[targetIdx].track)) updateSoundUI();
    goTo(targetIdx);
  });

  // Delegate interactive clicks inside slides
  slidesEl.addEventListener('click', async (e) => {
    const gateBtn = e.target.closest('#btnGateStart');
    if (gateBtn) {
      e.stopPropagation();
      triggerNameDropBloom(e);
      AudioDirector.enable(SLIDES[1].track);
      updateSoundUI();
      goTo(1);
      return;
    }

    const startBtn = e.target.closest('#btnStart');
    if (startBtn) { e.stopPropagation(); AudioDirector.enable(SLIDES[2].track); updateSoundUI(); next(); return; }

    const restartBtn = e.target.closest('#btnRestart');
    if (restartBtn) { e.stopPropagation(); goTo(1); return; }

    const toHeroes = e.target.closest('#btnToHeroes');
    if (toHeroes) { e.stopPropagation(); goTo(24); return; }

    const shareAll = e.target.closest('#btnShareAll');
    if (shareAll) {
      e.stopPropagation();
      const base = location.href.split('?')[0];
      const urlLine = base.startsWith('http') ? `\n\nОткрыть (включай звук 🔊): ${base}` : '';
      const txt = `✸ РАСПАКОВКА QA 2026 — Лавка × Яндекс.Про!\n\n45 слайдов итогов года по Трекеру + всему чату + интерактивные Топ-6, досье и коллекционные карточки с выгрузкой в PNG 9:16:\n• 989 закрытых задач | 993 созданных тикета | 3 466 на радаре\n• 29 критов и блокеров | 76 эскалаций | 10 711 сообщений\n• Угадайки, чек Лавки, интерактивный словарь слов, ночной чат 04:11 и саундтрек из 15 треков!${urlLine}`;
      try { await navigator.clipboard.writeText(txt); showToast('Тизер со ссылкой скопирован!'); } catch { alert(txt); }
      return;
    }

    const drillBtn = e.target.closest('[data-sheet]');
    if (drillBtn) {
      e.stopPropagation();
      triggerNameDropBloom(e);
      if (AudioDirector.autoEnableIfAllowed(SLIDES[cur].track)) updateSoundUI();
      openSheet(drillBtn.getAttribute('data-sheet'));
      return;
    }

    const wordBtn = e.target.closest('[data-word]');
    if (wordBtn) {
      e.stopPropagation();
      triggerNameDropBloom(e);
      if (AudioDirector.autoEnableIfAllowed(SLIDES[cur].track)) updateSoundUI();
      openWordSheet(wordBtn.getAttribute('data-word'));
      return;
    }

    const dossierBtn = e.target.closest('[data-dossier]');
    if (dossierBtn) {
      e.stopPropagation();
      triggerNameDropBloom(e);
      if (AudioDirector.autoEnableIfAllowed(SLIDES[cur].track)) updateSoundUI();
      openDossierSheet(dossierBtn.getAttribute('data-dossier'));
      return;
    }

    const topTab = e.target.closest('.top-tab');
    if (topTab) {
      e.stopPropagation();
      triggerNameDropBloom(e);
      if (AudioDirector.autoEnableIfAllowed(SLIDES[cur].track)) updateSoundUI();
      const slideEl = topTab.closest('.slide');
      const targetId = topTab.getAttribute('data-tab');
      slideEl.querySelectorAll('.top-tab').forEach(b => b.classList.toggle('active', b === topTab));
      slideEl.querySelectorAll('.top-panel').forEach(p => p.classList.toggle('active', p.id === targetId));
      return;
    }

    const jumpHero = e.target.closest('[data-jump-hero]');
    if (jumpHero) {
      e.stopPropagation();
      triggerNameDropBloom(e);
      const id = jumpHero.getAttribute('data-jump-hero');
      if (AudioDirector.autoEnableIfAllowed(SLIDES[HERO_CARDS[id].slideIdx].track)) updateSoundUI();
      goTo(HERO_CARDS[id].slideIdx);
      return;
    }

    const jumpArc = e.target.closest('[data-jump-arc]');
    if (jumpArc) {
      e.stopPropagation();
      triggerNameDropBloom(e);
      const id = jumpArc.getAttribute('data-jump-arc');
      if (AudioDirector.autoEnableIfAllowed(SLIDES[HERO_CARDS[id].arcIdx].track)) updateSoundUI();
      goTo(HERO_CARDS[id].arcIdx);
      return;
    }

    const pngBtn = e.target.closest('[data-png]');
    if (pngBtn) {
      e.stopPropagation();
      triggerNameDropBloom(e);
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
      if (box.dataset.answered === '1') {
        const rect = shell.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width;
        if (relX < 0.30) prev(e);
        else next(e);
        return;
      }
      box.dataset.answered = '1';
      triggerNameDropBloom(e);
      if (AudioDirector.autoEnableIfAllowed(SLIDES[cur].track)) updateSoundUI();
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
    if (e.key === 'Escape') {
      if (sheetOpen) { closeSheet(); return; }
      if (cleanMode) { setClean(false); return; }
    }
    if (sheetOpen) return;
    if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); next(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
    if (e.key === 'm' || e.key === 'M') { AudioDirector.toggle(SLIDES[cur].track); updateSoundUI(); }
  });

  let tx = 0, ty = 0;
  shell.addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  shell.addEventListener('touchend', (e) => {
    if (sheetOpen) return;
    const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) dx < 0 ? next() : prev();
  }, { passive: true });

  initVisualizer();

  // Deep-link ?me=...
  const me = new URLSearchParams(location.search).get('me');
  if (me && HERO_CARDS[me]) goTo(HERO_CARDS[me].slideIdx);
  else goTo(0);
})();

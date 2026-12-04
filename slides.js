/* ==========================================================================
   QA WRAPPED 2026 (v4.5 — РАСПАКОВКА DIRECTOR'S CUT + TOP-6 EXPLORER)
   45 slides • 8 visual worlds • 15 tracks • Deep interactive Top-6 & Dossiers
   ========================================================================== */

const TRACKS = {
  parallel:    { file: 'audio/01_parallel.mp3',     label: 'OVERWERK, Pilotpriest — Parallel',        mood: 'electro', bpm: 124 },
  f1:          { file: 'audio/02_lose_my_mind.mp3', label: 'Don Toliver, Doja Cat — Lose My Mind',    mood: 'f1',      bpm: 122 },
  crown:       { file: 'audio/03_heavy_crown.mp3',  label: 'Linkin Park — Heavy Is the Crown',        mood: 'rock',    bpm: 132 },
  daylight:    { file: 'audio/04_daylight.mp3',     label: 'Max Richter — On The Nature Of Daylight', mood: 'strings', bpm: 64  },
  night:       { file: 'audio/05_night.mp3',        label: 'IVOXYGEN — the girl next door',           mood: 'cloud',   bpm: 96  },
  nov12:       { file: 'audio/06_nov12.mp3',        label: "Falling In Reverse — I'm Not a Vampire",  mood: 'rock',    bpm: 138 },
  batidao:     { file: 'audio/07_memes.mp3',        label: 'ZXKAI — NO BATIDAO',                      mood: 'phonk',   bpm: 130 },
  domino:      { file: 'audio/08_maks.mp3',         label: 'Dimension — Domino',                      mood: 'dnb',     bpm: 172 },
  rush:        { file: 'audio/09_oleg.mp3',         label: 'Dutch Melrose, Benny Mayne — RUSH',       mood: 'rush',    bpm: 128 },
  bunker:      { file: 'audio/10_bunker_boots.mp3', label: 'ftshsm — Бункер бутс ★ Трек года',       mood: 'phonk',   bpm: 134 },
  actor:       { file: 'audio/11_dimap.mp3',        label: 'HUSSVRX, $werve — HALLUCINATION',         mood: 'slowed',  bpm: 92  },
  propionate:  { file: 'audio/12_denis.mp3',        label: 'HELLBLADE — PROPIONATE',                  mood: 'phonk',   bpm: 132 },
  invisible:   { file: 'audio/13_roma.mp3',         label: 'Duran Duran — INVISIBLE',                 mood: 'synth',   bpm: 118 },
  letithappen: { file: 'audio/15_let_it_happen.mp3', label: 'Tame Impala — Let It Happen ★',          mood: 'synth',   bpm: 125 },
  young:       { file: 'audio/14_outro.mp3',        label: 'Vacations — Young',                       mood: 'indie',   bpm: 108 }
};

const HERO_CARDS = {
  maks: {
    id: 'maks', slideIdx: 27, arcIdx: 25, art: 'assets/hero_maks.jpg',
    name: 'Максим Казанцев', role: 'Штурман релизов', color: '#ffcc00',
    badge: '01 / 06 • #1 ПО ЗАДАЧАМ',
    metrics: [['476', 'задач закрыто'], ['615', 'создано + 21 крит'], ['74 / 71', 'утра и дьюты']],
    quote: '«Я буквально не могу курсором двигать)) мешаю агенту»',
    footer: '#1 ЗАДАЧИ • #1 ЭСКАЛАЦИИ • #1 AI',
    dossier: {
      partner: 'Олег Бабич (868 быстрых диалогов)',
      words: '«release / beta» (95%), «агент / MCP» (#1 — 28)',
      kvs: [['2 535', 'сообщений (#1)'], ['17 570', 'слов (#1)'], ['1 612', 'на радаре (#1)'], ['38', 'эскалаций (#1)'], ['1 024', 'реплая (#1)'], ['173', 'ссылки (#1)']],
      note: 'Абсолютный #1 в команде по закрытым задачам (476), созданным тикетам (615), критам (21), личным закрытиям дьютов (71), утренним стартам (74) и длине монолога (10 сообщений за 6 минут).'
    }
  },
  oleg: {
    id: 'oleg', slideIdx: 30, arcIdx: 28, art: 'assets/hero_oleg.jpg',
    name: 'Олег Бабич', role: 'Реактивный снайпер QA', color: '#38bdf8',
    badge: '02 / 06 • #1 СКОРОСТЬ',
    metrics: [['18 сек', 'медиана ответа'], ['146', 'задач + 11 смоуков'], ['36 / 90%', 'вечеров и «пупупу»']],
    quote: '«Конфиги я еще до багрепорта нашел все и проверил (тестинг/прод)»',
    footer: '#1 СКОРОСТЬ • #1 ВЕЧЕРНИЙ СТРАЖ',
    dossier: {
      partner: 'Максим Казанцев (868 диалогов) & Дима Б. (542)',
      words: '«пупупу» (90%!), «ваще» (100%!), «500/упал» (#1 — 31)',
      kvs: [['18 сек', 'медиана ответа (#1)'], ['1 157', 'ответов < 1 мин'], ['2 236', 'сообщений (#2)'], ['114', '«хаха/ору» (#1)'], ['451', 'на радаре (#3)'], ['11', 'смоуков прода (#1)']],
      note: 'Самый быстрый отклик в команде, #1 Вечерний страж (36 раз закрывал день), #1 по смеху и #2 по закрытым задачам (146) + 6 недель дежурств.'
    }
  },
  dimab: {
    id: 'dimab', slideIdx: 33, arcIdx: 31, art: 'assets/hero_dimab.jpg',
    name: 'Дмитрий Борона', role: 'Страж прода и дебага', color: '#00e599',
    badge: '03 / 06 • #1 ДЕЖУРСТВА',
    metrics: [['7 нед.', 'дежурств (#1)'], ['77', 'Charles & ADB'], ['145 дн.', 'в строю + 40 дьютов']],
    quote: '«Смотрю, круто инструкция есть. А это оказывается моя»',
    footer: '#1 ДЕЖУРСТВА • #1 ДЕБАГ • 100% ПЖСТА',
    dossier: {
      partner: 'Олег Бабич (542 диалога) & Максим (421)',
      words: '«пжста» (100%!), «благодарю» (83%), «лавка/склад» (#1 — 46)',
      kvs: [['7 нед.', 'дежурств (#1)'], ['40', 'дьютов закрыл (#2)'], ['110', 'тикетов создал (#2)'], ['17', 'эскалаций (#2)'], ['145 дн.', 'в чате (#1)'], ['54', '«спасибо» команде (#1)']],
      note: 'Главный дежурный года, #1 по Charles/ADB/логам (77 разборов), 35 сжатых видео-пруфов, пойманный блокер маршрута и автор самой залайканной инструкции года.'
    }
  },
  dimap: {
    id: 'dimap', slideIdx: 36, arcIdx: 34, art: 'assets/hero_dimap.jpg',
    name: 'Дмитрий Прокудин', role: 'Щит прода и чата', color: '#ff5a36',
    badge: '04 / 06 • #1 БАГХАНТЕР',
    metrics: [['60', 'дьютов поймано'], ['266', 'быстрых ответов'], ['37', '«спасибо» (#1)']],
    quote: '«на тикет посмотрел вроде ок — протестировано»',
    footer: '#1 БАГХАНТЕР • #1 СКОРАЯ QA-ПОМОЩЬ',
    dossier: {
      partner: 'Максим Казанцев (582 диалога) & Олег (421)',
      words: '«походу» (52%), «прикол» (50%), «спасиб» (61%)',
      kvs: [['60', 'дьютов поймал (#1)'], ['266', 'быстрых ответов (#1)'], ['37', '«спасибо» получено (#1)'], ['109', 'задач закрыто'], ['10', 'смоуков прода'], ['26.7', 'симв/смс (лаконизм #1)']],
      note: 'Главный багхантер и скорая QA-помощь всей команды: отвечает первым, выручает без воды и держит 406 тикетов на радаре + 5 недель дежурств.'
    }
  },
  denis: {
    id: 'denis', slideIdx: 39, arcIdx: 37, art: 'assets/hero_denis.jpg',
    name: 'Денис Соловьёв', role: 'Титан заказов и WMS', color: '#fb923c',
    badge: '05 / 06 • #1 ORDER-FLOW',
    metrics: [['316', 'WMS & заказы'], ['461', 'тикет на радаре'], ['56 / 6', 'дьютов и недель']],
    quote: '«я себе всех курьеров заказами заблочил)»',
    footer: '#1 ЗАКАЗЫ И WMS • #2 БАГХАНТЕР',
    dossier: {
      partner: 'Максим Казанцев (564 диалога) & Олег (433)',
      words: '«заказ» (#1 — 104!), «слот/смена» (#1 — 37!), «отображается» (77%)',
      kvs: [['316', 'тредов WMS+заказы (#1)'], ['461', 'на радаре (#2)'], ['116', 'задач закрыто (#3)'], ['56', 'дьютов поймано (#2)'], ['6 нед.', 'дежурств (#2)'], ['144 дн.', 'активных дней (#2)']],
      note: 'Энциклопедия полного цикла заказа — от полки даркстора до рук курьера. Поймал крит автопринятия заказа, 127 ссылок в чате (#3) и железная выдержка.'
    }
  },
  roma: {
    id: 'roma', slideIdx: 42, arcIdx: 40, art: 'assets/hero_roma.jpg',
    name: 'Роман Василык', role: 'Тихий снайпер QA', color: '#d8ff2a',
    badge: '06 / 06 • #1 КПД ГОДА',
    metrics: [['18 / 100', 'КПД задач (#1!)'], ['105', 'QA-задач за год'], ['2', 'крита и блокера']],
    quote: '«Симулятор скачивания сборок (в моем случае еще и прода)»',
    footer: '#1 КПД ×3 • INVISIBLE EDITION',
    dossier: {
      partner: 'Командный снайпер (68 точечных ответов)',
      words: '«прост», «токен», лучшая плотность текста (8.9 слов/смс)',
      kvs: [['18 / 100', 'задач на 100 смс (#1)'], ['105', 'QA-задач за год'], ['21', 'дьют поймано'], ['2', 'крита и блокера'], ['173', 'тикета на радаре'], ['56.9', 'симв/смс (#2 глубина)']],
      note: 'КПД почти в 3 раза выше среднего по команде, пойманный блокер зависания логина, автор легендарного ночного вопроса в 04:11 и реплики про пиво и будильник (♥4).'
    }
  }
};

const BUZZ_TOPS = {
  'заказ': [['Денис', 104], ['Дима Б.', 94], ['Олег', 69], ['Дима П.', 57], ['Максим', 51], ['Роман', 43]],
  'прод': [['Максим', 65], ['Олег', 49], ['Дима Б.', 27], ['Денис', 22], ['Дима П.', 21], ['Роман', 12]],
  'курьер / кура': [['Максим', 44], ['Олег', 33], ['Дима Б.', 31], ['Денис', 27], ['Дима П.', 27], ['Роман', 18]],
  'лавка / склад': [['Дима Б.', 46], ['Олег', 39], ['Денис', 28], ['Максим', 21], ['Дима П.', 20], ['Роман', 9]],
  'дьют': [['Максим', 38], ['Дима Б.', 35], ['Олег', 28], ['Денис', 26], ['Дима П.', 7], ['Роман', 5]],
  'слот / смена': [['Денис', 37], ['Олег', 28], ['Дима П.', 22], ['Дима Б.', 22], ['Максим', 18], ['Роман', 9]],
  '500 / упал': [['Олег', 31], ['Дима Б.', 24], ['Максим', 22], ['Денис', 21], ['Дима П.', 16], ['Роман', 11]],
  'тестинг': [['Олег', 26], ['Максим', 24], ['Дима Б.', 24], ['Дима П.', 16], ['Роман', 9], ['Денис', 7]],
  'ИИ / MCP / агент': [['Максим', 28], ['Олег', 21], ['Дима Б.', 20], ['Дима П.', 20], ['Роман', 6], ['Денис', 1]],
  'аллюр / автотест': [['Максим', 21], ['Дима Б.', 19], ['Олег', 18], ['Денис', 8], ['Дима П.', 2], ['Роман', 2]]
};

const SHEETS = {
  chat_tops: {
    kicker: 'ТОП-6 ЧАТА • 10 711 СООБЩЕНИЙ',
    title: 'Кто держал пульс Телемоста',
    tabs: [
      { id: 'msgs', label: 'Сообщения', rows: [['Максим Казанцев', 2535, '23.7%'], ['Олег Бабич', 2236, '20.9%'], ['Дмитрий Борона', 1872, '17.5%'], ['Дмитрий Прокудин', 1764, '16.5%'], ['Денис Соловьёв', 1678, '15.7%'], ['Роман Василык', 582, '5.4%']] },
      { id: 'words', label: 'Слова', rows: [['Максим Казанцев', 17570, '58.2 симв/смс'], ['Олег Бабич', 13338, '33.5 симв/смс'], ['Дмитрий Борона', 12399, '47.1 симв/смс'], ['Дмитрий Прокудин', 7902, '26.7 симв/смс'], ['Денис Соловьёв', 7894, '35.6 симв/смс'], ['Роман Василык', 5211, '56.9 симв/смс']] },
      { id: 'laugh', label: 'Смех', rows: [['Олег Бабич', 120, 'король юмора'], ['Дмитрий Борона', 26, ''], ['Денис Соловьёв', 21, ''], ['Максим Казанцев', 15, ''], ['Роман Василык', 15, ''], ['Дмитрий Прокудин', 13, '']] },
      { id: 'links', label: 'Ссылки', rows: [['Максим Казанцев', 173, '1 024 реплая'], ['Дмитрий Борона', 151, '458 реплаев'], ['Денис Соловьёв', 127, '245 реплаев'], ['Дмитрий Прокудин', 51, '240 реплаев'], ['Олег Бабич', 27, '634 реплая'], ['Роман Василык', 18, '109 реплаев']] }
    ],
    note: 'Рекорд стабильности в чате: Дима Борона писал 145 дней из ~150 рабочих, Максим и Денис — по 144 дня.'
  },
  receipt_tops: {
    kicker: 'РАСШИФРОВКА ЧЕКА №2026',
    title: 'Смоуки прода и дни в строю',
    tabs: [
      { id: 'smokes', label: 'Смоуки и регрессы (48)', rows: [['Максим Казанцев', 11, ''], ['Олег Бабич', 11, ''], ['Дмитрий Прокудин', 10, ''], ['Денис Соловьёв', 8, ''], ['Дмитрий Борона', 5, ''], ['Роман Василык', 3, '']] },
      { id: 'days', label: 'Активные дни в чате', rows: [['Дмитрий Борона', 145, '#1'], ['Максим Казанцев', 144, '#2'], ['Денис Соловьёв', 144, '#2'], ['Олег Бабич', 137, ''], ['Дмитрий Прокудин', 137, ''], ['Роман Василык', 102, '']] }
    ],
    note: 'Все цифры сверены по Трекеру за 2026 год и полной выгрузке Телемоста с 26 марта по 4 декабря.'
  },
  tracker_qa: {
    kicker: 'ТРЕКЕР • ОЧЕРЕДЬ QA (725 ЗАДАЧ)',
    title: 'Детализация по QA-задачам',
    tabs: [
      { id: 'qa725', label: 'QA-задачи (725)', rows: [['Максим Казанцев', 166, '22.9%'], ['Олег Бабич', 138, '19.0%'], ['Денис Соловьёв', 132, '18.2%'], ['Роман Василык', 105, '14.5%'], ['Дмитрий Прокудин', 102, '14.1%'], ['Дмитрий Борона', 82, '11.3%']] },
      { id: 'all989', label: 'Все закрытые (989)', rows: [['Максим Казанцев', 476, 'вкл. автохилл'], ['Олег Бабич', 146, ''], ['Денис Соловьёв', 116, ''], ['Дмитрий Прокудин', 109, ''], ['Дмитрий Борона', 86, ''], ['Роман Василык', 56, '']] }
    ],
    note: 'Почти по 2 проверенные задачи каждый календарный день года — на команду из 6 человек.'
  },
  duty_closed: {
    kicker: 'ДЕЖУРСТВА • ФИНАЛЬНЫЕ ЗАКРЫТИЯ',
    title: 'Кто лично закрыл 139 дьютов',
    tabs: [
      { id: 'closed139', label: 'Закрыто лично (139)', rows: [['Максим Казанцев', 71, '51%'], ['Дмитрий Борона', 40, '29%'], ['Олег Бабич', 10, ''], ['Дмитрий Прокудин', 10, ''], ['Денис Соловьёв', 5, ''], ['Роман Василык', 3, '']] },
      { id: 'weeks29', label: 'Недели дежурств (29)', rows: [['Дмитрий Борона', 7, '#1'], ['Олег Бабич', 6, '#2'], ['Денис Соловьёв', 6, '#2'], ['Максим Казанцев', 5, '#3'], ['Дмитрий Прокудин', 5, '#3']] }
    ],
    note: 'Всего за 2026 год по стриму «Курьеры и order-flow» прилетело 604 дьюта — 529 уже закрыто (87.6%).'
  },
  morning_night: {
    kicker: 'БИОРИТМЫ • КТО ПЕРВЫЙ И ПОСЛЕДНИЙ',
    title: 'Жаворонки vs Вечерние стражи',
    tabs: [
      { id: 'morn', label: 'Утренние стартеры', rows: [['Максим Казанцев', 74, 'почти каждый 2-й день'], ['Дмитрий Борона', 45, ''], ['Олег Бабич', 16, ''], ['Денис Соловьёв', 13, ''], ['Дмитрий Прокудин', 11, ''], ['Роман Василык', 3, '']] },
      { id: 'eve', label: 'Вечерние стражи', rows: [['Олег Бабич', 36, '#1'], ['Дмитрий Борона', 35, '#2'], ['Дмитрий Прокудин', 31, '#3'], ['Денис Соловьёв', 27, ''], ['Максим Казанцев', 24, ''], ['Роман Василык', 9, '']] }
    ],
    note: 'Максим открывает смену, Олег и Дима Б. закрывают свет в чате вечером.'
  },
  helpers_thanks: {
    kicker: 'ВЗАИМОВЫРУЧКА • СКОРАЯ QA-ПОМОЩЬ',
    title: 'Главные решалы чата',
    tabs: [
      { id: 'fast', label: 'Ответы на «?»', rows: [['Дмитрий Прокудин', 266, '#1'], ['Максим Казанцев', 247, '#2'], ['Олег Бабич', 238, '#3'], ['Денис Соловьёв', 205, ''], ['Дмитрий Борона', 202, ''], ['Роман Василык', 68, '']] },
      { id: 'rcvd', label: '«Спасибо» получено', rows: [['Дмитрий Прокудин', 37, '#1 Решала'], ['Дмитрий Борона', 25, '#2'], ['Олег Бабич', 25, '#2'], ['Денис Соловьёв', 21, ''], ['Максим Казанцев', 19, ''], ['Роман Василык', 11, '']] },
      { id: 'given', label: '«Спасибо» сказано', rows: [['Дмитрий Борона', 54, '#1 благодарный'], ['Максим Казанцев', 33, '#2'], ['Денис Соловьёв', 16, ''], ['Дмитрий Прокудин', 16, ''], ['Олег Бабич', 15, ''], ['Роман Василык', 11, '']] }
    ],
    note: 'Посчитано по реальным быстрым ответам на вопросы в пределах 10 минут и благодарностям коллег сразу после ответа.'
  }
};

function renderInlineTop(rows, accentClass) {
  const max = Math.max(...rows.map(r => r[1]), 1);
  return `<div class="swiss-list">${rows.map(([name, val, sub], idx) => `
    <div class="swiss-bar-wrap">
      <div class="swiss-bar-head">
        <span>0${idx + 1} ${name}${sub ? ` <small style="opacity:0.6;font-weight:500">• ${sub}</small>` : ''}</span>
        <span class="swiss-bar-num">${val.toLocaleString('ru-RU')}</span>
      </div>
      <div class="swiss-bar-track"><div class="swiss-bar-fill ${idx === 0 ? accentClass : ''}" style="width:${Math.max(10, Math.round(val / max * 100))}%"></div></div>
    </div>`).join('')}</div>`;
}

function renderHeroCard(h) {
  return `
    <div class="hero-overlay-bottom" style="--hc:${h.color}">
      <div class="hero-kicker-row">
        <span class="hero-badge">${h.badge}</span>
      </div>
      <div>
        <div class="hero-name-xl">${h.name}</div>
        <div class="hero-role-xl">${h.role}</div>
      </div>
      <div class="hero-metrics-strip">
        ${h.metrics.map(([v, l]) => `<div><div class="hm-v">${v}</div><div class="hm-l">${l}</div></div>`).join('')}
      </div>
      <div class="hero-quote-line">${h.quote}</div>
      <div class="card-actions interactive">
        <button class="card-btn nd-target" data-png="${h.id}">PNG 9:16</button>
        <button class="card-btn sec nd-target" data-dossier="${h.id}">Досье</button>
        <button class="card-btn sec" data-link="${h.id}">Ссылка</button>
      </div>
    </div>
  `;
}

const SLIDES = [
  /* ===================== 0. ULTRA-MINIMALIST SOUND GATE ===================== */
  {
    world: 'w-gate', gate: true, track: 'parallel', amb: 'rgba(255,240,0,0.08)',
    html: `
      <div class="gate-wrap">
        <div class="gate-icon">
          <div class="gate-ring"></div>
          <div class="gate-ring r2"></div>
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#FFF000" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
          </svg>
        </div>
        <div class="gate-title">Включи звук</div>
        <p class="gate-sub">У каждого раздела свой трек — в наушниках или со звуком эта история заходит совсем иначе.</p>
        <button class="gate-btn nd-target interactive" id="btnGateStart">Смотреть со звуком</button>
        <div class="gate-meta">QA ЛАВКА × ЯНДЕКС.ПРО • 2026</div>
      </div>
    `
  },
  /* ===================== АКТ I: СТАРТ И МАСШТАБ (1–8) ===================== */
  {
    world: 'w-art', art: 'assets/cover_2026.jpg', track: 'parallel', amb: 'rgba(0,229,153,0.28)',
    html: `
      <div style="margin-top:8px">
        <div class="eyebrow" style="color:#d8ff2a">КОМАНДА ТЕСТИРОВАНИЯ • ЛАВКА × ЯНДЕКС.ПРО</div>
        <div class="big-title" style="font-size:36px;line-height:0.98">QA ИТОГИ<br><span style="color:#00e599">2026</span></div>
      </div>
      <div style="margin-top:auto">
        <p class="lead" style="font-size:13.5px;opacity:0.86;margin-bottom:14px">
          Реальная статистика Трекера, весь наш чат в Телемосте и 6 коллекционных карточек с саундтреком года.
        </p>
        <button class="pill-cta nd-target interactive" id="btnStart">Погнали →</button>
        <div class="cover-chips interactive">
          <button class="c-chip" data-jump-hero="maks">Максим</button>
          <button class="c-chip" data-jump-hero="oleg">Олег</button>
          <button class="c-chip" data-jump-hero="dimab">Дима Б.</button>
          <button class="c-chip" data-jump-hero="dimap">Дима П.</button>
          <button class="c-chip" data-jump-hero="denis">Денис</button>
          <button class="c-chip" data-jump-hero="roma">Роман</button>
        </div>
      </div>
    `
  },
  {
    world: 'w-paper', light: true, track: 'parallel', amb: 'rgba(243,239,230,0.14)',
    html: `
      <div style="margin:auto 0">
        <div class="eyebrow" style="color:#ff2b26">26 МАРТА — 4 ДЕКАБРЯ 2026</div>
        <div class="big-title" style="font-size:24px">После переезда из Телеги мы не молчали ни дня</div>
        <div class="giant-num xl" data-count="10711">10 711</div>
        <div class="marquee"><span>64 439 СЛОВ • 6 БОЕВЫХ QA • 145 РАБОЧИХ ДНЕЙ • 64 439 СЛОВ • 6 БОЕВЫХ QA • 145 РАБОЧИХ ДНЕЙ • </span></div>
        <p class="lead" style="margin-top:14px">
          Это объём полноценного романа — только вместо глав про любовь тут «легли сборки», «чей курьер?» и «прод 500тит».
        </p>
        <button class="drill-btn dark nd-target interactive" data-sheet="chat_tops"><span class="drill-dot"></span>Топ-6 чата: сообщения, слова, смех →</button>
      </div>
    `
  },
  {
    world: 'w-cinema', track: 'parallel', amb: 'rgba(0,229,153,0.18)',
    html: `
      <div style="margin:auto 0;display:flex;flex-direction:column">
        <div class="receipt" style="margin:0">
          <div class="rcp-head">
            <div class="rcp-logo">ЯНДЕКС ЛАВКА • QA</div>
            <div class="rcp-meta">ЧЕК ЗА 2026 ГОД • КАССА #06-PRO</div>
            <div class="rcp-meta">01.01.2026 — 04.12.2026</div>
          </div>
          <div class="rcp-row"><span>ЗАКРЫТО ЗАДАЧ В ТРЕКЕРЕ</span><strong>989 шт</strong></div>
          <div class="rcp-row"><span>СОЗДАНО ТИКЕТОВ И БАГОВ</span><strong>993 шт</strong></div>
          <div class="rcp-row"><span>ТИКЕТОВ НА РАДАРЕ</span><strong>3 466 шт</strong></div>
          <div class="rcp-row"><span>ЗАКРЫТО ДЬЮТОВ СТРИМА</span><strong>529 / 604</strong></div>
          <div class="rcp-row"><span>СМОУКОВ И РЕГРЕССОВ ПРОДА</span><strong>48 шт</strong></div>
          <div class="rcp-row"><span>НЕДЕЛЬ ДЕЖУРСТВ PRO</span><strong>29 нед</strong></div>
          <div class="rcp-row"><span>КРИТОВ И БЛОКЕРОВ ПОЙМАНО</span><strong>29 шт</strong></div>
          <div class="rcp-row"><span>ЭСКАЛАЦИЙ СМЕЖНИКАМ</span><strong>76 шт</strong></div>
          <div class="rcp-row"><span>СООБЩЕНИЙ В ВЫХОДНЫЕ</span><strong>1 шт</strong></div>
          <div class="rcp-total"><span>ИТОГО ЗА ГОД</span><span>0% ХАЛТУРЫ</span></div>
          <div class="barcode"></div>
          <div class="rcp-foot">СПАСИБО ЗА СМЕНУ • УВИДИМСЯ В 2027</div>
        </div>
        <button class="drill-btn nd-target interactive" style="align-self:center;margin-top:10px" data-sheet="receipt_tops"><span class="drill-dot"></span>Расшифровка чека: смоуки и дни →</button>
      </div>
    `
  },
  {
    world: 'w-acid', light: true, track: 'f1', amb: 'rgba(216,255,42,0.25)',
    html: `
      <div style="margin:auto 0">
        <div class="eyebrow">ИНТЕРАКТИВ • УГАДАЙКА #1</div>
        <div class="big-title">В какой день недели наш чат буквально горит?</div>
        <div class="nd-badge dark"><span></span>ТАПНИ ПО ВАРИАНТУ ОТВЕТА</div>
        <div class="quiz-opts interactive nd-zone" data-quiz="q1">
          <button class="quiz-btn nd-target" data-ok="0"><span>Понедельник — все проснулись</span><span>→</span></button>
          <button class="quiz-btn nd-target" data-ok="0"><span>Среда — маленькая пятница</span><span>→</span></button>
          <button class="quiz-btn nd-target" data-ok="1"><span>Пятница — регресс и релиз!</span><span>→</span></button>
        </div>
        <div class="quiz-reveal" id="rev-q1">
          <b>В точку — ПЯТНИЦА (2 676 сообщений)!</b> На втором месте четверг (2 498), а самый тихий день недели — среда (1 517). Кто бы сомневался, что главный движ всегда перед выходными!
          <div class="quiz-next-hint">Тапни, чтобы листать дальше →</div>
        </div>
      </div>
    `
  },
  {
    world: 'w-paper', light: true, track: 'f1', amb: 'rgba(255,122,26,0.2)',
    html: `
      <div class="eyebrow" style="color:#ff2b26">ТРЕКЕР 2026 • ВСЕ ОЧЕРЕДИ</div>
      <div class="big-title">989 закрытых задач</div>
      <p class="lead" style="font-size:13px;opacity:0.7;margin-bottom:8px">Абсолютный зачёт по закрытым тикетам за год</p>
      <div class="swiss-list">
        <div class="swiss-bar-wrap"><div class="swiss-bar-head"><span>01 Максим Казанцев</span><span class="swiss-bar-num">476</span></div><div class="swiss-bar-track"><div class="swiss-bar-fill accent-red" style="width:100%"></div></div></div>
        <div class="swiss-bar-wrap"><div class="swiss-bar-head"><span>02 Олег Бабич</span><span class="swiss-bar-num">146</span></div><div class="swiss-bar-track"><div class="swiss-bar-fill" style="width:48%"></div></div></div>
        <div class="swiss-bar-wrap"><div class="swiss-bar-head"><span>03 Денис Соловьёв</span><span class="swiss-bar-num">116</span></div><div class="swiss-bar-track"><div class="swiss-bar-fill" style="width:39%"></div></div></div>
        <div class="swiss-bar-wrap"><div class="swiss-bar-head"><span>04 Дмитрий Прокудин</span><span class="swiss-bar-num">109</span></div><div class="swiss-bar-track"><div class="swiss-bar-fill" style="width:36%"></div></div></div>
        <div class="swiss-bar-wrap"><div class="swiss-bar-head"><span>05 Дмитрий Борона</span><span class="swiss-bar-num">86</span></div><div class="swiss-bar-track"><div class="swiss-bar-fill" style="width:29%"></div></div></div>
        <div class="swiss-bar-wrap"><div class="swiss-bar-head"><span>06 Роман Василык (105 в QA)</span><span class="swiss-bar-num">56</span></div><div class="swiss-bar-track"><div class="swiss-bar-fill" style="width:22%"></div></div></div>
      </div>
      <button class="drill-btn dark nd-target interactive" data-sheet="tracker_qa"><span class="drill-dot"></span>Подробнее: зачёт по 725 QA-задачам →</button>
    `
  },
  {
    world: 'w-cobalt', track: 'f1', amb: 'rgba(22,60,255,0.32)',
    html: `
      <div class="eyebrow" style="color:#fff000">СОЗДАНО И НА РАДАРЕ • 2026</div>
      <div class="big-title">993 тикета создано.<br>3 466 — на радаре.</div>
      <div class="swiss-list" style="margin-top:12px">
        <div class="swiss-row"><span class="swiss-rank">01</span><div class="swiss-name">Максим Казанцев<span class="swiss-sub">1 612 на радаре • 11 смоуков</span></div><span class="swiss-val" style="color:#fff000">615</span></div>
        <div class="swiss-row"><span class="swiss-rank">02</span><div class="swiss-name">Дмитрий Борона<span class="swiss-sub">363 на радаре • 17 эскалаций</span></div><span class="swiss-val">110</span></div>
        <div class="swiss-row"><span class="swiss-rank">03</span><div class="swiss-name">Дмитрий Прокудин<span class="swiss-sub">406 на радаре • 10 смоуков</span></div><span class="swiss-val">99</span></div>
        <div class="swiss-row"><span class="swiss-rank">04</span><div class="swiss-name">Денис Соловьёв<span class="swiss-sub">461 на радаре (#2!) • 8 смоуков</span></div><span class="swiss-val">78</span></div>
        <div class="swiss-row"><span class="swiss-rank">05</span><div class="swiss-name">Олег Бабич<span class="swiss-sub">451 на радаре (#3!) • 11 смоуков</span></div><span class="swiss-val">58</span></div>
        <div class="swiss-row"><span class="swiss-rank">06</span><div class="swiss-name">Роман Василык<span class="swiss-sub">173 на радаре • 2 крита</span></div><span class="swiss-val">33</span></div>
      </div>
    `
  },
  {
    world: 'w-rasp-red', track: 'f1', amb: 'rgba(255,43,38,0.34)',
    html: `
      <div class="eyebrow" style="color:#fff">БОЕВЫЕ ДЕЖУРСТВА • МАЙ — ДЕКАБРЬ</div>
      <div class="big-title" style="color:#fff000">29 недель на передовой</div>
      <p class="lead" style="color:#fff;font-size:13.5px;margin-bottom:10px">Закрыли 529 из 604 дьютов стрима (87.6%) и 139 раз лично поставили финальный статус «Закрыт».</p>
      <div class="swiss-list" style="color:#fff">
        <div class="swiss-row"><span class="swiss-rank">01</span><div class="swiss-name">Дмитрий Борона<span class="swiss-sub">40 личных закрытий (#2)</span></div><span class="swiss-val" style="color:#fff000">7 нед</span></div>
        <div class="swiss-row"><span class="swiss-rank">02</span><div class="swiss-name">Олег Бабич<span class="swiss-sub">10 личных закрытий</span></div><span class="swiss-val" style="color:#fff000">6 нед</span></div>
        <div class="swiss-row"><span class="swiss-rank">02</span><div class="swiss-name">Денис Соловьёв<span class="swiss-sub">56 найденных дьютов (#2)</span></div><span class="swiss-val" style="color:#fff000">6 нед</span></div>
        <div class="swiss-row"><span class="swiss-rank">03</span><div class="swiss-name">Максим Казанцев<span class="swiss-sub">71 личное закрытие (#1!)</span></div><span class="swiss-val">5 нед</span></div>
        <div class="swiss-row"><span class="swiss-rank">03</span><div class="swiss-name">Дмитрий Прокудин<span class="swiss-sub">60 найденных дьютов (#1!)</span></div><span class="swiss-val">5 нед</span></div>
      </div>
      <button class="drill-btn nd-target interactive" data-sheet="duty_closed"><span class="drill-dot"></span>Кто лично закрыл 139 дьютов →</button>
    `
  },
  {
    world: 'w-mint', light: true, track: 'f1', amb: 'rgba(0,229,153,0.28)',
    html: `
      <div class="eyebrow">ОХОТА НА БАГИ • 243 ДЬЮТА</div>
      <div class="big-title">Главные багхантеры года</div>
      <p class="lead" style="font-size:13px;opacity:0.75;margin-bottom:10px">Сколько инцидентов и багов каждый лично занёс в очередь дежурства</p>
      <div class="swiss-list">
        <div class="swiss-bar-wrap"><div class="swiss-bar-head"><span>01 Дмитрий Прокудин</span><span class="swiss-bar-num">60</span></div><div class="swiss-bar-track"><div class="swiss-bar-fill" style="width:100%"></div></div></div>
        <div class="swiss-bar-wrap"><div class="swiss-bar-head"><span>02 Денис Соловьёв</span><span class="swiss-bar-num">56</span></div><div class="swiss-bar-track"><div class="swiss-bar-fill" style="width:93%"></div></div></div>
        <div class="swiss-bar-wrap"><div class="swiss-bar-head"><span>03 Дмитрий Борона</span><span class="swiss-bar-num">54</span></div><div class="swiss-bar-track"><div class="swiss-bar-fill" style="width:90%"></div></div></div>
        <div class="swiss-bar-wrap"><div class="swiss-bar-head"><span>04 Олег Бабич</span><span class="swiss-bar-num">27</span></div><div class="swiss-bar-track"><div class="swiss-bar-fill" style="width:45%"></div></div></div>
        <div class="swiss-bar-wrap"><div class="swiss-bar-head"><span>05 Максим Казанцев</span><span class="swiss-bar-num">25</span></div><div class="swiss-bar-track"><div class="swiss-bar-fill" style="width:42%"></div></div></div>
        <div class="swiss-bar-wrap"><div class="swiss-bar-head"><span>06 Роман Василык</span><span class="swiss-bar-num">21</span></div><div class="swiss-bar-track"><div class="swiss-bar-fill" style="width:35%"></div></div></div>
      </div>
    `
  },

  /* ===================== АКТ II: БОСС-ФАЙТ, ДРАМА И ЧАТ (9–22) ===================== */
  {
    world: 'w-art', art: 'assets/boss_crits.jpg', track: 'crown', amb: 'rgba(255,46,59,0.34)',
    html: `
      <div style="margin-top:8px">
        <div class="eyebrow" style="color:#ff5a5f">HEAVY IS THE CROWN • ЗАЩИТА ПРОДА</div>
        <div class="big-title" style="font-size:30px">Босс-файт 2026</div>
      </div>
      <div style="margin-top:auto">
        <div class="giant-num" style="color:#ff3b3f;margin-bottom:6px" data-count="29">29</div>
        <div class="big-title" style="font-size:21px">Критов и блокеров остановлено</div>
        <p class="lead" style="font-size:13.5px;opacity:0.86">
          Это те самые баги, которые могли положить логин, сломать маршруты курьеров или оборвать поддержку — но не доехали до прода.
        </p>
      </div>
    `
  },
  {
    world: 'w-cinema', track: 'crown', amb: 'rgba(255,46,59,0.28)',
    html: `
      <div class="eyebrow" style="color:#ff4d5a">ДОСКА СПАСЁННОГО ПРОДА</div>
      <div class="big-title">Главные перехваты года</div>
      <div class="swiss-list" style="margin-top:10px">
        <div class="swiss-row"><span class="swiss-rank" style="color:#ff4d5a;opacity:1">21×</span><div class="swiss-name">Максим Казанцев<span class="swiss-sub">Абсолютный #1 по критам и блокерам релизов</span></div></div>
        <div class="swiss-row"><span class="swiss-rank" style="color:#00e599;opacity:1">BLK</span><div class="swiss-name">Дмитрий Борона<span class="swiss-sub">Поймал выброс из заказа при построении маршрута</span></div></div>
        <div class="swiss-row"><span class="swiss-rank" style="color:#d8ff2a;opacity:1">BLK</span><div class="swiss-name">Роман Василык<span class="swiss-sub">Остановил зависание Про при логине в рабочий парк</span></div></div>
        <div class="swiss-row"><span class="swiss-rank" style="color:#38bdf8;opacity:1">CRT</span><div class="swiss-name">Олег Бабич<span class="swiss-sub">Дожал фикс вложений в чате поддержки у смежников</span></div></div>
        <div class="swiss-row"><span class="swiss-rank" style="color:#fb923c;opacity:1">CRT</span><div class="swiss-name">Денис Соловьёв<span class="swiss-sub">Поймал неразворачивание Про при автопринятии заказа</span></div></div>
      </div>
    `
  },
  {
    world: 'w-paper', light: true, track: 'crown', amb: 'rgba(22,60,255,0.22)',
    html: `
      <div class="eyebrow" style="color:#163cff">КРОСС-КОМАНДНЫЙ ИМПАКТ</div>
      <div class="big-title">Дипломаты Яндекса</div>
      <div class="giant-num md" style="color:#163cff" data-count="76">76</div>
      <p class="lead" style="font-size:13.5px;margin-bottom:10px">
        Столько эскалаций мы завели в смежные команды Такси, Еды, Байков, Поддержки и платформы Про.
      </p>
      <div class="swiss-list">
        <div class="swiss-row"><span class="swiss-rank">01</span><div class="swiss-name">Максим Казанцев</div><span class="swiss-val" style="color:#163cff">38</span></div>
        <div class="swiss-row"><span class="swiss-rank">02</span><div class="swiss-name">Дмитрий Борона</div><span class="swiss-val">17</span></div>
        <div class="swiss-row"><span class="swiss-rank">03</span><div class="swiss-name">Дмитрий Прокудин</div><span class="swiss-val">9</span></div>
        <div class="swiss-row"><span class="swiss-rank">04</span><div class="swiss-name">Олег Бабич & Денис Соловьёв</div><span class="swiss-val">по 6</span></div>
      </div>
    `
  },
  {
    world: 'w-cinema', track: 'daylight', amb: 'rgba(255,255,255,0.08)',
    html: `
      <div style="margin:auto 0;text-align:center">
        <div class="eyebrow" style="opacity:0.55">ВКЛЮЧИ ЗВУК • ДРАМА ГОДА</div>
        <p class="lead" style="margin:0 auto 14px;opacity:0.8">
          За 8 месяцев в Телемосте — среди 10 711 сообщений — в субботу и воскресенье вся команда написала ровно...
        </p>
        <div class="giant-num xl" style="color:#fff000;font-size:128px;margin:10px 0">1</div>
        <div class="big-title" style="font-size:20px">одно сообщение.</div>
        <p style="font-family:var(--font-mono);font-size:11px;opacity:0.5;margin-top:16px">Тапни справа, чтобы увидеть, что там было →</p>
      </div>
    `
  },
  {
    world: 'w-chat', track: 'daylight', amb: 'rgba(0,229,153,0.16)',
    html: `
      <div class="chat-hdr">
        <div class="chat-ava">QA</div>
        <div><div style="font-weight:700;font-size:14px">QA Лавка • Телемост</div><div style="font-size:11px;opacity:0.55">Суббота, 28 марта 2026</div></div>
      </div>
      <div style="margin:auto 0">
        <div class="chat-stream">
          <div class="msg own" style="font-size:18px;padding:14px 18px">
            <div class="msg-who"><span>Дмитрий Борона</span><span class="msg-time">05:41 МСК</span></div>
            Здравствуйте
          </div>
        </div>
        <div style="margin-top:28px;border-top:1px solid rgba(255,255,255,0.14);padding-top:16px">
          <div class="big-title" style="font-size:22px;color:#00e599">И всё. Тишина до понедельника.</div>
          <p class="lead" style="font-size:13.5px;opacity:0.78">
            99.99% сообщений — строго в будни. Официально самый здоровый work-life balance во всём Яндексе.
          </p>
        </div>
      </div>
    `
  },
  {
    world: 'w-acid', light: true, track: 'night', amb: 'rgba(216,255,42,0.24)',
    html: `
      <div style="margin:auto 0">
        <div class="eyebrow">ИНТЕРАКТИВ • УГАДАЙКА #2</div>
        <div class="big-title" style="font-size:23px">29 мая, 04:11 утра МСК. Кто написал:</div>
        <div style="background:#0b0c0e;color:#fff;padding:14px 16px;border-radius:14px;font-size:15px;font-weight:700;margin:10px 0">
          «Токен в 3 ночи — это как игра на опережение?)»
        </div>
        <div class="nd-badge dark"><span></span>НАЖМИ, ЧТОБЫ УГАДАТЬ АВТОРА</div>
        <div class="quiz-opts interactive nd-zone" data-quiz="q2">
          <button class="quiz-btn nd-target" data-ok="0"><span>Олег Бабич</span><span>→</span></button>
          <button class="quiz-btn nd-target" data-ok="1"><span>Роман Василык</span><span>→</span></button>
          <button class="quiz-btn nd-target" data-ok="0"><span>Дмитрий Прокудин</span><span>→</span></button>
        </div>
        <div class="quiz-reveal" id="rev-q2">
          <b>Это Роман Василык!</b> Поймал Максима с поличным в 4 утра — листай дальше, там легендарное продолжение диалога!
          <div class="quiz-next-hint">Тапни, чтобы открыть диалог →</div>
        </div>
      </div>
    `
  },
  {
    world: 'w-chat', track: 'night', amb: 'rgba(125,211,252,0.2)',
    html: `
      <div class="chat-hdr">
        <div class="chat-ava" style="background:#38bdf8">04</div>
        <div><div style="font-weight:700;font-size:14px">Ночная смена • 29 мая</div><div style="font-size:11px;opacity:0.55">Самый ранний диалог года</div></div>
      </div>
      <div class="chat-stream" style="margin:auto 0">
        <div class="msg">
          <div class="msg-who"><span>Роман Василык</span><span class="msg-time">04:11</span></div>
          Токен в 3 ночи — это как игра на опережение?)
        </div>
        <div class="msg">
          <div class="msg-who" style="color:#ffcc00"><span>Максим Казанцев</span><span class="msg-time">04:13</span></div>
          )) Спи давай)<br>это у вас 3 ночи, скинул как получил)
        </div>
        <div class="msg">
          <div class="msg-who"><span>Роман Василык</span><span class="msg-time">04:16</span></div>
          А ты в офисе спишь?
        </div>
        <div class="msg highlight">
          <div class="msg-who"><span>Максим Казанцев</span><span class="msg-time">04:21</span></div>
          Дома пытаюсь)
        </div>
      </div>
    `
  },
  {
    world: 'w-paper', light: true, track: 'night', amb: 'rgba(0,229,153,0.18)',
    html: `
      <div class="eyebrow" style="color:#ff2b26">БИОРИТМЫ КОМАНДЫ • 2026</div>
      <div class="big-title">Идеальная кривая обеда и осенний рывок</div>
      <div class="chart-block">
        <div class="chart-cap"><span>ПО ЧАСАМ (МСК)</span><span style="color:#ff2b26">ПИКИ: 11:00 И 15:00</span></div>
        <div class="vbars" id="chartHours"></div>
      </div>
      <div class="chart-block">
        <div class="chart-cap"><span>ПО МЕСЯЦАМ (2026)</span><span style="color:#ff2b26">ОСЕНЬ ×2 К ЛЕТУ</span></div>
        <div class="vbars" id="chartMonths"></div>
      </div>
      <p class="lead" style="font-size:13px;opacity:0.8">
        В 13:00–14:00 вся команда синхронно уходит обедать, в августе — в отпуск (764), а в октябре (2 208) и ноябре (2 183) чат просто взрывается.
      </p>
      <button class="drill-btn dark nd-target interactive" data-sheet="morning_night"><span class="drill-dot"></span>Топ-6: Жаворонки vs Вечерние стражи →</button>
    `
  },
  {
    world: 'w-rasp-red', track: 'nov12', amb: 'rgba(255,43,38,0.38)',
    html: `
      <div style="margin:auto 0">
        <div class="eyebrow" style="color:#fff">ЭКСТРЕННЫЙ ВЫПУСК • ЧЕТВЕРГ</div>
        <div class="big-title" style="font-size:32px;color:#fff000">12 НОЯБРЯ</div>
        <div class="giant-num xl" style="color:#fff" data-count="329">329</div>
        <div class="big-title" style="font-size:20px;color:#fff000">сообщений за один день</div>
        <p class="lead" style="color:#fff;font-size:14px;margin-top:8px">
          Абсолютный рекорд года. Легли тестовые сборки, все ушли регрессить на прод, бета качалась 26 минут, а в поддержке завелся ANR.
        </p>
      </div>
    `
  },
  {
    world: 'w-chat', track: 'nov12', amb: 'rgba(255,77,90,0.26)',
    html: `
      <div class="chat-hdr">
        <div class="chat-ava" style="background:#ff2b26;color:#fff">12</div>
        <div><div style="font-weight:700;font-size:14px">Хроника 12 ноября</div><div style="font-size:11px;opacity:0.55">329 сообщений • 100% реальный чат</div></div>
      </div>
      <div class="chat-stream">
        <div class="msg"><div class="msg-who"><span>Олег Бабич</span><span class="msg-time">09:18</span></div>а кинь плиз апк тестинга беты... снова на проде сидеть получается?</div>
        <div class="msg"><div class="msg-who" style="color:#ff8a65"><span>Дмитрий Прокудин</span><span class="msg-time">09:30</span></div>а там тестовые сборки легли походу</div>
        <div class="msg own"><div class="msg-who"><span>Дмитрий Борона</span><span class="msg-time">09:42</span></div>повзаимодействуйте с чатом поддержки, у меня аппка зависает (ANR)</div>
        <div class="msg"><div class="msg-who" style="color:#ffcc00"><span>Максим Казанцев</span><span class="msg-time">10:01</span></div>чарлик наготове держи чтоб записать. Кто поймает — обязательно говорим</div>
        <div class="msg highlight"><div class="msg-who"><span>Денис Соловьёв</span><span class="msg-time">10:33</span></div>попробовал, не крашнуло (но у меня и чат не загрузился)</div>
      </div>
    `
  },
  {
    world: 'w-cobalt', track: 'batidao', amb: 'rgba(22,60,255,0.34)',
    html: `
      <div class="eyebrow" style="color:#fff000">ХИМИЯ КОМАНДЫ • ДИАЛОГИ ДО 3 МИН</div>
      <div class="big-title">Золотые дуэты чата</div>
      <p class="lead" style="font-size:13px;opacity:0.8;margin-bottom:10px">Кто чаще всех мгновенно подхватывал сообщения друг друга</p>
      <div class="swiss-list">
        <div class="swiss-row"><span class="swiss-rank" style="color:#fff000;opacity:1">01</span><div class="swiss-name">Максим ↔ Олег<span class="swiss-sub">Главный тандем года</span></div><span class="swiss-val" style="color:#fff000">868</span></div>
        <div class="swiss-row"><span class="swiss-rank">02</span><div class="swiss-name">Дима Прокудин ↔ Максим<span class="swiss-sub">Релизы и багхантинг</span></div><span class="swiss-val">582</span></div>
        <div class="swiss-row"><span class="swiss-rank">03</span><div class="swiss-name">Денис ↔ Максим<span class="swiss-sub">Заказы и регресс</span></div><span class="swiss-val">564</span></div>
        <div class="swiss-row"><span class="swiss-rank">04</span><div class="swiss-name">Дима Борона ↔ Олег<span class="swiss-sub">Дежурства и дебаг</span></div><span class="swiss-val">542</span></div>
        <div class="swiss-row"><span class="swiss-rank">05</span><div class="swiss-name">Денис ↔ Олег<span class="swiss-sub">Смены и смоуки</span></div><span class="swiss-val">433</span></div>
      </div>
      <button class="drill-btn nd-target interactive" data-sheet="helpers_thanks"><span class="drill-dot"></span>Топ-6: Решалы на «?» и «Спасибо» →</button>
    `
  },
  {
    world: 'w-cinema', track: 'batidao', amb: 'rgba(255,240,0,0.22)',
    html: `
      <div class="eyebrow" style="color:#fff000">ИНТЕРАКТИВНЫЕ ТОПЫ • ЧАТ 2026</div>
      <div class="big-title">Топ-6: рейтинги чата</div>
      <div class="nd-badge"><span></span>ПЕРЕКЛЮЧАЙ ВКЛАДКИ РЕЙТИНГА</div>
      <div class="top-tabs interactive" data-top-group="chat-top">
        <button class="top-tab nd-target active" data-tab="t-msgs">Сообщения</button>
        <button class="top-tab nd-target" data-tab="t-laugh">Смех</button>
        <button class="top-tab nd-target" data-tab="t-help">Решалы «?»</button>
        <button class="top-tab nd-target" data-tab="t-links">Ссылки</button>
      </div>
      <div class="top-panel active" id="t-msgs">
        ${renderInlineTop([['Максим', 2535, '23.7%'], ['Олег', 2236, '20.9%'], ['Дима Б.', 1872, '17.5%'], ['Дима П.', 1764, '16.5%'], ['Денис', 1678, '15.7%'], ['Роман', 582, '5.4%']], 'accent-yellow')}
      </div>
      <div class="top-panel" id="t-laugh">
        ${renderInlineTop([['Олег', 120, 'король юмора'], ['Дима Б.', 26, ''], ['Денис', 21, ''], ['Максим', 15, ''], ['Роман', 15, ''], ['Дима П.', 13, '']], 'accent-yellow')}
      </div>
      <div class="top-panel" id="t-help">
        ${renderInlineTop([['Дима П.', 266, '37 «спасибо»'], ['Максим', 247, '19 «спасибо»'], ['Олег', 238, '25 «спасибо»'], ['Денис', 205, '21 «спасибо»'], ['Дима Б.', 202, '25 «спасибо»'], ['Роман', 68, '11 «спасибо»']], 'accent-yellow')}
      </div>
      <div class="top-panel" id="t-links">
        ${renderInlineTop([['Максим', 173, '1 024 реплая'], ['Дима Б.', 151, '458 реплаев'], ['Денис', 127, '245 реплаев'], ['Дима П.', 51, '240 реплаев'], ['Олег', 27, '634 реплая'], ['Роман', 18, '109 реплаев']], 'accent-yellow')}
      </div>
    `
  },
  {
    world: 'w-paper', light: true, track: 'batidao', amb: 'rgba(255,43,38,0.18)',
    html: `
      <div class="eyebrow" style="color:#ff2b26">ИНТЕРАКТИВНЫЕ ТОПЫ • РЕЖИМ ДНЯ</div>
      <div class="big-title">Жаворонки vs Вечерние стражи</div>
      <div class="nd-badge dark"><span></span>ПЕРЕКЛЮЧИ УТРО И ВЕЧЕР</div>
      <div class="top-tabs interactive" data-top-group="day-top">
        <button class="top-tab nd-target active" data-tab="t-morn">Утро (первый в чате)</button>
        <button class="top-tab nd-target" data-tab="t-eve">Вечер (последний)</button>
      </div>
      <div class="top-panel active" id="t-morn">
        ${renderInlineTop([['Максим', 74, 'почти каждый 2-й день'], ['Дима Б.', 45, ''], ['Олег', 16, ''], ['Денис', 13, ''], ['Дима П.', 11, ''], ['Роман', 3, '']], 'accent-red')}
      </div>
      <div class="top-panel" id="t-eve">
        ${renderInlineTop([['Олег', 36, '#1 страж вечера'], ['Дима Б.', 35, 'в шаге от #1'], ['Дима П.', 31, ''], ['Денис', 27, ''], ['Максим', 24, ''], ['Роман', 9, '']], 'accent-red')}
      </div>
      <p class="lead" style="font-size:12.5px;opacity:0.75;margin-top:auto">
        Максим открывает смену, Олег и Дима Б. закрывают свет в чате.
      </p>
    `
  },
  {
    world: 'w-acid', light: true, track: 'batidao', amb: 'rgba(216,255,42,0.28)',
    html: `
      <div class="eyebrow">СЛОВАРЬ ГОДА • ИНТЕРАКТИВНЫЙ ТОП-6</div>
      <div class="big-title">О чём мы говорили в 2026</div>
      <div class="nd-badge dark"><span></span>ТАПНИ НА ЛЮБОЕ СЛОВО — УВИДИШЬ ТОП-6</div>
      <div class="word-wall interactive">
        <button class="ww-tag btn nd-target solid" data-word="заказ">заказ <small>419</small></button>
        <button class="ww-tag btn nd-target" data-word="прод">прод <small>197</small></button>
        <button class="ww-tag btn nd-target" data-word="курьер / кура">курьер / кура <small>180</small></button>
        <button class="ww-tag btn nd-target" data-word="лавка / склад">лавка / склад <small>163</small></button>
        <button class="ww-tag btn nd-target solid" data-word="дьют">дьют <small>139</small></button>
        <button class="ww-tag btn nd-target" data-word="слот / смена">слот / смена <small>136</small></button>
        <button class="ww-tag btn nd-target" data-word="500 / упал">500 / упал <small>126</small></button>
        <button class="ww-tag btn nd-target" data-word="тестинг">тестинг <small>106</small></button>
        <button class="ww-tag btn nd-target solid" data-word="ИИ / MCP / агент">ИИ / MCP / агент <small>96</small></button>
        <button class="ww-tag btn nd-target" data-word="аллюр / автотест">аллюр / автотест <small>70</small></button>
      </div>
      <p class="lead" style="font-size:13px;margin-top:auto">
        Главный тренд осени — <b>ИИ, MCP и агенты (96 упоминаний)</b>. Тапни на любое слово выше, чтобы увидеть кто говорил его чаще всех!
      </p>
    `
  },
  {
    world: 'w-paper', light: true, track: 'batidao', amb: 'rgba(255,43,38,0.16)',
    html: `
      <div class="eyebrow" style="color:#ff2b26">ЗАЛ СЛАВЫ • ЧЕМПИОНЫ РЕАКЦИЙ</div>
      <div class="big-title">Самые залайканные фразы года</div>
      <div class="swiss-list" style="margin-top:8px">
        <div class="swiss-row"><span class="swiss-rank" style="color:#ff2b26;opacity:1">♥5</span><div class="swiss-name">«а такую причину можно написать в задачу почему я не могу ее делать?)))»<span class="swiss-sub">Олег Бабич • 09.11</span></div></div>
        <div class="swiss-row"><span class="swiss-rank" style="color:#ff2b26;opacity:1">♥4</span><div class="swiss-name">«смотрю, круто инструкция есть. а это оказывается моя»<span class="swiss-sub">Дмитрий Борона • 14.10</span></div></div>
        <div class="swiss-row"><span class="swiss-rank" style="color:#ff2b26;opacity:1">♥4</span><div class="swiss-name">«на тикет посмотрел вроде ок — протестировано»<span class="swiss-sub">Дмитрий Прокудин • 23.10</span></div></div>
        <div class="swiss-row"><span class="swiss-rank" style="color:#ff2b26;opacity:1">♥4</span><div class="swiss-name">«купить пива или выключить будильник на завтра? предпочитаю и то и другое»<span class="swiss-sub">Роман Василык • 12.11</span></div></div>
        <div class="swiss-row"><span class="swiss-rank" style="color:#ff2b26;opacity:1">♥3</span><div class="swiss-name">«бюджетной иишкой подрабатываю»<span class="swiss-sub">Денис Соловьёв • 28.09</span></div></div>
      </div>
    `
  },
  {
    world: 'w-cinema', track: 'batidao', amb: 'rgba(255,240,0,0.22)',
    html: `
      <div class="eyebrow" style="color:#fff000">АКТ III • ИМЕННЫЕ МИНИ-ФИЛЬМЫ</div>
      <div class="big-title">Теперь про каждого из шести</div>
      <div class="nd-badge"><span></span>ТАПНИ НА ГЕРОЯ ИЛИ ЛИСТАЙ ДАЛЬШЕ</div>
      <div class="art-grid interactive nd-zone">
        ${Object.values(HERO_CARDS).map(h => `
          <button class="art-tile nd-target" style="background-image:url('${h.art}')" data-jump-arc="${h.id}">
            <div class="at-name">${h.name.split(' ')[0]}</div>
            <div class="at-role">${h.role}</div>
          </button>`).join('')}
      </div>
    `
  },

  /* ===================== АКТ III: 6 ГЕРОЕВ × 3 СЛАЙДА (23–40) ===================== */

  /* --- 1. МАКСИМ КАЗАНЦЕВ (23–25) --- */
  {
    world: 'w-acid', light: true, track: 'domino', amb: 'rgba(255,204,0,0.32)',
    html: `
      <div style="margin:auto 0">
        <div class="eyebrow">ГЕРОЙ 01 / 06 • МАКСИМ КАЗАНЦЕВ</div>
        <div class="big-title" style="font-size:24px">С него начинается рабочий день команды</div>
        <div class="giant-num xl" data-count="476">476</div>
        <div class="big-title" style="font-size:21px">закрытых задач за 2026 год</div>
        <p class="lead" style="margin-top:10px">
          Плюс <b>615 созданных тикетов</b>, <b>2 535 сообщений</b> (#1 в чате) и <b>74 утра</b>, когда именно Максим первым будил команду.
        </p>
      </div>
    `
  },
  {
    world: 'w-paper', light: true, track: 'domino', amb: 'rgba(255,204,0,0.22)',
    html: `
      <div class="eyebrow" style="color:#ff2b26">ПОЧЕРК ГОДА • МАКСИМ КАЗАНЦЕВ</div>
      <div class="big-title">Мотор релизов, автохилла и AI-агентов</div>
      <div class="swiss-list" style="margin-top:12px">
        <div class="swiss-row"><span class="swiss-rank">#1</span><div class="swiss-name">Лично закрыл 71 дьют и 21 крит</div><span class="swiss-val">71</span></div>
        <div class="swiss-row"><span class="swiss-rank">#1</span><div class="swiss-name">Эскалации смежным командам</div><span class="swiss-val">38</span></div>
        <div class="swiss-row"><span class="swiss-rank">#1</span><div class="swiss-name">Самый длинный монолог года<span class="swiss-sub">18 мая за 6 минут без остановки</span></div><span class="swiss-val">10 смс</span></div>
        <div class="swiss-row"><span class="swiss-rank">#1</span><div class="swiss-name">Тикетов на радаре и реплаев в чате</div><span class="swiss-val">1 612</span></div>
      </div>
      <p class="lead" style="margin-top:auto;font-size:13.5px;border-left:3px solid #0b0c0e;padding-left:12px">
        «Я буквально не могу курсором двигать)) мешаю агенту» — главный вайб Максима в декабре 2026.
      </p>
    `
  },
  { world: 'w-art', art: 'assets/hero_maks.jpg', track: 'domino', amb: 'rgba(255,204,0,0.34)', html: renderHeroCard(HERO_CARDS.maks) },

  /* --- 2. ОЛЕГ БАБИЧ (26–28) --- */
  {
    world: 'w-cobalt', track: 'rush', amb: 'rgba(56,189,248,0.34)',
    html: `
      <div style="margin:auto 0">
        <div class="eyebrow" style="color:#fff000">ГЕРОЙ 02 / 06 • ОЛЕГ БАБИЧ</div>
        <div class="big-title" style="font-size:24px">Молниеносная реакция команды</div>
        <div class="giant-num xl" style="color:#fff000">18<span style="font-size:44px">сек</span></div>
        <div class="big-title" style="font-size:20px">медианное время ответа в чате</div>
        <p class="lead" style="margin-top:10px">
          <b>1 157 ответов быстрее минуты</b> — абсолютный рекорд команды! Пока остальные только открывают тред, Олег уже проверил конфиги на тесте и проде.
        </p>
      </div>
    `
  },
  {
    world: 'w-paper', light: true, track: 'rush', amb: 'rgba(56,189,248,0.22)',
    html: `
      <div class="eyebrow" style="color:#163cff">ПОЧЕРК ГОДА • ОЛЕГ БАБИЧ</div>
      <div class="big-title">Вечерний страж, король «пупупу» и 11 смоуков</div>
      <div class="swiss-list" style="margin-top:12px">
        <div class="swiss-row"><span class="swiss-rank">#1</span><div class="swiss-name">Фирменное «пупупу» и «ваще»<span class="swiss-sub">90% всех «пупупу» и 100% «ваще» в чате</span></div><span class="swiss-val">90%</span></div>
        <div class="swiss-row"><span class="swiss-rank">#1</span><div class="swiss-name">Вечерний страж чата<span class="swiss-sub">Последним закрывал смену в чате</span></div><span class="swiss-val">36×</span></div>
        <div class="swiss-row"><span class="swiss-rank">#1</span><div class="swiss-name">Главный генератор смеха<span class="swiss-sub">114 «хаха/ору» и топ-1 лайков года (♥5)</span></div><span class="swiss-val">114</span></div>
        <div class="swiss-row"><span class="swiss-rank">#2</span><div class="swiss-name">146 закрытых задач + 6 нед. дежурств</div><span class="swiss-val">146</span></div>
      </div>
      <p class="lead" style="margin-top:auto;font-size:13.5px;border-left:3px solid #163cff;padding-left:12px">
        «Конфиги я еще до багрепорта нашел все и проверил (тестинг/прод)» — чистый инженерный флекс.
      </p>
    `
  },
  { world: 'w-art', art: 'assets/hero_oleg.jpg', track: 'rush', amb: 'rgba(56,189,248,0.34)', html: renderHeroCard(HERO_CARDS.oleg) },

  /* --- 3. ДМИТРИЙ БОРОНА (29–31) — SIGNATURE "РАСПАКОВКА" RED+YELLOW TRIBUTE FOR БУНКЕР БУТС! --- */
  {
    world: 'w-rasp-red', track: 'bunker', amb: 'rgba(255,43,38,0.42)',
    html: `
      <div style="margin:auto 0;text-align:center">
        <div class="eyebrow" style="color:#fff">ГЕРОЙ 03 / 06 • ДМИТРИЙ БОРОНА</div>
        <div style="font-size:13px;font-weight:700;color:#fff000;margin-bottom:4px">ftshsm • пасхалка: трек года (67 прослушиваний)</div>
        <div class="big-title" style="font-size:32px;color:#fff000;margin-bottom:4px">Бункер бутс</div>
        <div class="giant-num xl" style="color:#fff;margin:8px 0">7<span style="font-size:38px">нед</span></div>
        <div class="big-title" style="font-size:20px;color:#fff000">Главный дежурный 2026 года</div>
        <p class="lead" style="margin:8px auto 0;color:#fff;font-size:13.5px">
          <b>#1 по неделям дежурств</b>, <b>145 дней в строю (#1)</b>, <b>40 лично закрытых дьютов (#2)</b> и <b>17 эскалаций</b> смежникам.
        </p>
      </div>
    `
  },
  {
    world: 'w-mint', light: true, track: 'bunker', amb: 'rgba(0,229,153,0.3)',
    html: `
      <div class="eyebrow">ПОЧЕРК ГОДА • ДМИТРИЙ БОРОНА</div>
      <div class="big-title">Мастер Charles / ADB и автор гайдов</div>
      <div class="swiss-list" style="margin-top:12px">
        <div class="swiss-row"><span class="swiss-rank">#1</span><div class="swiss-name">Дебаг-разборы Charles, ADB и логов</div><span class="swiss-val">77</span></div>
        <div class="swiss-row"><span class="swiss-rank">#1</span><div class="swiss-name">Сжатых видео-пруфов экрана<span class="swiss-sub">100% всех «пжста» и 54 «спасибо» команде</span></div><span class="swiss-val">35</span></div>
        <div class="swiss-row"><span class="swiss-rank">#2</span><div class="swiss-name">110 созданных тикетов + пойманный блокер</div><span class="swiss-val">110</span></div>
        <div class="swiss-row"><span class="swiss-rank">♥4</span><div class="swiss-name">Самая залайканная реплика года</div><span class="swiss-val">ТОП</span></div>
      </div>
      <p class="lead" style="margin-top:auto;font-size:13.5px;border-left:3px solid #051912;padding-left:12px">
        «Смотрю, круто инструкция есть. А это оказывается моя» — когда документируешь настолько хорошо, что сам восхищаешься.
      </p>
    `
  },
  { world: 'w-art', art: 'assets/hero_dimab.jpg', track: 'bunker', amb: 'rgba(0,229,153,0.34)', html: renderHeroCard(HERO_CARDS.dimab) },

  /* --- 4. ДМИТРИЙ ПРОКУДИН (32–34) --- */
  {
    world: 'w-rasp-red', track: 'actor', amb: 'rgba(255,90,54,0.36)',
    html: `
      <div style="margin:auto 0">
        <div class="eyebrow" style="color:#fff">ГЕРОЙ 04 / 06 • ДМИТРИЙ ПРОКУДИН</div>
        <div class="big-title" style="font-size:24px;color:#fff000">Главный охотник на баги 2026</div>
        <div class="giant-num xl" style="color:#fff" data-count="60">60</div>
        <div class="big-title" style="font-size:21px;color:#fff000">дьютов поймано за год (#1!)</div>
        <p class="lead" style="color:#fff;margin-top:10px">
          Плюс <b>266 быстрых ответов на вопросы коллег (#1)</b> и <b>109 закрытых задач</b> с <b>10 смоуками прода</b>.
        </p>
      </div>
    `
  },
  {
    world: 'w-paper', light: true, track: 'actor', amb: 'rgba(255,90,54,0.22)',
    html: `
      <div class="eyebrow" style="color:#ff4a2a">ПОЧЕРК ГОДА • ДМИТРИЙ ПРОКУДИН</div>
      <div class="big-title">Скорая QA-помощь без единого лишнего слова</div>
      <div class="swiss-list" style="margin-top:12px">
        <div class="swiss-row"><span class="swiss-rank">#1</span><div class="swiss-name">«Спасибо / выручил» от коллег</div><span class="swiss-val" style="color:#ff4a2a">37×</span></div>
        <div class="swiss-row"><span class="swiss-rank">#1</span><div class="swiss-name">Самый лаконичный стиль в команде<span class="swiss-sub">В среднем 26.7 символа — ноль воды</span></div><span class="swiss-val">26.7</span></div>
        <div class="swiss-row"><span class="swiss-rank">#3</span><div class="swiss-name">99 созданных тикетов + 9 эскалаций</div><span class="swiss-val">99</span></div>
        <div class="swiss-row"><span class="swiss-rank">★</span><div class="swiss-name">Фирменные «походу» и «прикол»</div><span class="swiss-val">52%</span></div>
      </div>
      <p class="lead" style="margin-top:auto;font-size:13.5px;border-left:3px solid #ff4a2a;padding-left:12px">
        «на тикет посмотрел вроде ок — протестировано» и бессмертное «я отменил заказ и он собрался 👍».
      </p>
    `
  },
  { world: 'w-art', art: 'assets/hero_dimap.jpg', track: 'actor', amb: 'rgba(255,90,54,0.34)', html: renderHeroCard(HERO_CARDS.dimap) },

  /* --- 5. ДЕНИС СОЛОВЬЁВ (35–37) --- */
  {
    world: 'w-paper', light: true, track: 'propionate', amb: 'rgba(251,146,60,0.28)',
    html: `
      <div style="margin:auto 0">
        <div class="eyebrow" style="color:#d95d00">ГЕРОЙ 05 / 06 • ДЕНИС СОЛОВЬЁВ</div>
        <div class="big-title" style="font-size:24px">Хранитель всего пути заказа</div>
        <div class="giant-num xl" style="color:#d95d00" data-count="316">316</div>
        <div class="big-title" style="font-size:21px">тредов по WMS, складам и заказам</div>
        <p class="lead" style="margin-top:10px">
          <b>Абсолютный #1 сразу в двух главных доменах Лавки</b> (159 по дарксторам и 157 по заказам/слотам) + <b>461 тикет на радаре (#2!)</b>.
        </p>
      </div>
    `
  },
  {
    world: 'w-cinema', track: 'propionate', amb: 'rgba(251,146,60,0.26)',
    html: `
      <div class="eyebrow" style="color:#fb923c">ПОЧЕРК ГОДА • ДЕНИС СОЛОВЬЁВ</div>
      <div class="big-title">Железобетонное спокойствие в любой шторм</div>
      <div class="swiss-list" style="margin-top:12px">
        <div class="swiss-row"><span class="swiss-rank" style="color:#fb923c;opacity:1">#2</span><div class="swiss-name">56 дьютов поймано + 6 нед. дежурств</div><span class="swiss-val" style="color:#fb923c">56</span></div>
        <div class="swiss-row"><span class="swiss-rank">#3</span><div class="swiss-name">116 закрытых задач (132 в QA)</div><span class="swiss-val">116</span></div>
        <div class="swiss-row"><span class="swiss-rank">#2</span><div class="swiss-name">Стабильность: 144 активных дня</div><span class="swiss-val">144</span></div>
        <div class="swiss-row"><span class="swiss-rank">CRT</span><div class="swiss-name">Поймал крит автопринятия заказа</div><span class="swiss-val">1</span></div>
      </div>
      <p class="lead" style="margin-top:auto;font-size:13.5px;border-left:3px solid #fb923c;padding-left:12px">
        «бюджетной иишкой подрабатываю» и «я себе всех курьеров заказами заблочил)» — легендарная самоирония.
      </p>
    `
  },
  { world: 'w-art', art: 'assets/hero_denis.jpg', track: 'propionate', amb: 'rgba(251,146,60,0.34)', html: renderHeroCard(HERO_CARDS.denis) },

  /* --- 6. РОМАН ВАСИЛЫК (38–40) --- */
  {
    world: 'w-acid', light: true, track: 'invisible', amb: 'rgba(216,255,42,0.34)',
    html: `
      <div style="margin:auto 0">
        <div class="eyebrow">ГЕРОЙ 06 / 06 • РОМАН ВАСИЛЫК</div>
        <div class="big-title" style="font-size:24px">Минимум шума. Максимум попаданий.</div>
        <div class="giant-num xl">18<span style="font-size:40px">/100</span></div>
        <div class="big-title" style="font-size:20px">задач на каждую сотню сообщений</div>
        <p class="lead" style="margin-top:10px">
          <b>Абсолютный рекорд КПД команды</b> — почти в <b>3 раза выше среднего</b>! 105 QA-задач, 21 дьют и пойманный блокер логина.
        </p>
      </div>
    `
  },
  {
    world: 'w-cinema', track: 'invisible', amb: 'rgba(216,255,42,0.22)',
    html: `
      <div class="eyebrow" style="color:#d8ff2a">ПОЧЕРК ГОДА • РОМАН ВАСИЛЫК</div>
      <div class="big-title">Редкие реплики, которые разбирают на цитаты</div>
      <div class="swiss-list" style="margin-top:12px">
        <div class="swiss-row"><span class="swiss-rank" style="color:#d8ff2a;opacity:1">♥4</span><div class="swiss-name">«купить пива или выключить будильник на завтра? предпочитаю и то и другое»</div></div>
        <div class="swiss-row"><span class="swiss-rank" style="color:#d8ff2a;opacity:1">♥4</span><div class="swiss-name">Официальный вердикт Максима в чате:<span class="swiss-sub">«Рома самый крутой)» • 01.10</span></div></div>
        <div class="swiss-row"><span class="swiss-rank">8.9</span><div class="swiss-name">Лучший сигнал / шум в команде<span class="swiss-sub">8.9 слов на сообщение — всегда по делу</span></div></div>
        <div class="swiss-row"><span class="swiss-rank">BLK</span><div class="swiss-name">Поймал блокер зависания логина</div></div>
      </div>
      <p class="lead" style="margin-top:auto;font-size:13.5px;border-left:3px solid #d8ff2a;padding-left:12px">
        «Симулятор скачивания сборок (в моем случае еще и прода)» — когда играешь под Duran Duran — INVISIBLE.
      </p>
    `
  },
  { world: 'w-art', art: 'assets/hero_roma.jpg', track: 'invisible', amb: 'rgba(216,255,42,0.3)', html: renderHeroCard(HERO_CARDS.roma) },

  /* ===================== АКТ IV: ГРАНД-ФИНАЛ (41–42) ===================== */
  {
    world: 'w-paper', light: true, track: 'letithappen', amb: 'rgba(0,229,153,0.24)',
    html: `
      <div class="eyebrow" style="color:#ff2b26">КОМАНДА 2026 • ВСЁ В СБОРЕ</div>
      <div class="big-title">6 человек, которые держали прод</div>
      <div class="nd-badge dark"><span></span>ТАПНИ НА ЛЮБУЮ КАРТОЧКУ ДЛЯ PNG</div>
      <div class="art-grid interactive nd-zone" style="margin-top:6px">
        ${Object.values(HERO_CARDS).map(h => `
          <button class="art-tile nd-target" style="background-image:url('${h.art}');height:120px" data-jump-hero="${h.id}">
            <div class="at-name">${h.name.split(' ')[0]}</div>
            <div class="at-role">${h.role}</div>
          </button>`).join('')}
      </div>
    `
  },
  {
    world: 'w-rasp-red', track: 'letithappen', amb: 'rgba(255,43,38,0.38)',
    html: `
      <div style="margin:auto 0;text-align:center">
        <div class="eyebrow" style="color:#fff">2026 → 2027 • РАСПАКОВКА ЗАВЕРШЕНА</div>
        <div class="big-title" style="font-size:32px;color:#fff000">Легендарный год,<br>команда!</div>
        <p class="lead" style="margin:10px auto 22px;color:#fff;font-size:14px">
          Пусть в 2027-м тестинг не падает, сборки качаются за 3 секунды, 500-ки обходят стороной, а агенты делают всю рутину за нас.
        </p>
        <div style="display:flex;flex-direction:column;gap:10px">
          <button class="pill-cta interactive" id="btnShareAll">Скопировать тизер со ссылкой для чата</button>
          <button class="pill-cta ghost interactive" id="btnToHeroes">К коллекционным карточкам</button>
          <button class="pill-cta ghost interactive" id="btnRestart">Смотреть с 1-го слайда</button>
        </div>
      </div>
    `
  }
];

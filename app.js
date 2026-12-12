/* =========================================================
   1. ARXA FON: WRAPPED ÜSLUBUNDA HƏRƏKƏTLİ QRAFİKA VƏ SİMVOLLAR
   ========================================================= */
(function startWrappedCanvas() {
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let w = 0;
  let h = 0;
  let tick = 0;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // Künc pilləli yaşıl sütunlar
  function drawCornerColumns(t) {
    const cols = 7;
    const colW = Math.max(12, Math.min(24, w * 0.022));
    const wave = Math.sin(t * 0.02) * 14;

    for (let i = 0; i < cols; i++) {
      const topH = Math.max(40, h * 0.36 - i * (h * 0.04) + wave);
      const gTop = ctx.createLinearGradient(0, 0, 0, topH);
      gTop.addColorStop(0, i % 2 === 0 ? '#39ff14' : '#00e676');
      gTop.addColorStop(1, 'rgba(57, 255, 20, 0.05)');

      ctx.fillStyle = gTop;
      ctx.fillRect(i * colW, 0, colW - 2, topH);
      ctx.fillRect(w - (i + 1) * colW, 0, colW - 2, topH);

      const botH = Math.max(35, h * 0.28 - i * (h * 0.035) - wave);
      const gBot = ctx.createLinearGradient(0, h, 0, h - botH);
      gBot.addColorStop(0, i % 2 === 0 ? '#69f0ae' : '#00c853');
      gBot.addColorStop(1, 'rgba(0, 230, 118, 0.05)');

      ctx.fillStyle = gBot;
      ctx.fillRect(i * colW, h - botH, colW - 2, botH);
      ctx.fillRect(w - (i + 1) * colW, h - botH, colW - 2, botH);
    }
  }

  // Diaqonal qırmızı / çəhrayı / bənövşəyi zolaq və pillələr
  function drawDiagonalBanner(t) {
    ctx.save();
    const shift = Math.sin(t * 0.015) * 32;
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#ff1e42');
    grad.addColorStop(0.55, '#ff2e93');
    grad.addColorStop(1, '#7b2cbf');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(w * 0.62 + shift, 0);
    ctx.lineTo(w * 0.92 + shift, 0);
    ctx.lineTo(w * 0.38 - shift, h);
    ctx.lineTo(w * 0.08 - shift, h);
    ctx.closePath();
    ctx.fill();

    // Pilləvari kənar blokları
    const count = 14;
    const stepH = h / count;
    for (let i = 0; i < count; i++) {
      const p = i / count;
      const x = w * (0.86 - p * 0.52) + Math.sin(t * 0.025 + i) * 10 - shift * 0.5;
      const y = i * stepH;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 255, 255, 0.14)' : 'rgba(255, 20, 120, 0.45)';
      ctx.fillRect(x, y, 54, stepH - 2);
    }
    ctx.restore();
  }

  // Pilləvari metalik / rəngli bloklar
  function drawStepBlocks(t) {
    ctx.save();
    const ox = w * 0.46 + Math.cos(t * 0.018) * 18;
    const oy = h * 0.54 + Math.sin(t * 0.014) * 10;

    for (let i = 0; i < 7; i++) {
      const x = ox + i * 19;
      const y = oy - i * 12;
      const g = ctx.createLinearGradient(x, y, x + 28, y + 18);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.5, i % 2 === 0 ? '#00f5d4' : '#ffbe0b');
      g.addColorStop(1, '#3a86ff');

      ctx.fillStyle = g;
      ctx.fillRect(x, y, 28, 16);
      ctx.strokeStyle = 'rgba(0,0,0,0.45)';
      ctx.strokeRect(x, y, 28, 16);
    }
    ctx.restore();
  }

  // Dalğalı rəngli lent
  function drawWaveRibbon(t) {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const grad = ctx.createLinearGradient(0, h * 0.6, w, h * 0.95);
    grad.addColorStop(0, '#ff2e63');
    grad.addColorStop(0.45, '#ffbe0b');
    grad.addColorStop(0.8, '#00f5d4');
    grad.addColorStop(1, '#3a86ff');

    ctx.strokeStyle = grad;
    ctx.lineWidth = 14;
    ctx.beginPath();
    for (let x = -20; x <= w + 20; x += 16) {
      const y =
        h * 0.78 +
        Math.sin(x * 0.012 + t * 0.03) * 42 +
        Math.cos(x * 0.006 - t * 0.02) * 20;
      if (x === -20) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();
  }

  // Ağ kəskin şüalı ulduz və uçan simvollar
  function drawStarAndSymbols(t) {
    ctx.save();
    const cx = w * 0.56 + Math.sin(t * 0.02) * 20;
    const cy = h * 0.22 + Math.cos(t * 0.02) * 14;
    const spikes = 10;
    const rOuter = 44;
    const rInner = 13;

    ctx.translate(cx, cy);
    ctx.rotate(t * 0.015);
    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const rad = i % 2 === 0 ? rOuter : rInner;
      const ang = (i * Math.PI) / spikes;
      const px = Math.cos(ang) * rad;
      const py = Math.sin(ang) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = '#050507';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();
    ctx.restore();

    // Kənar simvollar və xətlər
    const glyphs = ['★', '✦', '▶', '■', '◆', '2026', 'TOP5'];
    ctx.font = '700 13px "IBM Plex Mono", monospace';
    for (let i = 0; i < glyphs.length; i++) {
      const gx = ((i * 197 + t * (1.2 + (i % 3) * 0.5)) % (w + 120)) - 60;
      const gy = ((i * 131 + Math.sin(t * 0.02 + i) * 35) % (h - 40)) + 20;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.45)' : 'rgba(0,245,212,0.5)';
      ctx.fillText(glyphs[i], gx, gy);
    }
  }

  function renderLoop() {
    tick += 1;
    ctx.fillStyle = '#050507';
    ctx.fillRect(0, 0, w, h);

    drawCornerColumns(tick);
    drawDiagonalBanner(tick);
    drawStepBlocks(tick);
    drawWaveRibbon(tick);
    drawStarAndSymbols(tick);

    requestAnimationFrame(renderLoop);
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  renderLoop();
})();

/* =========================================================
   2. ŞƏKİL TAPMA VƏ HƏR FİLM/SERİAL ÜÇÜN AFİŞA GENERATORU
   ========================================================= */
function buildPosterDataUrl(title, kind) {
  const themes = [
    { bg1: '#141326', bg2: '#ff2e63', fg: '#00f5d4' },
    { bg1: '#0c1b2a', bg2: '#00b4d8', fg: '#ffd166' },
    { bg1: '#1f1118', bg2: '#f72585', fg: '#72efdd' },
    { bg1: '#111d13', bg2: '#39ff14', fg: '#ffffff' },
    { bg1: '#1b132b', bg2: '#9d4edd', fg: '#ffbe0b' }
  ];

  let hVal = 0;
  const safeStr = String(title || 'MEDIA');
  for (let i = 0; i < safeStr.length; i++) {
    hVal = (hVal * 37 + safeStr.charCodeAt(i)) >>> 0;
  }
  const th = themes[hVal % themes.length];
  const cleanTitle = safeStr.replace(/[<>&"]/g, '').slice(0, 16);
  const cleanKind = String(kind || 'TITLE').replace(/[<>&"]/g, '').slice(0, 10);

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="180" height="260" viewBox="0 0 180 260">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${th.bg1}"/>
          <stop offset="100%" stop-color="${th.bg2}"/>
        </linearGradient>
      </defs>
      <rect width="180" height="260" fill="url(#g)"/>
      <rect x="10" y="10" width="160" height="240" fill="none" stroke="${th.fg}" stroke-width="2" stroke-opacity="0.7"/>
      <rect x="18" y="18" width="66" height="20" fill="#050507" fill-opacity="0.75"/>
      <text x="24" y="32" fill="${th.fg}" font-family="monospace" font-size="10" font-weight="bold">${cleanKind}</text>
      <text x="18" y="135" fill="#ffffff" font-family="sans-serif" font-size="18" font-weight="800">${cleanTitle}</text>
      <line x1="18" y1="216" x2="162" y2="216" stroke="#ffffff" stroke-opacity="0.45"/>
      <text x="18" y="234" fill="#ffffff" fill-opacity="0.8" font-family="monospace" font-size="10">REEL // FRAME</text>
    </svg>
  `.trim();

  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

async function resolveArtwork(title, kind) {
  const fallback = buildPosterDataUrl(title, kind);
  const q = encodeURIComponent(String(title || '').trim());
  if (!q) return fallback;

  // TVMaze axtarışı
  try {
    const res = await fetch(`https://api.tvmaze.com/singlesearch/shows?q=${q}`);
    if (res.ok) {
      const json = await res.json();
      const url = json?.image?.medium || json?.image?.original;
      if (url) return url.replace(/^http:\/\//i, 'https://');
    }
  } catch (_) {}

  // iTunes axtarışı
  try {
    const res = await fetch(`https://itunes.apple.com/search?term=${q}&media=movie&limit=1`);
    if (res.ok) {
      const json = await res.json();
      const art = json?.results?.[0]?.artworkUrl100;
      if (art) return art.replace('100x100bb', '300x450bb');
    }
  } catch (_) {}

  return fallback;
}

/* =========================================================
   3. SUAL AXINI, TİPLƏMƏ VƏ TÖVSİYƏ MƏNTİQİ
   ========================================================= */
const steps = [
  {
    code: 'STEP 01 / 05',
    tag: 'SERIAL',
    heading: '1. Ən çox baxdığın Serial',
    hint: 'Ən çox izlədiyin serialın adını və baxdığın seriya (bölüm) sayını yaz.',
    countLabel: 'Neçə seriya (bölüm) baxmısan?',
    defaultKind: 'Serial'
  },
  {
    code: 'STEP 02 / 05',
    tag: 'FİLM',
    heading: '2. Ən çox baxdığın Film',
    hint: 'Ən çox baxdığın filmin adını və təxmini neçə dəfə izlədiyini yaz.',
    countLabel: 'Təxmini neçə dəfə baxmısan?',
    defaultKind: 'Film'
  },
  {
    code: 'STEP 03 / 05',
    tag: '3-CÜ YER',
    heading: '3. Siyahıda 3-cü əsər',
    hint: 'Çox baxdığın digər film və ya serialı yaz.',
    countLabel: 'Bölüm və ya baxış sayı',
    defaultKind: 'Film / Serial'
  },
  {
    code: 'STEP 04 / 05',
    tag: '4-CÜ YER',
    heading: '4. Siyahıda 4-cü əsər',
    hint: 'Sıralamanı davam etdirmək üçün növbəti film və ya serialı yaz.',
    countLabel: 'Bölüm və ya baxış sayı',
    defaultKind: 'Film / Serial'
  },
  {
    code: 'STEP 05 / 05',
    tag: '5-Cİ YER',
    heading: '5. Siyahıda 5-ci əsər',
    hint: 'Top 5 siyahını tamamlamaq üçün son əsəri yaz.',
    countLabel: 'Bölüm və ya baxış sayı',
    defaultKind: 'Film / Serial'
  }
];

const topicCatalog = {
  'Cinayət və Araşdırma': [
    { title: 'True Detective', kind: 'Serial', reason: 'Qaranlıq istintaq xətti və dərin atmosferi ilə seçilir.' },
    { title: 'Mindhunter', kind: 'Serial', reason: 'Psixoloji profil çıxarma və araşdırma gərginliyi güclüdür.' },
    { title: 'Se7en', kind: 'Film', reason: 'Ağır temp, sirr və sonadək saxlanılan gərginlik verir.' },
    { title: 'Prisoners', kind: 'Film', reason: 'İtkin düşmə hadisəsi ətrafında kəskin dram və araşdırma qurur.' }
  ],
  'Elmi-Fantastika': [
    { title: 'Dark', kind: 'Serial', reason: 'Zaman döngüləri və mürəkkəb bağlılıqları ilə diqqət saxlayır.' },
    { title: 'Severance', kind: 'Serial', reason: 'Xatirə bölünməsi ideyası və fərqli vizual dili var.' },
    { title: 'Blade Runner 2049', kind: 'Film', reason: 'Vizual miqyas və gələcək dünyası ilə güclü təsir yaradır.' },
    { title: 'Arrival', kind: 'Film', reason: 'Fərqli yanaşma və sakit, dərin elmi-fantastik dram təqdim edir.' }
  ],
  'Triller və Gərginlik': [
    { title: 'Mr. Robot', kind: 'Serial', reason: 'Paranoya, yüksək gərginlik və kəskin dönüşlər təqdim edir.' },
    { title: 'Sherlock', kind: 'Serial', reason: 'Sürətli temp, tapmacalar və kəskin müşahidə xətti var.' },
    { title: 'Shutter Island', kind: 'Film', reason: 'Psixoloji gərginlik və gözlənilməz yekunu ilə yadda qalır.' },
    { title: 'Gone Girl', kind: 'Film', reason: 'Münasibətlər və manipulyasiya üzərində qurulmuş gərgin trillerdir.' }
  ],
  'Aksiyon və Macəra': [
    { title: 'The Boys', kind: 'Serial', reason: 'Sərt ton, yüksək temp və gözlənilməz hadisələrlə doludur.' },
    { title: 'Peaky Blinders', kind: 'Serial', reason: 'Küçə hakimiyyəti, ailə toqquşmaları və kəskin üslubu var.' },
    { title: 'Mad Max: Fury Road', kind: 'Film', reason: 'Fasiləsiz hərəkət və kəskin vizual dinamika verir.' },
    { title: 'The Dark Knight', kind: 'Film', reason: 'Gərgin qarşıdurma və yüksək templi süjet xətti təqdim edir.' }
  ],
  'Tarixi və Bioqrafik': [
    { title: 'Chernobyl', kind: 'Serial', reason: 'Real hadisənin detallı və gərgin rekonstruksiyasını verir.' },
    { title: 'Narcos', kind: 'Serial', reason: 'Real tarixi xətləri sürətli və sərt dildə nəql edir.' },
    { title: 'Oppenheimer', kind: 'Film', reason: 'Tarixi qərarların arxasındakı gərginliyi və məsuliyyəti göstərir.' },
    { title: 'Catch Me If You Can', kind: 'Film', reason: 'Real hadisələrə əsaslanan sürətli və maraqlı hekayədir.' }
  ],
  'Komediya': [
    { title: 'The Bear', kind: 'Serial', reason: 'Mətbəx daxilində yüksək temp və kəskin emosional anlar var.' },
    { title: 'Barry', kind: 'Serial', reason: 'Qara yumor ilə gərginliyi eyni xətdə birləşdirir.' },
    { title: 'The Nice Guys', kind: 'Film', reason: 'Dinamik dialoqlar və səliqəli yumor axını təqdim edir.' },
    { title: 'Knives Out', kind: 'Film', reason: 'Ağıllı süjet və yüngül, axıcı temp ilə irəliləyir.' }
  ]
};

let currentStep = 0;
let pickedKind = null;
let pickedPoster = null;
let debounceTimer = null;

const state = {
  name: '',
  items: [],
  habit: '',
  vibe: '',
  topic: ''
};

function activateScreen(id) {
  document.querySelectorAll('.card').forEach(c => c.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function renderStep() {
  const st = steps[currentStep];
  pickedKind = null;
  pickedPoster = null;

  document.getElementById('step-code').textContent = st.code;
  document.getElementById('step-type-tag').textContent = st.tag;
  document.getElementById('media-heading').textContent = st.heading;
  document.getElementById('media-hint').textContent = st.hint;
  document.getElementById('count-question-label').textContent = st.countLabel;
  document.getElementById('media-title-input').value = '';
  document.getElementById('media-count-input').value = '';
  document.getElementById('search-dropdown').innerHTML = '';
  document.getElementById('live-card').classList.remove('show');
  document.getElementById('progress-bar').style.width = `${((currentStep + 1) / 5) * 85}%`;
}

document.getElementById('start-btn').addEventListener('click', () => {
  const fullName = document.getElementById('user-fullname').value.trim();
  if (!fullName) {
    document.getElementById('user-fullname').focus();
    return;
  }
  state.name = fullName;
  renderStep();
  activateScreen('quiz-screen');
});

// Canlı axtarış + şəkil göstəricisi
document.getElementById('media-title-input').addEventListener('input', (e) => {
  clearTimeout(debounceTimer);
  const query = e.target.value.trim();
  const drop = document.getElementById('search-dropdown');
  pickedPoster = null;
  document.getElementById('live-card').classList.remove('show');

  if (query.length < 2) {
    drop.innerHTML = '';
    return;
  }

  debounceTimer = setTimeout(async () => {
    const qEnc = encodeURIComponent(query);
    const candidates = [];

    try {
      const tvRes = await fetch(`https://api.tvmaze.com/search/shows?q=${qEnc}`);
      if (tvRes.ok) {
        const tvArr = await tvRes.json();
        for (const row of tvArr.slice(0, 3)) {
          if (row?.show?.name) {
            candidates.push({
              title: row.show.name,
              kind: 'Serial',
              year: (row.show.premiered || '').slice(0, 4),
              poster: row.show.image?.medium || buildPosterDataUrl(row.show.name, 'Serial')
            });
          }
        }
      }
    } catch (_) {}

    try {
      const itRes = await fetch(`https://itunes.apple.com/search?term=${qEnc}&media=movie&limit=2`);
      if (itRes.ok) {
        const itArr = await itRes.json();
        for (const m of (itArr.results || [])) {
          if (m?.trackName) {
            candidates.push({
              title: m.trackName,
              kind: 'Film',
              year: (m.releaseDate || '').slice(0, 4),
              poster: m.artworkUrl100
                ? m.artworkUrl100.replace('100x100bb', '240x360bb')
                : buildPosterDataUrl(m.trackName, 'Film')
            });
          }
        }
      }
    } catch (_) {}

    if (candidates.length === 0) {
      candidates.push({
        title: query,
        kind: steps[currentStep].defaultKind,
        year: '',
        poster: buildPosterDataUrl(query, steps[currentStep].defaultKind)
      });
    }

    drop.innerHTML = '';
    candidates.slice(0, 5).forEach(item => {
      const el = document.createElement('div');
      el.className = 'drop-item';
      const imgEl = document.createElement('img');
      imgEl.className = 'drop-thumb';
      imgEl.src = item.poster;
      imgEl.onerror = () => {
        imgEl.src = buildPosterDataUrl(item.title, item.kind);
      };

      const left = document.createElement('div');
      left.className = 'drop-left';
      const titleSpan = document.createElement('span');
      titleSpan.className = 'drop-title';
      titleSpan.textContent = item.title;
      left.appendChild(imgEl);
      left.appendChild(titleSpan);

      const tagSpan = document.createElement('span');
      tagSpan.className = 'drop-tag';
      tagSpan.textContent = item.kind + (item.year ? ` · ${item.year}` : '');

      el.appendChild(left);
      el.appendChild(tagSpan);

      el.onclick = () => {
        document.getElementById('media-title-input').value = item.title;
        pickedKind = item.kind;
        pickedPoster = item.poster;
        drop.innerHTML = '';

        const prevImg = document.getElementById('live-poster');
        prevImg.src = item.poster;
        prevImg.onerror = () => {
          prevImg.src = buildPosterDataUrl(item.title, item.kind);
        };
        document.getElementById('live-title').textContent = item.title;
        document.getElementById('live-info').textContent = item.kind + (item.year ? ` · ${item.year}` : '');
        document.getElementById('live-card').classList.add('show');
      };

      drop.appendChild(el);
    });
  }, 300);
});

document.getElementById('media-next-btn').addEventListener('click', async () => {
  const titleVal = document.getElementById('media-title-input').value.trim();
  const countVal = parseInt(document.getElementById('media-count-input').value, 10);

  if (!titleVal || !countVal || countVal < 1) {
    document.getElementById('media-title-input').focus();
    return;
  }

  const kind = pickedKind || steps[currentStep].defaultKind;
  const poster = pickedPoster || await resolveArtwork(titleVal, kind);

  state.items.push({
    title: titleVal,
    kind,
    count: countVal,
    poster
  });

  currentStep += 1;
  if (currentStep < steps.length) {
    renderStep();
  } else {
    document.getElementById('media-form').classList.remove('active');
    document.getElementById('habits-form').classList.add('active');
    document.getElementById('progress-bar').style.width = '100%';
  }
});

document.querySelectorAll('.pill-group').forEach(group => {
  const field = group.dataset.field;
  group.querySelectorAll('.pill').forEach(btn => {
    btn.addEventListener('click', () => {
      group.querySelectorAll('.pill').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      state[field] = btn.dataset.value;
    });
  });
});

function buildLocalAnalysis(userState) {
  const firstShow = userState.items[0];
  const firstMovie = userState.items[1];
  const totalCount = userState.items.reduce((sum, x) => sum + (Number(x.count) || 0), 0);

  const label = `${userState.topic} · ${userState.habit}`;
  const title = `${firstShow ? firstShow.title : 'Ekran'} & ${firstMovie ? firstMovie.title : 'Kino'} İzləyicisi`;
  const text =
    `Siyahının önündə ${firstShow ? `"${firstShow.title}" (${firstShow.count} seriya)` : 'seçdiyin serial'} və ` +
    `${firstMovie ? `"${firstMovie.title}" (${firstMovie.count} baxış)` : 'seçdiyin film'} dayanır; ümumi qeyd etdiyin rəqəm ${totalCount}-a çatır. ` +
    `"${userState.habit}" rejimi ilə "${userState.vibe}" xəttinə üstünlük verməyin, mövzunu da uzatmadan birbaşa əsas nöqtəyə vuran hekayələrə meyilli olduğunu göstərir. ` +
    `Ən çox "${userState.topic}" istiqamətinə yönəlməyin seçimlərinin təsadüfi olmadığını aydın göstərir.`;

  const baseRecs = topicCatalog[userState.topic] || topicCatalog['Triller və Gərginlik'];
  const existingTitles = new Set(userState.items.map(i => i.title.toLowerCase()));
  const filteredRecs = baseRecs.filter(r => !existingTitles.has(r.title.toLowerCase()));
  const finalRecs = (filteredRecs.length >= 3 ? filteredRecs : baseRecs).slice(0, 4);

  return {
    label,
    title,
    text,
    recommendations: finalRecs
  };
}

document.getElementById('generate-btn').addEventListener('click', async () => {
  if (!state.habit || !state.vibe || !state.topic) return;

  activateScreen('loading-screen');

  const fallbackResult = buildLocalAnalysis(state);
  let finalResult = fallbackResult;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4500);

    const apiRes = await fetch('/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        action: 'wrap',
        userData: {
          name: state.name,
          items: state.items.map(i => ({
            title: i.title,
            type: i.kind,
            count: i.count
          })),
          habit: state.habit,
          vibe: state.vibe,
          genre: state.topic
        }
      })
    });

    clearTimeout(timeoutId);

    if (apiRes.ok) {
      const aiData = await apiRes.json();
      if (aiData && aiData.archetypeTitle && aiData.archetypeDescription) {
        finalResult = {
          label: `${state.topic} · ${state.habit}`,
          title: aiData.archetypeTitle,
          text: aiData.archetypeDescription,
          recommendations: Array.isArray(aiData.recommendations) && aiData.recommendations.length > 0
            ? aiData.recommendations.slice(0, 4).map(r => ({
                title: r.title,
                kind: r.type || 'Seçim',
                reason: r.reason || ''
              }))
            : fallbackResult.recommendations
        };
      }
    }
  } catch (_) {
    finalResult = fallbackResult;
  }

  await renderResultScreen(finalResult);
  activateScreen('result-screen');
});

async function renderResultScreen(resData) {
  document.getElementById('result-user-name').textContent = state.name.toUpperCase();

  // Slayd 1: Top 5
  const top5Box = document.getElementById('top5-cards');
  top5Box.innerHTML = '';

  state.items.forEach((item, idx) => {
    const row = document.createElement('div');
    row.className = 'rank-item';

    const num = document.createElement('div');
    num.className = 'rank-num';
    num.textContent = `0${idx + 1}`;

    const img = document.createElement('img');
    img.className = 'poster-img';
    img.src = item.poster || buildPosterDataUrl(item.title, item.kind);
    img.onerror = () => {
      img.src = buildPosterDataUrl(item.title, item.kind);
    };

    const info = document.createElement('div');
    info.className = 'rank-info';

    const nm = document.createElement('div');
    nm.className = 'rank-name';
    nm.textContent = item.title;

    const unit = idx === 0 && item.kind === 'Serial' ? 'seriya' : 'baxış / bölüm';
    const st = document.createElement('div');
    st.className = 'rank-stat';
    st.textContent = `${item.kind} · ${item.count} ${unit}`;

    info.appendChild(nm);
    info.appendChild(st);

    row.appendChild(num);
    row.appendChild(img);
    row.appendChild(info);
    top5Box.appendChild(row);
  });

  // Slayd 2: Tipləmə
  document.getElementById('archetype-label').textContent = resData.label;
  document.getElementById('archetype-title').textContent = resData.title;
  document.getElementById('archetype-text').textContent = resData.text;

  // Slayd 3: Tövsiyələr
  const recBox = document.getElementById('rec-cards');
  recBox.innerHTML = '';

  const enriched = await Promise.all(
    resData.recommendations.map(async (rec) => ({
      ...rec,
      poster: await resolveArtwork(rec.title, rec.kind)
    }))
  );

  enriched.forEach(rec => {
    const card = document.createElement('div');
    card.className = 'rec-card';

    const img = document.createElement('img');
    img.className = 'rec-poster';
    img.src = rec.poster;
    img.onerror = () => {
      img.src = buildPosterDataUrl(rec.title, rec.kind);
    };

    const content = document.createElement('div');
    content.className = 'rec-content';

    const top = document.createElement('div');
    top.className = 'rec-top';

    const titleEl = document.createElement('div');
    titleEl.className = 'rec-name';
    titleEl.textContent = rec.title;

    const kindEl = document.createElement('span');
    kindEl.className = 'rec-kind';
    kindEl.textContent = rec.kind;

    top.appendChild(titleEl);
    top.appendChild(kindEl);

    const whyEl = document.createElement('div');
    whyEl.className = 'rec-why';
    whyEl.textContent = rec.reason;

    content.appendChild(top);
    content.appendChild(whyEl);

    card.appendChild(img);
    card.appendChild(content);
    recBox.appendChild(card);
  });
}

window.switchSlide = function(slideNumber) {
  document.querySelectorAll('.story-slide').forEach(s => s.classList.remove('active'));
  document.getElementById(`slide-${slideNumber}`).classList.add('active');

  document.querySelectorAll('.story-bars .bar').forEach((bar, i) => {
    bar.classList.toggle('active', i < slideNumber);
  });
};

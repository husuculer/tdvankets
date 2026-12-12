// Arxa planda Wrapped üslubunda hərəkətli qrafik formalar, lentlər və simvollar
(function initCanvas() {
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let w = 0;
  let h = 0;
  let t = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // 1. Künc pilləvari bloklar (yaşıl/neon zolaqlar)
  function drawCornerSteppedBlocks(time) {
    const steps = 7;
    const bandW = Math.max(14, Math.min(26, w * 0.022));
    const shift = Math.sin(time * 0.015) * 10;

    // Yuxarı sol və sağ
    for (let i = 0; i < steps; i++) {
      const len = Math.max(50, h * 0.34 - i * (h * 0.036) + shift);
      const g1 = ctx.createLinearGradient(0, 0, 0, len);
      g1.addColorStop(0, i % 2 === 0 ? '#22ff66' : '#00d86c');
      g1.addColorStop(1, 'rgba(16, 185, 129, 0.04)');

      ctx.fillStyle = g1;
      ctx.fillRect(i * bandW, 0, bandW - 2, len);
      ctx.fillRect(w - (i + 1) * bandW, 0, bandW - 2, len);
    }

    // Aşağı sol və sağ
    for (let i = 0; i < steps - 1; i++) {
      const len = Math.max(45, h * 0.26 - i * (h * 0.032) - shift);
      const yStart = h - len;
      const g2 = ctx.createLinearGradient(0, h, 0, yStart);
      g2.addColorStop(0, i % 2 === 0 ? '#4ade80' : '#059669');
      g2.addColorStop(1, 'rgba(16, 185, 129, 0.03)');

      ctx.fillStyle = g2;
      ctx.fillRect(i * bandW, yStart, bandW - 2, len);
      ctx.fillRect(w - (i + 1) * bandW, yStart, bandW - 2, len);
    }
  }

  // 2. Diaqonal kəskin qırmızı/çəhrayı/bənövşəyi lent və pilləli kənar
  function drawDiagonalRibbon(time) {
    ctx.save();
    const wave = Math.sin(time * 0.012) * 28;
    const grad = ctx.createLinearGradient(0, h * 0.1, w, h * 0.9);
    grad.addColorStop(0, 'rgba(239, 68, 68, 0.72)');
    grad.addColorStop(0.5, 'rgba(236, 72, 153, 0.72)');
    grad.addColorStop(1, 'rgba(139, 92, 246, 0.65)');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(w * 0.58 + wave * 0.4, 0);
    ctx.lineTo(w * 0.86 + wave * 0.4, 0);
    ctx.lineTo(w * 0.34 - wave * 0.4, h);
    ctx.lineTo(w * 0.06 - wave * 0.4, h);
    ctx.closePath();
    ctx.fill();

    // Pilləli kənar effekti
    const stepCount = 12;
    for (let s = 0; s < stepCount; s++) {
      const p = s / stepCount;
      const sx = w * (0.82 - p * 0.48) + Math.cos(time * 0.02 + s) * 8;
      const sy = p * h;
      ctx.fillStyle = s % 2 === 0 ? 'rgba(244, 63, 94, 0.35)' : 'rgba(217, 70, 239, 0.25)';
      ctx.fillRect(sx, sy, 46, h / stepCount - 2);
    }
    ctx.restore();
  }

  // 3. Dalğalı rəngli boru / spiral xətt
  function drawSwirlTube(time) {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const cx = w * 0.52;
    const cy = h * 0.72;
    const r = Math.min(w, h) * 0.17;

    const grad = ctx.createLinearGradient(cx - r * 2, cy - r, cx + r * 2, cy + r);
    grad.addColorStop(0, '#ef4444');
    grad.addColorStop(0.35, '#f59e0b');
    grad.addColorStop(0.7, '#22d3ee');
    grad.addColorStop(1, '#3b82f6');

    // Arxa qat (kölgə/dərinlik)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 18;
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const a = (i / 80) * Math.PI * 2.6 + time * 0.015;
      const x = cx + Math.cos(a) * r * (0.7 + (i / 80) * 0.7) + (i - 40) * 2.2;
      const y = cy + Math.sin(a * 1.4) * r * 0.65 + Math.sin(time * 0.02 + i * 0.1) * 8;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Əsas rəngli lent
    ctx.strokeStyle = grad;
    ctx.lineWidth = 13;
    ctx.stroke();
    ctx.restore();
  }

  // 4. Pilləli metalik/gradient pilləkən bloku
  function drawSteppedStairs(time) {
    ctx.save();
    const baseX = w * 0.45 + Math.sin(time * 0.015) * 14;
    const baseY = h * 0.56;
    const stairs = 6;
    const stepW = 24;
    const stepH = 14;

    for (let i = 0; i < stairs; i++) {
      const x = baseX + i * (stepW * 0.78);
      const y = baseY - i * (stepH * 0.85);
      const g = ctx.createLinearGradient(x, y, x + stepW, y + stepH);
      g.addColorStop(0, '#e2e8f0');
      g.addColorStop(0.5, i % 2 === 0 ? '#38bdf8' : '#a3e635');
      g.addColorStop(1, '#475569');

      ctx.fillStyle = g;
      ctx.fillRect(x, y, stepW, stepH);
      ctx.strokeStyle = 'rgba(255,255,255,0.25)';
      ctx.lineWidth = 1;
      ctx.strokeRect(x, y, stepW, stepH);
    }
    ctx.restore();
  }

  // 5. İti şüalı ulduz / partlayış simvolu
  function drawStarburst(time) {
    ctx.save();
    const sx = w * 0.58 + Math.cos(time * 0.018) * 18;
    const sy = h * 0.24 + Math.sin(time * 0.018) * 14;
    const spikes = 10;
    const outerR = 46;
    const innerR = 14;

    ctx.translate(sx, sy);
    ctx.rotate(time * 0.012);

    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const radius = i % 2 === 0 ? outerR : innerR;
      const angle = (i * Math.PI) / spikes;
      const px = Math.cos(angle) * radius;
      const py = Math.sin(angle) * radius;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();

    ctx.fillStyle = 'rgba(11, 12, 14, 0.85)';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();
    ctx.restore();
  }

  function draw() {
    t += 1;
    ctx.clearRect(0, 0, w, h);

    // Tünd əsas fon
    ctx.fillStyle = '#07080a';
    ctx.fillRect(0, 0, w, h);

    drawCornerSteppedBlocks(t);
    drawDiagonalRibbon(t);
    drawSteppedStairs(t);
    drawSwirlTube(t);
    drawStarburst(t);

    // Mərkəzdəki kartın oxunmasını asanlaşdırmaq üçün yüngül tünd pərdə
    const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.12, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
    vig.addColorStop(0, 'rgba(7, 8, 10, 0.42)');
    vig.addColorStop(1, 'rgba(7, 8, 10, 0.18)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  draw();
})();

// Açar tələb etməyən açıq mənbələrdən şəkil tapmaq + fallback vizual
function makeFallbackArt(title, type) {
  const palette = [
    ['#1e293b', '#f59e0b'],
    ['#27272a', '#38bdf8'],
    ['#1c1917', '#fb7185'],
    ['#172554', '#34d399'],
    ['#2e1065', '#fbbf24']
  ];
  let hash = 0;
  for (let i = 0; i < title.length; i++) {
    hash = (hash * 31 + title.charCodeAt(i)) >>> 0;
  }
  const [bg, accent] = palette[hash % palette.length];
  const shortTitle = (title || 'MEDIA').slice(0, 14).replace(/[<>&"]/g, '');
  const shortType = (type || 'TITLE').slice(0, 8).replace(/[<>&"]/g, '');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="170" viewBox="0 0 120 170">
    <rect width="120" height="170" fill="${bg}"/>
    <rect x="8" y="8" width="104" height="154" fill="none" stroke="${accent}" stroke-opacity="0.55" stroke-width="1.5"/>
    <text x="16" y="28" fill="${accent}" font-family="monospace" font-size="10">${shortType}</text>
    <text x="16" y="92" fill="#f8fafc" font-family="sans-serif" font-weight="bold" font-size="14">${shortTitle}</text>
    <line x1="16" y1="142" x2="104" y2="142" stroke="${accent}" stroke-opacity="0.4"/>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

async function fetchMediaArtwork(title, preferredType) {
  const fallback = makeFallbackArt(title, preferredType);
  const cleanQuery = encodeURIComponent(title.trim());

  if (!preferredType || preferredType.toLowerCase().includes('serial')) {
    try {
      const r = await fetch(`https://api.tvmaze.com/singlesearch/shows?q=${cleanQuery}`);
      if (r.ok) {
        const d = await r.json();
        const img = d?.image?.medium || d?.image?.original;
        if (img) return img.replace(/^http:\/\//i, 'https://');
      }
    } catch (_) {}
  }

  try {
    const r = await fetch(`https://itunes.apple.com/search?term=${cleanQuery}&media=movie&limit=1`);
    if (r.ok) {
      const d = await r.json();
      const art = d?.results?.[0]?.artworkUrl100;
      if (art) return art.replace('100x100bb', '300x450bb');
    }
  } catch (_) {}

  try {
    const r = await fetch(`https://api.tvmaze.com/singlesearch/shows?q=${cleanQuery}`);
    if (r.ok) {
      const d = await r.json();
      const img = d?.image?.medium || d?.image?.original;
      if (img) return img.replace(/^http:\/\//i, 'https://');
    }
  } catch (_) {}

  return fallback;
}

// Anket mərhələləri
const mediaSteps = [
  {
    code: "01 / 05",
    title: "Ən çox baxdığın Serial",
    desc: "Serialın adını yaz və baxdığın bölüm sayını qeyd et.",
    countLabel: "Baxdığın seriya (bölüm) sayı",
    defaultType: "Serial"
  },
  {
    code: "02 / 05",
    title: "Ən çox baxdığın Film",
    desc: "Filmin adını yaz və təxmini neçə dəfə baxdığını qeyd et.",
    countLabel: "Təxmini baxış sayı",
    defaultType: "Film"
  },
  {
    code: "03 / 05",
    title: "Siyahıda 3-cü yer",
    desc: "Çox baxdığın növbəti film və ya serialı yaz.",
    countLabel: "Bölüm və ya baxış sayı",
    defaultType: "Film / Serial"
  },
  {
    code: "04 / 05",
    title: "Siyahıda 4-cü yer",
    desc: "Sıralamanı davam etdirmək üçün növbəti əsəri yaz.",
    countLabel: "Bölüm və ya baxış sayı",
    defaultType: "Film / Serial"
  },
  {
    code: "05 / 05",
    title: "Siyahıda 5-ci yer",
    desc: "İlk beşliyi tamamlamaq üçün son əsəri yaz.",
    countLabel: "Bölüm və ya baxış sayı",
    defaultType: "Film / Serial"
  }
];

let stepIdx = 0;
let selectedType = null;
let selectedPoster = null;
let timer = null;

const userData = {
  name: "",
  items: [],
  habit: "",
  vibe: "",
  genre: ""
};

function showScreen(id) {
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

document.getElementById('start-btn').addEventListener('click', () => {
  const name = document.getElementById('user-fullname').value.trim();
  if (!name) return;
  userData.name = name;
  loadStep();
  showScreen('quiz-screen');
});

function loadStep() {
  const s = mediaSteps[stepIdx];
  selectedType = null;
  selectedPoster = null;
  document.getElementById('step-counter').innerText = s.code;
  document.getElementById('media-step-title').innerText = s.title;
  document.getElementById('media-step-desc').innerText = s.desc;
  document.getElementById('count-label').innerText = s.countLabel;
  document.getElementById('media-search-input').value = "";
  document.getElementById('media-count').value = "";
  document.getElementById('suggestions-box').innerHTML = "";
  document.getElementById('progress-fill').style.width = `${((stepIdx + 1) / 5) * 80}%`;
}

document.getElementById('media-search-input').addEventListener('input', (e) => {
  clearTimeout(timer);
  const q = e.target.value.trim();
  const box = document.getElementById('suggestions-box');
  selectedPoster = null;

  if (q.length < 2) {
    box.innerHTML = "";
    return;
  }

  timer = setTimeout(async () => {
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'suggest_titles', query: q })
      });
      const data = await res.json();
      box.innerHTML = "";

      const list = data.items || [];
      for (const item of list) {
        const posterUrl = await fetchMediaArtwork(item.title, item.type);
        const row = document.createElement('div');
        row.className = 'suggestion-item';
        row.innerHTML = `
          <div class="suggestion-left">
            <img class="suggestion-thumb" src="${posterUrl}" alt="">
            <span>${item.title}</span>
          </div>
          <span class="suggestion-meta">${item.type}${item.year ? ' · ' + item.year : ''}</span>
        `;
        row.onclick = () => {
          document.getElementById('media-search-input').value = item.title;
          selectedType = item.type;
          selectedPoster = posterUrl;
          box.innerHTML = "";
        };
        box.appendChild(row);
      }
    } catch (_) {
      box.innerHTML = "";
    }
  }, 350);
});

document.getElementById('next-media-btn').addEventListener('click', async () => {
  const title = document.getElementById('media-search-input').value.trim();
  const count = parseInt(document.getElementById('media-count').value, 10);
  if (!title || !count || count < 1) return;

  const step = mediaSteps[stepIdx];
  const type = selectedType || step.defaultType;
  const poster = selectedPoster || await fetchMediaArtwork(title, type);

  userData.items.push({
    title,
    type,
    count,
    poster
  });

  stepIdx++;
  if (stepIdx < mediaSteps.length) {
    loadStep();
  } else {
    document.getElementById('step-media').classList.remove('active');
    document.getElementById('step-habits').classList.add('active');
    document.getElementById('progress-fill').style.width = "100%";
  }
});

document.querySelectorAll('.choice-list').forEach(group => {
  const key = group.dataset.question;
  group.querySelectorAll('.choice').forEach(btn => {
    btn.addEventListener('click', () => {
      group.querySelectorAll('.choice').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      userData[key] = btn.dataset.val;
    });
  });
});

document.getElementById('finish-btn').addEventListener('click', async () => {
  if (!userData.habit || !userData.vibe || !userData.genre) return;
  showScreen('loading-screen');

  try {
    const res = await fetch('/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'wrap', userData })
    });
    const ai = await res.json();
    await renderWrapped(ai);
    showScreen('wrapped-screen');
  } catch (_) {
    showScreen('quiz-screen');
  }
});

async function renderWrapped(ai) {
  document.getElementById('wrapped-username').innerText = userData.name;

  const listEl = document.getElementById('top5-list');
  listEl.innerHTML = userData.items.map((item, idx) => `
    <div class="rank-card">
      <span class="rank-badge">0${idx + 1}</span>
      <img class="media-poster" src="${item.poster || makeFallbackArt(item.title, item.type)}" alt="${item.title}">
      <div>
        <div class="rank-title">${item.title}</div>
        <div class="rank-sub">${item.type} · ${item.count} ${item.type === 'Serial' ? 'bölüm' : 'dəfə'}</div>
      </div>
    </div>
  `).join('');

  document.getElementById('ai-archetype-title').innerText = ai.archetypeTitle || "Xüsusi Profil";
  document.getElementById('ai-archetype-desc').innerText = ai.archetypeDescription || "";

  const recs = ai.recommendations || [];
  const enrichedRecs = await Promise.all(
    recs.map(async (rec) => ({
      ...rec,
      poster: await fetchMediaArtwork(rec.title, rec.type)
    }))
  );

  const recEl = document.getElementById('recommendations-list');
  recEl.innerHTML = enrichedRecs.map(rec => `
    <div class="rec-item">
      <img class="rec-poster" src="${rec.poster}" alt="${rec.title}">
      <div class="rec-body">
        <div class="rec-head">
          <span class="rec-title">${rec.title}</span>
          <span class="rec-type">${rec.type || 'Seçim'}</span>
        </div>
        <div class="rec-reason">${rec.reason || ''}</div>
      </div>
    </div>
  `).join('');
}

window.goToSlide = function(num) {
  document.querySelectorAll('.slide').forEach(s => s.classList.remove('active'));
  document.getElementById(`slide-${num}`).classList.add('active');
  document.querySelectorAll('.dot').forEach((d, idx) => {
    d.classList.toggle('active', idx < num);
  });
};

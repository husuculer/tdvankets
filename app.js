// Arxa planda hərəkət edən xətlər və simvollar
(function initCanvas() {
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  const symbols = ['+', '×', '01', '24fps', '[]', '//', '◈'];
  let nodes = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const count = Math.max(14, Math.floor((canvas.width * canvas.height) / 55000));
    nodes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      sym: symbols[i % symbols.length]
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;

      if (a.x < 0 || a.x > canvas.width) a.vx *= -1;
      if (a.y < 0 || a.y > canvas.height) a.vy *= -1;

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 140) {
          ctx.strokeStyle = `rgba(217, 119, 6, ${(1 - dist / 140) * 0.14})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(200, 206, 218, 0.22)';
      ctx.fillText(a.sym, a.x, a.y);
    }

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  draw();
})();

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
      (data.items || []).forEach(item => {
        const row = document.createElement('div');
        row.className = 'suggestion-item';
        row.innerHTML = `<span>${item.title}</span><span class="suggestion-meta">${item.type}${item.year ? ' · ' + item.year : ''}</span>`;
        row.onclick = () => {
          document.getElementById('media-search-input').value = item.title;
          selectedType = item.type;
          box.innerHTML = "";
        };
        box.appendChild(row);
      });
    } catch (_) {
      box.innerHTML = "";
    }
  }, 350);
});

document.getElementById('next-media-btn').addEventListener('click', () => {
  const title = document.getElementById('media-search-input').value.trim();
  const count = parseInt(document.getElementById('media-count').value, 10);
  if (!title || !count || count < 1) return;

  const step = mediaSteps[stepIdx];
  userData.items.push({
    title,
    type: selectedType || step.defaultType,
    count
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
    renderWrapped(ai);
    showScreen('wrapped-screen');
  } catch (_) {
    showScreen('quiz-screen');
  }
});

function renderWrapped(ai) {
  document.getElementById('wrapped-username').innerText = userData.name;

  const listEl = document.getElementById('top5-list');
  listEl.innerHTML = userData.items.map((item, idx) => `
    <div class="rank-card">
      <div class="frame-box">
        <span class="frame-top">FRM</span>
        <span class="frame-num">0${idx + 1}</span>
        <span class="frame-bot">${item.type === 'Serial' ? 'EP' : 'FLM'}</span>
      </div>
      <div>
        <div class="rank-title">${item.title}</div>
        <div class="rank-sub">${item.type} · ${item.count} ${item.type === 'Serial' ? 'bölüm' : 'dəfə'}</div>
      </div>
    </div>
  `).join('');

  document.getElementById('ai-archetype-title').innerText = ai.archetypeTitle || "Xüsusi Profil";
  document.getElementById('ai-archetype-desc').innerText = ai.archetypeDescription || "";

  const recEl = document.getElementById('recommendations-list');
  recEl.innerHTML = (ai.recommendations || []).map(rec => `
    <div class="rec-item">
      <div class="rec-head">
        <span class="rec-title">${rec.title}</span>
        <span class="rec-type">${rec.type || 'Seçim'}</span>
      </div>
      <div class="rec-reason">${rec.reason || ''}</div>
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

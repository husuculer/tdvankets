const mediaSteps = [
  {
    title: "1. Ən çox baxdığın Serial",
    desc: "Serialın adını yaz və siyahıdan seç.",
    label: "Bu serialda neçə bölüm izləmisən?",
    placeholder: "Məs: Kurtlar Vadisi"
  },
  {
    title: "2. Ən çox baxdığın Film",
    desc: "Filmin adını yaz və siyahıdan seç.",
    label: "Bu filmə təxmini neçə dəfə baxmısan?",
    placeholder: "Məs: Inception"
  },
  {
    title: "3. Siyahıda 3-cü yer",
    desc: "Digər çox izlədiyin bir serial və ya film seç.",
    label: "Neçə bölüm / dəfə izləmisən?",
    placeholder: "Məs: Breaking Bad"
  },
  {
    title: "4. Siyahıda 4-cü yer",
    desc: "Sevimlilərindən daha bir film və ya serial.",
    label: "Neçə bölüm / dəfə izləmisən?",
    placeholder: "Məs: Interstellar"
  },
  {
    title: "5. Siyahıda 5-ci yer",
    desc: "Top 5 siyahını tamamlayan son seçim.",
    label: "Neçə bölüm / dəfə izləmisən?",
    placeholder: "Məs: The Mentalist"
  }
];

let currentStepIndex = 0;
let currentSelection = null;
let searchTimeout = null;

const userData = {
  name: "",
  items: [],
  habit: "",
  vibe: "",
  genre: ""
};

// Ekran dəyişmə funksiyası
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// 1. Giriş düyməsi
document.getElementById('start-btn').addEventListener('click', () => {
  const nameVal = document.getElementById('user-fullname').value.trim();
  if (!nameVal) {
    alert("Zəhmət olmasa Ad və Soyadını yaz.");
    return;
  }
  userData.name = nameVal;
  loadMediaStep();
  showScreen('quiz-screen');
});

function loadMediaStep() {
  const step = mediaSteps[currentStepIndex];
  document.getElementById('media-step-title').innerText = step.title;
  document.getElementById('media-step-desc').innerText = step.desc;
  document.getElementById('count-label').innerText = step.label;
  document.getElementById('media-search-input').placeholder = step.placeholder;
  document.getElementById('media-search-input').value = "";
  document.getElementById('media-count').value = "";
  document.getElementById('selected-preview').classList.add('hidden');
  document.getElementById('autocomplete-list').innerHTML = "";
  currentSelection = null;

  const progress = ((currentStepIndex + 1) / 6) * 100;
  document.getElementById('progress-fill').style.width = `${progress}%`;
}

// Canlı TMDB Autocomplete Axtarışı
document.getElementById('media-search-input').addEventListener('input', (e) => {
  clearTimeout(searchTimeout);
  const query = e.target.value.trim();
  const listEl = document.getElementById('autocomplete-list');

  if (query.length < 2) {
    listEl.innerHTML = "";
    return;
  }

  searchTimeout = setTimeout(async () => {
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'search', query })
      });
      const data = await res.json();
      listEl.innerHTML = "";

      (data.results || []).forEach(item => {
        const div = document.createElement('div');
        div.className = 'autocomplete-item';
        div.innerHTML = `
          <img src="${item.poster}" alt="">
          <div>
            <div style="font-size:13px;font-weight:700;">${item.title}</div>
            <div style="font-size:11px;color:#a1a1aa;">${item.type} ${item.year ? '• ' + item.year : ''}</div>
          </div>
        `;
        div.onclick = () => {
          currentSelection = item;
          document.getElementById('media-search-input').value = item.title;
          document.getElementById('preview-poster').src = item.poster;
          document.getElementById('preview-title').innerText = item.title;
          document.getElementById('preview-type').innerText = item.type;
          document.getElementById('selected-preview').classList.remove('hidden');
          listEl.innerHTML = "";
        };
        listEl.appendChild(div);
      });
    } catch (err) {
      console.error("Axtarış xətası:", err);
    }
  }, 350);
});

// Növbəti film/serial addımı
document.getElementById('next-media-btn').addEventListener('click', () => {
  const rawTitle = document.getElementById('media-search-input').value.trim();
  const count = parseInt(document.getElementById('media-count').value);

  if (!rawTitle || !count || count < 1) {
    alert("Zəhmət olmasa film/serial adını və izləmə sayını düzgün daxil et.");
    return;
  }

  // İstifadəçi siyahıdan seçməyibsə belə adla yadda saxlayırıq
  const itemToSave = currentSelection ? {
    title: currentSelection.title,
    type: currentSelection.type,
    poster: currentSelection.poster,
    count
  } : {
    title: rawTitle,
    type: currentStepIndex === 0 ? "Serial" : "Film",
    poster: "https://via.placeholder.com/342x513?text=Kino",
    count
  };

  userData.items.push(itemToSave);
  currentStepIndex++;

  if (currentStepIndex < mediaSteps.length) {
    loadMediaStep();
  } else {
    document.getElementById('step-media').classList.remove('active');
    document.getElementById('step-habits').classList.add('active');
    document.getElementById('progress-fill').style.width = "100%";
  }
});

// Seçim düymələri (Vərdiş və Janr)
document.querySelectorAll('.options-grid').forEach(grid => {
  const qKey = grid.dataset.question;
  grid.querySelectorAll('.opt-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      grid.querySelectorAll('.opt-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      userData[qKey] = btn.dataset.val;
    });
  });
});

// Nəticəni AI ilə generasiya etmək
document.getElementById('finish-btn').addEventListener('click', async () => {
  if (!userData.habit || !userData.vibe || !userData.genre) {
    alert("Zəhmət olmasa bütün suallardan bir variant seç.");
    return;
  }

  showScreen('loading-screen');

  try {
    const res = await fetch('/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'wrap', userData })
    });
    const result = await res.json();

    renderWrapped(result);
    showScreen('wrapped-screen');
  } catch (err) {
    alert("Xəta baş verdi. Vercel API açarlarını yoxla.");
    showScreen('quiz-screen');
  }
});

function renderWrapped(aiData) {
  document.getElementById('wrapped-username').innerText = userData.name;

  // Slayd 1: Top 5 siyahı
  const top5El = document.getElementById('top5-list');
  top5El.innerHTML = userData.items.map((item, idx) => `
    <div class="top5-row">
      <div class="rank-num">${idx + 1}</div>
      <img src="${item.poster}" alt="${item.title}">
      <div class="top5-info">
        <h4>${item.title}</h4>
        <span>${item.type} • ${item.count} ${item.type === 'Serial' ? 'bölüm' : 'dəfə'}</span>
      </div>
    </div>
  `).join('');

  // Slayd 2: AI Tipləmə
  document.getElementById('ai-archetype-title').innerText = aiData.archetypeTitle;
  document.getElementById('ai-archetype-desc').innerText = aiData.archetypeDescription;

  // Slayd 3: Tövsiyələr
  const recEl = document.getElementById('recommendations-list');
  recEl.innerHTML = aiData.recommendations.map(rec => `
    <div class="rec-card">
      <img src="${rec.poster}" alt="${rec.title}">
      <div class="rec-card-body">
        <h4>${rec.title}</h4>
        <p>${rec.reason}</p>
      </div>
    </div>
  `).join('');
}

// Slaydlar arası keçid
window.goToSlide = function(slideNum) {
  document.querySelectorAll('.wrapped-slide').forEach(s => s.classList.remove('active'));
  document.getElementById(`slide-${slideNum}`).classList.add('active');

  document.querySelectorAll('.ind').forEach((ind, idx) => {
    ind.classList.toggle('active', idx < slideNum);
  });
};

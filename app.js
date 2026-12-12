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

    const glyphs = ['★', '✦', '▶', '■', '◆', '2026', 'TOP5'];
    ctx.font = '700 13px "Inter", sans-serif';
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
   2. DİL LÜĞƏTİ (EN, TR, RU, AZ)
   ========================================================= */
const i18n = {
  en: {
    archiveTag: 'ARCHIVE // 2026',
    rankTag: '01 — 05 RANK',
    heroHtml: 'YOUR<br /><em>SCREEN</em><br />WRAPPED',
    heroSub: 'Rank the shows and movies you watch most, enter your numbers, and unlock your viewer profile and recommendations.',
    fullNameLabel: 'Full Name',
    startBtn: 'Start',
    stepPrefix: 'STEP',
    defaultShow: 'TV Show',
    defaultMovie: 'Movie',
    defaultEither: 'Show / Movie',
    mediaTitleLabel: 'Movie or Show Title',
    nextBtn: 'Next',
    habitsHeading: 'Viewing Profile',
    habitsSub: 'Choose your habits so the profile and picks match your taste.',
    habitQ: 'When do you watch most?',
    vibeQ: 'What keeps you hooked?',
    topicQ: 'Topic you care about most',
    generateBtn: 'Open Wrapped',
    loadingText: 'Processing your picks and building your wrapped...',
    s1Tag: 'TOP 01 — 05',
    s1Heading: 'Most Watched',
    s1Next: 'Next: Profile',
    s2Tag: 'VIEWER PROFILE',
    s2Back: 'Back',
    s2Next: 'Next: Watchlist',
    s3Tag: 'WHAT TO WATCH',
    s3Heading: 'Picked For You',
    s3Back: 'Back',
    s3Restart: 'Start Over',
    episodesUnit: 'episodes',
    watchesUnit: 'watches',
    steps: [
      {
        heading: '1. Most Watched Show',
        hint: 'Enter the show you watched most and how many episodes you finished.',
        countLabel: 'How many episodes did you watch?'
      },
      {
        heading: '2. Most Watched Movie',
        hint: 'Enter the movie you watched most and roughly how many times.',
        countLabel: 'About how many times did you watch it?'
      },
      {
        heading: '3. #3 on Your List',
        hint: 'Enter another movie or show you watch often.',
        countLabel: 'Episodes or rewatch count'
      },
      {
        heading: '4. #4 on Your List',
        hint: 'Add one more show or movie to keep the ranking going.',
        countLabel: 'Episodes or rewatch count'
      },
      {
        heading: '5. #5 on Your List',
        hint: 'Enter the final title to complete your Top 5.',
        countLabel: 'Episodes or rewatch count'
      }
    ],
    habits: [
      { label: 'Late at night', val: 'Late at night' },
      { label: 'Weekend binge', val: 'Weekend binge' },
      { label: 'Breaks / meals', val: 'Breaks / meals' },
      { label: 'Daily routine', val: 'Daily routine' }
    ],
    vibes: [
      { label: 'Mystery & psychology', val: 'Mystery & psychology' },
      { label: 'Strategy & power', val: 'Strategy & power' },
      { label: 'Deep drama', val: 'Deep drama' },
      { label: 'Humor & pace', val: 'Humor & pace' }
    ],
    topics: [
      { key: 'Crime & Investigation', label: 'Crime & Investigation' },
      { key: 'Sci-Fi', label: 'Sci-Fi' },
      { key: 'Thriller', label: 'Thriller' },
      { key: 'Action', label: 'Action' },
      { key: 'History & Biography', label: 'History & Biography' },
      { key: 'Comedy', label: 'Comedy' }
    ],
    profileTitleSuffix: 'Viewer',
    profileBody: ({ firstShow, firstMovie, totalCount, habit, vibe, topic }) =>
      `At the top of your list are ${firstShow ? `"${firstShow.title}" (${firstShow.count} eps)` : 'your top show'} and ` +
      `${firstMovie ? `"${firstMovie.title}" (${firstMovie.count}x)` : 'your top movie'}, bringing your logged count to ${totalCount}. ` +
      `Pairing "${habit}" with "${vibe}" shows you prefer stories that get to the point without dragging. ` +
      `Focusing on "${topic}" confirms your picks follow a clear pattern rather than random watching.`,
    catalog: {
      'Crime & Investigation': [
        { title: 'True Detective', kind: 'TV Show', reason: 'Dark investigation arc with a heavy, focused mood.' },
        { title: 'Mindhunter', kind: 'TV Show', reason: 'Sharp behavioral profiling and slow-burn tension.' },
        { title: 'Se7en', kind: 'Movie', reason: 'Gritty pacing, mystery, and unrelenting suspense.' },
        { title: 'Prisoners', kind: 'Movie', reason: 'High-stakes search and tense dramatic pressure.' }
      ],
      'Sci-Fi': [
        { title: 'Dark', kind: 'TV Show', reason: 'Tightly woven time loops and connected mysteries.' },
        { title: 'Severance', kind: 'TV Show', reason: 'Distinct visual style and a sharp high-concept premise.' },
        { title: 'Blade Runner 2049', kind: 'Movie', reason: 'Large-scale visuals and atmospheric worldbuilding.' },
        { title: 'Arrival', kind: 'Movie', reason: 'Thoughtful sci-fi drama with a memorable twist.' }
      ],
      'Thriller': [
        { title: 'Mr. Robot', kind: 'TV Show', reason: 'Paranoia, high tension, and sharp plot turns.' },
        { title: 'Sherlock', kind: 'TV Show', reason: 'Fast pace, puzzles, and keen observation.' },
        { title: 'Shutter Island', kind: 'Movie', reason: 'Psychological pressure and an unpredictable ending.' },
        { title: 'Gone Girl', kind: 'Movie', reason: 'Calculated twists and tight thriller momentum.' }
      ],
      'Action': [
        { title: 'The Boys', kind: 'TV Show', reason: 'Blunt tone, fast pace, and unpredictable turns.' },
        { title: 'Peaky Blinders', kind: 'TV Show', reason: 'Power struggles, street conflict, and sharp style.' },
        { title: 'Mad Max: Fury Road', kind: 'Movie', reason: 'Non-stop motion and relentless visual drive.' },
        { title: 'The Dark Knight', kind: 'Movie', reason: 'High-stakes clash and tight narrative speed.' }
      ],
      'History & Biography': [
        { title: 'Chernobyl', kind: 'TV Show', reason: 'Detailed, tense account of a real historical crisis.' },
        { title: 'Narcos', kind: 'TV Show', reason: 'Fast, hard-edged storytelling rooted in real events.' },
        { title: 'Oppenheimer', kind: 'Movie', reason: 'Focuses on high-pressure decisions and consequence.' },
        { title: 'Catch Me If You Can', kind: 'Movie', reason: 'Fast-moving story inspired by real events.' }
      ],
      'Comedy': [
        { title: 'The Bear', kind: 'TV Show', reason: 'High-pressure kitchen chaos mixed with sharp moments.' },
        { title: 'Barry', kind: 'TV Show', reason: 'Blends dark humor with escalating tension.' },
        { title: 'The Nice Guys', kind: 'Movie', reason: 'Snappy banter and easygoing comedic rhythm.' },
        { title: 'Knives Out', kind: 'Movie', reason: 'Clever puzzle structure with a lively pace.' }
      ]
    }
  },

  tr: {
    archiveTag: 'ARŞİV // 2026',
    rankTag: '01 — 05 SIRALAMA',
    heroHtml: 'SENİN<br /><em>EKRAN</em><br />ÖZETİN',
    heroSub: 'En çok izlediğin dizi ve filmleri sırala, sayılarını gir, izleyici profilini ve önerilerini aç.',
    fullNameLabel: 'Ad ve Soyad',
    startBtn: 'Başla',
    stepPrefix: 'ADIM',
    defaultShow: 'Dizi',
    defaultMovie: 'Film',
    defaultEither: 'Dizi / Film',
    mediaTitleLabel: 'Film veya Dizi Adı',
    nextBtn: 'İleri',
    habitsHeading: 'İzleme Profili',
    habitsSub: 'Profilin ve önerilerin zevkine uyması için seçim yap.',
    habitQ: 'En çok ne zaman izlersin?',
    vibeQ: 'Seni ekranda tutan nedir?',
    topicQ: 'En çok ilgilendiğin konu',
    generateBtn: 'Özeti Aç',
    loadingText: 'Seçimlerin işleniyor ve özet hazırlanıyor...',
    s1Tag: 'TOP 01 — 05',
    s1Heading: 'En Çok İzlediklerin',
    s1Next: 'İleri: Profil',
    s2Tag: 'İZLEYİCİ PROFİLİ',
    s2Back: 'Geri',
    s2Next: 'İleri: Öneriler',
    s3Tag: 'İZLEMELİSİN',
    s3Heading: 'Sana Özel Seçimler',
    s3Back: 'Geri',
    s3Restart: 'Yeniden Başla',
    episodesUnit: 'bölüm',
    watchesUnit: 'kez',
    steps: [
      {
        heading: '1. En Çok İzlediğin Dizi',
        hint: 'En çok izlediğin dizinin adını ve kaç bölüm izlediğini yaz.',
        countLabel: 'Kaç bölüm izledin?'
      },
      {
        heading: '2. En Çok İzlediğin Film',
        hint: 'En çok izlediğin filmin adını ve yaklaşık kaç kez izlediğini yaz.',
        countLabel: 'Yaklaşık kaç kez izledin?'
      },
      {
        heading: '3. Listede 3. Sıra',
        hint: 'Sık izlediğin başka bir film veya dizi yaz.',
        countLabel: 'Bölüm veya izleme sayısı'
      },
      {
        heading: '4. Listede 4. Sıra',
        hint: 'Sıralamayı sürdürmek için bir yapım daha ekle.',
        countLabel: 'Bölüm veya izleme sayısı'
      },
      {
        heading: '5. Listede 5. Sıra',
        hint: 'İlk 5 listesini tamamlamak için son yapımı yaz.',
        countLabel: 'Bölüm veya izleme sayısı'
      }
    ],
    habits: [
      { label: 'Gece geç saatlerde', val: 'Gece geç saatlerde' },
      { label: 'Hafta sonu maraton', val: 'Hafta sonu maraton' },
      { label: 'Molalarda / yemekte', val: 'Molalarda / yemekte' },
      { label: 'Günlük rutin', val: 'Günlük rutin' }
    ],
    vibes: [
      { label: 'Gizem ve psikoloji', val: 'Gizem ve psikoloji' },
      { label: 'Strateji ve güç', val: 'Strateji ve güç' },
      { label: 'Derin dram', val: 'Derin dram' },
      { label: 'Mizah ve tempo', val: 'Mizah ve tempo' }
    ],
    topics: [
      { key: 'Crime & Investigation', label: 'Suç ve Araştırma' },
      { key: 'Sci-Fi', label: 'Bilim Kurgu' },
      { key: 'Thriller', label: 'Gerilim' },
      { key: 'Action', label: 'Aksiyon' },
      { key: 'History & Biography', label: 'Tarih ve Biyografi' },
      { key: 'Comedy', label: 'Komedi' }
    ],
    profileTitleSuffix: 'İzleyicisi',
    profileBody: ({ firstShow, firstMovie, totalCount, habit, vibe, topic }) =>
      `Listesinin başında ${firstShow ? `"${firstShow.title}" (${firstShow.count} bölüm)` : 'ilk dizin'} ve ` +
      `${firstMovie ? `"${firstMovie.title}" (${firstMovie.count} kez)` : 'ilk filmin'} yer alıyor; toplam sayın ${totalCount}. ` +
      `"${habit}" alışkanlığı ile "${vibe}" tercihinin birleşimi, lafı uzatmadan doğrudan ana noktaya giden yapımlara yatkın olduğunu gösteriyor. ` +
      `"${topic}" alanına yönelmen seçimlerinin net bir çizgide ilerlediğini ortaya koyuyor.`,
    catalog: {
      'Crime & Investigation': [
        { title: 'True Detective', kind: 'Dizi', reason: 'Koyu soruşturma hattı ve güçlü atmosferiyle öne çıkar.' },
        { title: 'Mindhunter', kind: 'Dizi', reason: 'Profil çıkarma ve ağır tempolu gerilim sunar.' },
        { title: 'Se7en', kind: 'Film', reason: 'Sert ton, gizem ve sona kadar korunan gerilim içerir.' },
        { title: 'Prisoners', kind: 'Film', reason: 'Arama süreci etrafında yoğun dram ve gerilim kurar.' }
      ],
      'Sci-Fi': [
        { title: 'Dark', kind: 'Dizi', reason: 'Zaman döngüleri ve iç içe geçmiş bağlarla dikkat çeker.' },
        { title: 'Severance', kind: 'Dizi', reason: 'Farklı görsel dili ve keskin kurgusuyla öne çıkar.' },
        { title: 'Blade Runner 2049', kind: 'Film', reason: 'Geniş ölçekli görsellik ve atmosferik dünya sunar.' },
        { title: 'Arrival', kind: 'Film', reason: 'Düşündürücü bilim kurgu ve güçlü bir dram barındırır.' }
      ],
      'Thriller': [
        { title: 'Mr. Robot', kind: 'Dizi', reason: 'Paranoya, yüksek gerilim ve sert kırılmalar sunar.' },
        { title: 'Sherlock', kind: 'Dizi', reason: 'Hızlı tempo, gizem ve keskin gözlem çizgisi taşır.' },
        { title: 'Shutter Island', kind: 'Film', reason: 'Psikolojik baskı ve şaşırtıcı bir finalle biter.' },
        { title: 'Gone Girl', kind: 'Film', reason: 'Hesaplı dönüşler ve akıcı bir gerilim temposu verir.' }
      ],
      'Action': [
        { title: 'The Boys', kind: 'Dizi', reason: 'Sert üslup, yüksek tempo ve beklenmedik gelişmeler sunar.' },
        { title: 'Peaky Blinders', kind: 'Dizi', reason: 'Güç mücadeleleri, sokak çatışması ve net bir tarzı var.' },
        { title: 'Mad Max: Fury Road', kind: 'Film', reason: 'Kesintisiz hareket ve yüksek görsel hız sunar.' },
        { title: 'The Dark Knight', kind: 'Film', reason: 'Yoğun çatışma ve yüksek tempolu bir kurgu izler.' }
      ],
      'History & Biography': [
        { title: 'Chernobyl', kind: 'Dizi', reason: 'Gerçek bir krizin ayrıntılı ve gergin anlatımını sunar.' },
        { title: 'Narcos', kind: 'Dizi', reason: 'Gerçek olaylara dayalı hızlı ve sert bir anlatım kurar.' },
        { title: 'Oppenheimer', kind: 'Film', reason: 'Kritik kararların arkasındaki baskıya odaklanır.' },
        { title: 'Catch Me If You Can', kind: 'Film', reason: 'Gerçek olaylardan esinlenen akıcı bir hikaye sunar.' }
      ],
      'Comedy': [
        { title: 'The Bear', kind: 'Dizi', reason: 'Yüksek mutfak temposunu keskin anlarla birleştirir.' },
        { title: 'Barry', kind: 'Dizi', reason: 'Kara mizahı artan gerilimle aynı çizgide buluşturur.' },
        { title: 'The Nice Guys', kind: 'Film', reason: 'Atışmalı diyaloglar ve rahat bir komedi akışı sunar.' },
        { title: 'Knives Out', kind: 'Film', reason: 'Akıllı kurgu ve canlı bir tempoyla ilerler.' }
      ]
    }
  },

  ru: {
    archiveTag: 'АРХИВ // 2026',
    rankTag: '01 — 05 РЕЙТИНГ',
    heroHtml: 'ТВОЙ<br /><em>ЭКРАННЫЙ</em><br />ИТОГ',
    heroSub: 'Расставь любимые сериалы и фильмы, укажи цифры и открой профиль зрителя и рекомендации.',
    fullNameLabel: 'Имя и Фамилия',
    startBtn: 'Начать',
    stepPrefix: 'ШАГ',
    defaultShow: 'Сериал',
    defaultMovie: 'Фильм',
    defaultEither: 'Сериал / Фильм',
    mediaTitleLabel: 'Название фильма или сериала',
    nextBtn: 'Далее',
    habitsHeading: 'Профиль просмотра',
    habitsSub: 'Выбери привычки, чтобы профиль и подборки совпали с твоим вкусом.',
    habitQ: 'Когда ты смотришь чаще всего?',
    vibeQ: 'Что удерживает тебя у экрана?',
    topicQ: 'Главная интересующая тема',
    generateBtn: 'Открыть итог',
    loadingText: 'Обрабатываем данные и собираем итог...',
    s1Tag: 'ТОП 01 — 05',
    s1Heading: 'Чаще всего просмотренное',
    s1Next: 'Далее: Профиль',
    s2Tag: 'ПРОФИЛЬ ЗРИТЕЛЯ',
    s2Back: 'Назад',
    s2Next: 'Далее: Подборка',
    s3Tag: 'ЧТО ПОСМОТРЕТЬ',
    s3Heading: 'Подобрано для тебя',
    s3Back: 'Назад',
    s3Restart: 'Начать заново',
    episodesUnit: 'серий',
    watchesUnit: 'раз',
    steps: [
      {
        heading: '1. Самый просматриваемый сериал',
        hint: 'Введи название сериала и укажи, сколько серий ты посмотрел.',
        countLabel: 'Сколько серий ты посмотрел?'
      },
      {
        heading: '2. Самый просматриваемый фильм',
        hint: 'Введи название фильма и примерно сколько раз его пересматривал.',
        countLabel: 'Примерно сколько раз смотрел?'
      },
      {
        heading: '3. №3 в твоём списке',
        hint: 'Введи ещё один фильм или сериал из частых просмотров.',
        countLabel: 'Число серий или просмотров'
      },
      {
        heading: '4. №4 в твоём списке',
        hint: 'Добавь следующий проект, чтобы продолжить рейтинг.',
        countLabel: 'Число серий или просмотров'
      },
      {
        heading: '5. №5 в твоём списке',
        hint: 'Введи последний тайтл, чтобы закрыть топ-5.',
        countLabel: 'Число серий или просмотров'
      }
    ],
    habits: [
      { label: 'Поздно ночью', val: 'Поздно ночью' },
      { label: 'Марафон в выходные', val: 'Марафон в выходные' },
      { label: 'В перерывах / за едой', val: 'В перерывах / за едой' },
      { label: 'Ежедневная привычка', val: 'Ежедневная привычка' }
    ],
    vibes: [
      { label: 'Тайна и психология', val: 'Тайна и психология' },
      { label: 'Стратегия и власть', val: 'Стратегия и власть' },
      { label: 'Глубокая драма', val: 'Глубокая драма' },
      { label: 'Юмор и динамика', val: 'Юмор и динамика' }
    ],
    topics: [
      { key: 'Crime & Investigation', label: 'Криминал и расследования' },
      { key: 'Sci-Fi', label: 'Научная фантастика' },
      { key: 'Thriller', label: 'Триллер' },
      { key: 'Action', label: 'Боевик' },
      { key: 'History & Biography', label: 'История и биография' },
      { key: 'Comedy', label: 'Комедия' }
    ],
    profileTitleSuffix: 'Зритель',
    profileBody: ({ firstShow, firstMovie, totalCount, habit, vibe, topic }) =>
      `В начале твоего списка стоят ${firstShow ? `«${firstShow.title}» (${firstShow.count} сер.)` : 'главный сериал'} и ` +
      `${firstMovie ? `«${firstMovie.title}» (${firstMovie.count} раз)` : 'главный фильм'}, а суммарный счётчик достиг ${totalCount}. ` +
      `Сочетание «${habit}» и «${vibe}» показывает, что тебе ближе истории без лишней воды и затяжек. ` +
      `Выбор темы «${topic}» подтверждает, что в твоих просмотрах есть чёткая логика.`,
    catalog: {
      'Crime & Investigation': [
        { title: 'True Detective', kind: 'Сериал', reason: 'Мрачное расследование и плотная атмосфера.' },
        { title: 'Mindhunter', kind: 'Сериал', reason: 'Детальный разбор психологии и ровное напряжение.' },
        { title: 'Se7en', kind: 'Фильм', reason: 'Жёсткий тон, загадка и напряжение до финала.' },
        { title: 'Prisoners', kind: 'Фильм', reason: 'Острый поиск и сильное драматическое давление.' }
      ],
      'Sci-Fi': [
        { title: 'Dark', kind: 'Сериал', reason: 'Сложные временные петли и плотные связи героев.' },
        { title: 'Severance', kind: 'Сериал', reason: 'Своеобразный визуал и цепляющая концепция.' },
        { title: 'Blade Runner 2049', kind: 'Фильм', reason: 'Масштабный кадр и выдержанный мир будущего.' },
        { title: 'Arrival', kind: 'Фильм', reason: 'Вдумчивая фантастика с сильным драматическим центром.' }
      ],
      'Thriller': [
        { title: 'Mr. Robot', kind: 'Сериал', reason: 'Паранойя, высокое напряжение и резкие повороты.' },
        { title: 'Sherlock', kind: 'Сериал', reason: 'Быстрый темп, загадки и точная наблюдательность.' },
        { title: 'Shutter Island', kind: 'Фильм', reason: 'Психологическое давление и непредсказуемый финал.' },
        { title: 'Gone Girl', kind: 'Фильм', reason: 'Выверенные твисты и ровный темп триллера.' }
      ],
      'Action': [
        { title: 'The Boys', kind: 'Сериал', reason: 'Резкий тон, высокий темп и неожиданные ходы.' },
        { title: 'Peaky Blinders', kind: 'Сериал', reason: 'Борьба за влияние, уличный конфликт и чёткий стиль.' },
        { title: 'Mad Max: Fury Road', kind: 'Фильм', reason: 'Непрерывное движение и высокая визуальная скорость.' },
        { title: 'The Dark Knight', kind: 'Фильм', reason: 'Жёсткое противостояние и бодрый сюжетный ритм.' }
      ],
      'History & Biography': [
        { title: 'Chernobyl', kind: 'Сериал', reason: 'Подробная и напряжённая реконструкция реального кризиса.' },
        { title: 'Narcos', kind: 'Сериал', reason: 'Быстрый и жёсткий рассказ на реальных событиях.' },
        { title: 'Oppenheimer', kind: 'Фильм', reason: 'Фокус на тяжёлых решениях и их последствиях.' },
        { title: 'Catch Me If You Can', kind: 'Фильм', reason: 'Лёгкий и быстрый сюжет по мотивам реальных историй.' }
      ],
      'Comedy': [
        { title: 'The Bear', kind: 'Сериал', reason: 'Темп кухни сочетается с острыми сценами.' },
        { title: 'Barry', kind: 'Сериал', reason: 'Чёрный юмор соседствует с растущим напряжением.' },
        { title: 'The Nice Guys', kind: 'Фильм', reason: 'Живые диалоги и непринуждённый комедийный ритм.' },
        { title: 'Knives Out', kind: 'Фильм', reason: 'Продуманный детективный узор и живой темп.' }
      ]
    }
  },

  az: {
    archiveTag: 'ARXİV // 2026',
    rankTag: '01 — 05 SIRALAMA',
    heroHtml: 'SƏNİN<br /><em>EKRAN</em><br />XÜLASƏN',
    heroSub: 'Ən çox baxdığın serial və filmləri sırala, saylarını yaz, profilini və tövsiyələri aç.',
    fullNameLabel: 'Ad və Soyad',
    startBtn: 'Başla',
    stepPrefix: 'ADDIM',
    defaultShow: 'Serial',
    defaultMovie: 'Film',
    defaultEither: 'Serial / Film',
    mediaTitleLabel: 'Film və ya Serial Adı',
    nextBtn: 'Növbəti',
    habitsHeading: 'İzləmə Profili',
    habitsSub: 'Profilin və tövsiyələrin seçiminə uyğun gəlməsi üçün variant seç.',
    habitQ: 'Ən çox nə vaxt baxırsan?',
    vibeQ: 'Səni ekranda saxlayan nədir?',
    topicQ: 'Maraqlandığın mövzu',
    generateBtn: 'Xülasəni Aç',
    loadingText: 'Məlumatlar işlənir və xülasə hazırlanır...',
    s1Tag: 'TOP 01 — 05',
    s1Heading: 'Ən Çox Baxdıqların',
    s1Next: 'Növbəti: Profil',
    s2Tag: 'İZLƏYİCİ PROFİLİ',
    s2Back: 'Geri',
    s2Next: 'Növbəti: Tövsiyələr',
    s3Tag: 'BAXMALI OLDUQLARIN',
    s3Heading: 'Sənə Uyğun Seçimlər',
    s3Back: 'Geri',
    s3Restart: 'Yenidən Başla',
    episodesUnit: 'seriya',
    watchesUnit: 'dəfə',
    steps: [
      {
        heading: '1. Ən çox baxdığın Serial',
        hint: 'Ən çox baxdığın serialın adını və neçə seriya izlədiyini yaz.',
        countLabel: 'Neçə seriya baxmısan?'
      },
      {
        heading: '2. Ən çox baxdığın Film',
        hint: 'Ən çox baxdığın filmin adını və təxmini neçə dəfə baxdığını yaz.',
        countLabel: 'Təxmini neçə dəfə baxmısan?'
      },
      {
        heading: '3. Siyahıda 3-cü yer',
        hint: 'Çox baxdığın növbəti film və ya serialı yaz.',
        countLabel: 'Seriya və ya baxış sayı'
      },
      {
        heading: '4. Siyahıda 4-cü yer',
        hint: 'Sıralamanı davam etdirmək üçün növbəti əsəri yaz.',
        countLabel: 'Seriya və ya baxış sayı'
      },
      {
        heading: '5. Siyahıda 5-ci yer',
        hint: 'İlk beşliyi tamamlamaq üçün son əsəri yaz.',
        countLabel: 'Seriya və ya baxış sayı'
      }
    ],
    habits: [
      { label: 'Gecə gec saatlarda', val: 'Gecə gec saatlarda' },
      { label: 'Həftəsonu marafon', val: 'Həftəsonu marafon' },
      { label: 'Fasilə / yemək vaxtı', val: 'Fasilə / yemək vaxtı' },
      { label: 'Gündəlik vərdiş', val: 'Gündəlik vərdiş' }
    ],
    vibes: [
      { label: 'Sirr və psixologiya', val: 'Sirr və psixologiya' },
      { label: 'Strategiya və güc', val: 'Strategiya və güc' },
      { label: 'Dərin dram', val: 'Dərin dram' },
      { label: 'Yumor və sürət', val: 'Yumor və sürət' }
    ],
    topics: [
      { key: 'Crime & Investigation', label: 'Cinayət və Araşdırma' },
      { key: 'Sci-Fi', label: 'Elmi-Fantastika' },
      { key: 'Thriller', label: 'Triller' },
      { key: 'Action', label: 'Aksiyon' },
      { key: 'History & Biography', label: 'Tarixi və Bioqrafik' },
      { key: 'Comedy', label: 'Komediya' }
    ],
    profileTitleSuffix: 'İzləyicisi',
    profileBody: ({ firstShow, firstMovie, totalCount, habit, vibe, topic }) =>
      `Siyahının önündə ${firstShow ? `"${firstShow.title}" (${firstShow.count} seriya)` : 'seçdiyin serial'} və ` +
      `${firstMovie ? `"${firstMovie.title}" (${firstMovie.count} baxış)` : 'seçdiyin film'} dayanır; qeyd etdiyin ümumi rəqəm ${totalCount}-dır. ` +
      `"${habit}" seçimi ilə "${vibe}" xətti sözü uzatmadan birbaşa əsas mətləbə keçən əsərlərə üstünlük verdiyini göstərir. ` +
      `"${topic}" mövzusuna yönəlməyin seçimlərinin müəyyən xətt üzrə qurulduğunu göstərir.`,
    catalog: {
      'Crime & Investigation': [
        { title: 'True Detective', kind: 'Serial', reason: 'Ağır araşdırma xətti və qapalı atmosferi ilə seçilir.' },
        { title: 'Mindhunter', kind: 'Serial', reason: 'Psixoloji analiz və ardıcıl araşdırma gərginliyi var.' },
        { title: 'Se7en', kind: 'Film', reason: 'Sərt ton, sirr və sona qədər saxlanılan gərginlik verir.' },
        { title: 'Prisoners', kind: 'Film', reason: 'Axtarış xətti ətrafında sıx dram və gərginlik qurur.' }
      ],
      'Sci-Fi': [
        { title: 'Dark', kind: 'Serial', reason: 'Zaman xətləri və sıx bağlılıqları ilə diqqət çəkir.' },
        { title: 'Severance', kind: 'Serial', reason: 'Fərqli vizual quruluş və kəskin ideya təqdim edir.' },
        { title: 'Blade Runner 2049', kind: 'Film', reason: 'Geniş kadrlar və sabit gələcək dünyası yaradır.' },
        { title: 'Arrival', kind: 'Film', reason: 'Düşündürücü yanaşma və aydın dram xətti var.' }
      ],
      'Thriller': [
        { title: 'Mr. Robot', kind: 'Serial', reason: 'Paranoya, gərginlik və kəskin dönüşlər verir.' },
        { title: 'Sherlock', kind: 'Serial', reason: 'Sürətli temp, tapmacalar və diqqətli müşahidə xətti var.' },
        { title: 'Shutter Island', kind: 'Film', reason: 'Psixoloji təzyiq və gözlənilməz sonluqla bitir.' },
        { title: 'Gone Girl', kind: 'Film', reason: 'Hesablanmış dönüşlər və axıcı triller tempi verir.' }
      ],
      'Action': [
        { title: 'The Boys', kind: 'Serial', reason: 'Sərt üslub, yüksək temp və gözlənilməz hadisələr var.' },
        { title: 'Peaky Blinders', kind: 'Serial', reason: 'Güc toqquşmaları, küçə xətti və dəqiq üslubu var.' },
        { title: 'Mad Max: Fury Road', kind: 'Film', reason: 'Fasiləsiz hərəkət və yüksək vizual sürət verir.' },
        { title: 'The Dark Knight', kind: 'Film', reason: 'Gərgin qarşıdurma və sürətli süjet xətti var.' }
      ],
      'History & Biography': [
        { title: 'Chernobyl', kind: 'Serial', reason: 'Real hadisənin detallı və gərgin təsvirini verir.' },
        { title: 'Narcos', kind: 'Serial', reason: 'Real hadisələrə əsaslanan sürətli və sərt xətt qurur.' },
        { title: 'Oppenheimer', kind: 'Film', reason: 'Ağır qərarların arxasındakı təzyiqə yönəlir.' },
        { title: 'Catch Me If You Can', kind: 'Film', reason: 'Real hadisələrdən ilhamlanan axıcı hekayədir.' }
      ],
      'Comedy': [
        { title: 'The Bear', kind: 'Serial', reason: 'Mətbəx sürətini kəskin səhnələrlə birləşdirir.' },
        { title: 'Barry', kind: 'Serial', reason: 'Qara yumor ilə artan gərginliyi bir arada verir.' },
        { title: 'The Nice Guys', kind: 'Film', reason: 'Canlı dialoqlar və rahat komediya axını var.' },
        { title: 'Knives Out', kind: 'Film', reason: 'Düzgün qurulmuş sirr və dinamik temp təqdim edir.' }
      ]
    }
  }
};

/* =========================================================
   3. ŞƏKİL TAPMA VƏ HƏR FİLM/SERİAL ÜÇÜN AFİŞA GENERATORU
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
      <text x="24" y="32" fill="${th.fg}" font-family="Inter, sans-serif" font-size="10" font-weight="bold">${cleanKind}</text>
      <text x="18" y="135" fill="#ffffff" font-family="Inter, sans-serif" font-size="18" font-weight="800">${cleanTitle}</text>
      <line x1="18" y1="216" x2="162" y2="216" stroke="#ffffff" stroke-opacity="0.45"/>
      <text x="18" y="234" fill="#ffffff" fill-opacity="0.8" font-family="Inter, sans-serif" font-size="10">REEL // FRAME</text>
    </svg>
  `.trim();

  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

async function resolveArtwork(title, kind) {
  const fallback = buildPosterDataUrl(title, kind);
  const q = encodeURIComponent(String(title || '').trim());
  if (!q) return fallback;

  try {
    const res = await fetch(`https://api.tvmaze.com/singlesearch/shows?q=${q}`);
    if (res.ok) {
      const json = await res.json();
      const url = json?.image?.medium || json?.image?.original;
      if (url) return url.replace(/^http:\/\//i, 'https://');
    }
  } catch (_) {}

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
   4. SUAL AXINI, DİL DƏYİŞMƏ, TİPLƏMƏ VƏ TÖVSİYƏ
   ========================================================= */
let currentLang = 'en';
let currentStep = 0;
let pickedKind = null;
let pickedPoster = null;
let debounceTimer = null;
let lastGeneratedResult = null;

const state = {
  name: '',
  items: [],
  habit: '',
  vibe: '',
  topic: ''
};

function getDict() {
  return i18n[currentLang] || i18n.en;
}

function getDefaultKindForStep(idx) {
  const d = getDict();
  if (idx === 0) return d.defaultShow;
  if (idx === 1) return d.defaultMovie;
  return d.defaultEither;
}

function renderChoiceGroups() {
  const d = getDict();

  const habitBox = document.getElementById('habit-options');
  habitBox.innerHTML = '';
  d.habits.forEach(opt => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pill' + (state.habit === opt.val ? ' selected' : '');
    btn.dataset.value = opt.val;
    btn.textContent = opt.label;
    btn.onclick = () => {
      habitBox.querySelectorAll('.pill').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      state.habit = opt.val;
    };
    habitBox.appendChild(btn);
  });

  const vibeBox = document.getElementById('vibe-options');
  vibeBox.innerHTML = '';
  d.vibes.forEach(opt => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pill' + (state.vibe === opt.val ? ' selected' : '');
    btn.dataset.value = opt.val;
    btn.textContent = opt.label;
    btn.onclick = () => {
      vibeBox.querySelectorAll('.pill').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      state.vibe = opt.val;
    };
    vibeBox.appendChild(btn);
  });

  const topicBox = document.getElementById('topic-options');
  topicBox.innerHTML = '';
  d.topics.forEach(opt => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pill' + (state.topic === opt.key ? ' selected' : '');
    btn.dataset.value = opt.key;
    btn.textContent = opt.label;
    btn.onclick = () => {
      topicBox.querySelectorAll('.pill').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      state.topic = opt.key;
    };
    topicBox.appendChild(btn);
  });
}

function applyLanguage(lang) {
  currentLang = i18n[lang] ? lang : 'en';
  document.documentElement.lang = currentLang;
  const d = getDict();

  document.querySelectorAll('.lang-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.lang === currentLang);
  });

  document.getElementById('intro-archive-tag').textContent = d.archiveTag;
  document.getElementById('intro-rank-tag').textContent = d.rankTag;
  document.getElementById('hero-title').innerHTML = d.heroHtml;
  document.getElementById('hero-sub').textContent = d.heroSub;
  document.getElementById('fullname-label').textContent = d.fullNameLabel;
  document.getElementById('start-btn').textContent = d.startBtn;

  document.getElementById('media-title-label').textContent = d.mediaTitleLabel;
  document.getElementById('media-next-btn').textContent = d.nextBtn;
  document.getElementById('habits-heading').textContent = d.habitsHeading;
  document.getElementById('habits-sub').textContent = d.habitsSub;
  document.getElementById('habit-q-label').textContent = d.habitQ;
  document.getElementById('vibe-q-label').textContent = d.vibeQ;
  document.getElementById('topic-q-label').textContent = d.topicQ;
  document.getElementById('generate-btn').textContent = d.generateBtn;
  document.getElementById('loading-text').textContent = d.loadingText;

  document.getElementById('s1-tag').textContent = d.s1Tag;
  document.getElementById('s1-heading').textContent = d.s1Heading;
  document.getElementById('s1-next-btn').textContent = d.s1Next;
  document.getElementById('s2-tag').textContent = d.s2Tag;
  document.getElementById('s2-back-btn').textContent = d.s2Back;
  document.getElementById('s2-next-btn').textContent = d.s2Next;
  document.getElementById('s3-tag').textContent = d.s3Tag;
  document.getElementById('s3-heading').textContent = d.s3Heading;
  document.getElementById('s3-back-btn').textContent = d.s3Back;
  document.getElementById('s3-restart-btn').textContent = d.s3Restart;

  const st = d.steps[currentStep] || d.steps[0];
  document.getElementById('step-code').textContent = `${d.stepPrefix} 0${currentStep + 1} / 05`;
  document.getElementById('step-type-tag').textContent = getDefaultKindForStep(currentStep).toUpperCase();
  document.getElementById('media-heading').textContent = st.heading;
  document.getElementById('media-hint').textContent = st.hint;
  document.getElementById('count-question-label').textContent = st.countLabel;

  renderChoiceGroups();

  if (document.getElementById('result-screen').classList.contains('active') && state.items.length > 0) {
    const refreshed = buildProfileAndRecs(state);
    renderResultScreen(refreshed);
  }
}

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

function activateScreen(id) {
  document.querySelectorAll('.card').forEach(c => c.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function renderStep() {
  const d = getDict();
  const st = d.steps[currentStep];
  pickedKind = null;
  pickedPoster = null;

  document.getElementById('step-code').textContent = `${d.stepPrefix} 0${currentStep + 1} / 05`;
  document.getElementById('step-type-tag').textContent = getDefaultKindForStep(currentStep).toUpperCase();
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

document.getElementById('media-title-input').addEventListener('input', (e) => {
  clearTimeout(debounceTimer);
  const query = e.target.value.trim();
  const drop = document.getElementById('search-dropdown');
  const d = getDict();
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
              kind: d.defaultShow,
              year: (row.show.premiered || '').slice(0, 4),
              poster: row.show.image?.medium || buildPosterDataUrl(row.show.name, d.defaultShow)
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
              kind: d.defaultMovie,
              year: (m.releaseDate || '').slice(0, 4),
              poster: m.artworkUrl100
                ? m.artworkUrl100.replace('100x100bb', '240x360bb')
                : buildPosterDataUrl(m.trackName, d.defaultMovie)
            });
          }
        }
      }
    } catch (_) {}

    if (candidates.length === 0) {
      const fk = getDefaultKindForStep(currentStep);
      candidates.push({
        title: query,
        kind: fk,
        year: '',
        poster: buildPosterDataUrl(query, fk)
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

  const kind = pickedKind || getDefaultKindForStep(currentStep);
  const poster = pickedPoster || await resolveArtwork(titleVal, kind);

  state.items.push({
    title: titleVal,
    kind,
    count: countVal,
    poster
  });

  currentStep += 1;
  if (currentStep < 5) {
    renderStep();
  } else {
    document.getElementById('media-form').classList.remove('active');
    document.getElementById('habits-form').classList.add('active');
    document.getElementById('progress-bar').style.width = '100%';
  }
});

function buildProfileAndRecs(userState) {
  const d = getDict();
  const firstShow = userState.items[0];
  const firstMovie = userState.items[1];
  const totalCount = userState.items.reduce((sum, x) => sum + (Number(x.count) || 0), 0);

  const topicObj = d.topics.find(t => t.key === userState.topic) || d.topics[2];
  const localizedTopic = topicObj.label;

  const label = `${localizedTopic} · ${userState.habit}`;
  const title = `${firstShow ? firstShow.title : localizedTopic} ${d.profileTitleSuffix}`;
  const text = d.profileBody({
    firstShow,
    firstMovie,
    totalCount,
    habit: userState.habit,
    vibe: userState.vibe,
    topic: localizedTopic
  });

  const baseRecs = d.catalog[userState.topic] || d.catalog['Thriller'];
  const existingTitles = new Set(userState.items.map(i => i.title.toLowerCase()));
  const filtered = baseRecs.filter(r => !existingTitles.has(r.title.toLowerCase()));
  const recommendations = (filtered.length >= 3 ? filtered : baseRecs).slice(0, 4);

  return { label, title, text, recommendations };
}

document.getElementById('generate-btn').addEventListener('click', async () => {
  if (!state.habit || !state.vibe || !state.topic) return;

  activateScreen('loading-screen');
  const computed = buildProfileAndRecs(state);
  lastGeneratedResult = computed;

  await renderResultScreen(computed);
  activateScreen('result-screen');
});

async function renderResultScreen(resData) {
  const d = getDict();
  document.getElementById('result-user-name').textContent = state.name.toUpperCase();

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

    const unit = idx === 0 ? d.episodesUnit : (idx === 1 ? d.watchesUnit : `${d.episodesUnit} / ${d.watchesUnit}`);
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

  document.getElementById('archetype-label').textContent = resData.label;
  document.getElementById('archetype-title').textContent = resData.title;
  document.getElementById('archetype-text').textContent = resData.text;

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

applyLanguage('en');

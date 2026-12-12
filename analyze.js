export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Yalnız POST sorğusu qəbul edilir' });
  }

  const GROQ_API_KEY = process.env.GROQ_API_KEY;
  const TMDB_API_KEY = process.env.TMDB_API_KEY;

  if (!GROQ_API_KEY || !TMDB_API_KEY) {
    return res.status(500).json({ error: 'Vercel-də API açarları təyin edilməyib!' });
  }

  const { action, query, userData } = req.body;

  try {
    // 1. Film/Serial yazarkən canlı axtarış (Autocomplete)
    if (action === 'search') {
      const tmdbRes = await fetch(
        `https://api.themoviedb.org/3/search/multi?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}&language=tr-TR`
      );
      const data = await tmdbRes.json();
      const results = (data.results || [])
        .filter(item => (item.media_type === 'movie' || item.media_type === 'tv') && item.poster_path)
        .slice(0, 5)
        .map(item => ({
          id: item.id,
          title: item.title || item.name,
          type: item.media_type === 'tv' ? 'Serial' : 'Film',
          year: (item.release_date || item.first_air_date || '').split('-')[0],
          poster: `https://image.tmdb.org/t/p/w342${item.poster_path}`
        }));

      return res.status(200).json({ results });
    }

    // 2. Anket bitdikdə AI Tipləmə və Tövsiyələrin yaradılması
    if (action === 'wrap') {
      const prompt = `
        İstifadəçi: ${userData.name}
        Ən çox izlədiyi Top 5 siyahısı:
        ${userData.items.map((i, idx) => `${idx + 1}. ${i.title} (${i.type}) - ${i.count} ${i.type === 'Serial' ? 'bölüm' : 'dəfə'}`).join('\n')}
        Baxış vərdişi: ${userData.habit}
        Cəlb edən ünsür: ${userData.vibe}
        Seçdiyi janr: ${userData.genre}

        Vəzifən:
        1. Bu istifadəçiyə özəl, yaradıcı və səmimi Azərbaycan dilində "Kino Xarakteri" (tipləmə) yaz. Şablon sözlərdən qaç, birbaşa onun yazdığı filmlərə/seriallara və izləmə sayına istinad et.
        2. Onun zövqünə və seçdiyi janra tam uyğun gələn, siyahısında OLMAYAN 4 ədəd yeni film və ya serial tövsiyə et. Tövsiyə edilən adları TMDB-də tapılması üçün orijinal və ya beynəlxalq (ingilis/türk) adları ilə yaz.

        Cavabı YALNIZ aşağıdakı JSON formatında qaytar (başqa heç nə yazma):
        {
          "archetypeTitle": "Məsələn: Gecə Yarısı Strateqi",
          "archetypeDescription": "3-4 cümləlik unikal analiz...",
          "recommendations": [
            { "searchTitle": "Film/Serialın dəqiq adı", "reason": "1 cümləlik baxma səbəbi (Azərbaycanca)" }
          ]
        }
      `;

      const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${GROQ_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.7,
          response_format: { type: 'json_object' }
        })
      });

      const groqData = await groqRes.json();
      const aiResult = JSON.parse(groqData.choices[0].message.content);

      // AI-nin tövsiyə etdiyi filmlərin posterlərini TMDB-dən çəkirik
      const enrichedRecs = await Promise.all(
        aiResult.recommendations.map(async (rec) => {
          const searchRes = await fetch(
            `https://api.themoviedb.org/3/search/multi?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(rec.searchTitle)}`
          );
          const searchData = await searchRes.json();
          const match = (searchData.results || []).find(r => r.poster_path);
          return {
            title: match ? (match.title || match.name) : rec.searchTitle,
            reason: rec.reason,
            poster: match ? `https://image.tmdb.org/t/p/w342${match.poster_path}` : 'https://via.placeholder.com/342x513?text=Poster+Yoxdur'
          };
        })
      );

      return res.status(200).json({
        archetypeTitle: aiResult.archetypeTitle,
        archetypeDescription: aiResult.archetypeDescription,
        recommendations: enrichedRecs
      });
    }

    return res.status(400).json({ error: 'Yanlış əməliyyat' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server xətası baş verdi' });
  }
}

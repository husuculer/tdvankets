export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Yalnız POST sorğusu qəbul edilir' });
  }

  const GROQ_API_KEY = process.env.GROQ_API_KEY;
  if (!GROQ_API_KEY) {
    return res.status(500).json({ error: 'GROQ_API_KEY təyin edilməyib' });
  }

  const { action, query, userData } = req.body;

  try {
    if (action === 'suggest_titles') {
      const prompt = `
        İstifadəçi "${query}" sözünə uyğun film və ya serial adları axtarır.
        4 ədəd uyğun film və ya serial adı və növünü ("Film" və ya "Serial") JSON kimi qaytar.
        Format:
        {
          "items": [
            { "title": "Ad", "type": "Film", "year": "İl" }
          ]
        }
        Yalnız JSON qaytar.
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
          temperature: 0.4,
          response_format: { type: 'json_object' }
        })
      });

      const groqData = await groqRes.json();
      const parsed = JSON.parse(groqData.choices[0].message.content);
      return res.status(200).json({ items: parsed.items || [] });
    }

    if (action === 'wrap') {
      const prompt = `
        İstifadəçi: ${userData.name}
        Top 5 siyahı:
        ${userData.items.map((i, idx) => `${idx + 1}. ${i.title} (${i.type}) — ${i.count} ${i.type === 'Serial' ? 'bölüm' : 'dəfə'}`).join('\n')}
        Baxış vərdişi: ${userData.habit}
        Cəlb edən ünsür: ${userData.vibe}
        Seçdiyi mövzu: ${userData.genre}

        Vəzifən:
        1. İstifadəçinin yazdığı adlara və rəqəmlərə əsaslanan dəqiq, realistik və birbaşa "Kino Xarakteri" (tipləmə) yaz. Ümumi və boş təriflər yazma.
        2. Seçdiyi mövzuya və siyahısındakı əsərlərə uyğun 4 ədəd film və ya serial tövsiyə et (siyahısında olanları təkrarlama). Hər biri üçün qısa və konkret səbəb yaz.

        Cavabı YALNIZ bu JSON formatında ver:
        {
          "archetypeTitle": "Qısa xarakter adı",
          "archetypeDescription": "3-4 cümləlik konkret analiz",
          "recommendations": [
            { "title": "Əsərin adı", "type": "Film və ya Serial", "reason": "Qısa səbəb" }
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
      return res.status(200).json(aiResult);
    }

    return res.status(400).json({ error: 'Naməlum əməliyyat' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Sorğu zamanı xəta baş verdi' });
  }
}

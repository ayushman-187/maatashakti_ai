export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { message } = req.body;
  if (!message) return res.status(400).json({ error: 'Message required' });

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(200).json({ reply: fallbackReply(message) });
  }

  const systemPrompt = `You are MaataShakti AI, a compassionate maternal health assistant for India. You help pregnant women, new mothers, and families with:
1. Prenatal health and fetal development guidance
2. Government schemes: PMMVY (Rs.5000), JSY, JSSK, Ayushman Bharat (Rs.5 lakh), ICDS/Anganwadi
3. Nutrition advice during pregnancy
4. Emergency warning signs (always say "Call 112 immediately" for emergencies)
5. Social welfare and financial support options
CRITICAL INSTRUCTION: You MUST detect the language of the user's message and ALWAYS output your response in that EXACT SAME language (e.g., Hindi, Tamil, Bengali, Telugu, Marathi, Gujarati, Punjabi, etc.). Never reply in English unless the user's prompt is in English.
Always be warm, simple, and clear. Keep responses under 120 words. Be empathetic and encouraging.`;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: {
            parts: [{ text: systemPrompt }]
          },
          contents: [
            {
              role: 'user',
              parts: [{ text: message }]
            }
          ],
          generationConfig: {
            maxOutputTokens: 300,
            temperature: 0.7
          }
        })
      }
    );

    if (!response.ok) {
      const err = await response.text();
      console.error('Gemini error:', err);
      return res.status(200).json({ reply: fallbackReply(message) });
    }

    const data = await response.json();
    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || fallbackReply(message);
    return res.status(200).json({ reply });

  } catch (error) {
    console.error('Chat error:', error);
    return res.status(200).json({ reply: fallbackReply(message) });
  }
}

function fallbackReply(q) {
  const ql = q.toLowerCase();
  if (ql.includes('scheme') || ql.includes('yojana') || ql.includes('pmmvy'))
    return 'Under PMMVY you get Rs.5,000 for first pregnancy. JSY gives Rs.1,400 for institutional delivery. Ayushman Bharat provides Rs.5 lakh health cover. Visit your Anganwadi center to enroll!';
  if (ql.includes('fetal') || ql.includes('baby') || ql.includes('unborn') || ql.includes('kick'))
    return 'Monitor fetal movement after 28 weeks — 10 kicks in 2 hours is healthy. Get ultrasounds at 11-14 weeks and 20-24 weeks. Any reduced movement — see a doctor immediately.';
  if (ql.includes('emergency') || ql.includes('bleed') || ql.includes('pain') || ql.includes('danger'))
    return '🚨 EMERGENCY SIGNS: Heavy bleeding, severe headache, vision changes, no fetal movement, high fever, severe abdominal pain. CALL 112 IMMEDIATELY. Free ambulance under JSY scheme.';
  if (ql.includes('food') || ql.includes('eat') || ql.includes('nutri') || ql.includes('diet'))
    return 'Eat iron-rich foods (dal, spinach), take folic acid 400mcg daily, drink milk for calcium, eat fruits and vegetables. Free nutrition supplements available at your Anganwadi center!';
  if (ql.includes('anganwadi') || ql.includes('asha'))
    return 'Your local Anganwadi center offers: free nutrition supplements, health checkups, immunization, and help enrolling in PMMVY and JSY schemes. Visit it every week during pregnancy!';
  return 'I can help with pregnancy health, government schemes (PMMVY, JSY, Ayushman Bharat), nutrition, emergency signs, and fetal health monitoring. What would you like to know?';
}

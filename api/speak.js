// MiMa Translator — read-aloud endpoint. Returns audio/wav.
const MODELS = (process.env.GEMINI_TTS_MODELS ||
  'gemini-2.5-flash-preview-tts,gemini-3.1-flash-tts-preview,gemini-3.8-flash-tts,gemini-3.8-flash-lite-tts')
  .split(',').map(s => s.trim()).filter(Boolean);

const HOW = {
  en: 'Read this aloud in clear, natural English at a calm pace:',
  fa: 'Read this aloud in Dari Persian with a natural Kabul accent, standard pronunciation, calm pace:',
  ps: 'Read this aloud in Pashto with a natural Afghan accent, standard pronunciation, calm pace:'
};
const MAX = 2500;

function wav(pcm, rate) {
  const h = Buffer.alloc(44);
  h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVE', 8);
  h.write('fmt ', 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22);
  h.writeUInt32LE(rate, 24); h.writeUInt32LE(rate * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34);
  h.write('data', 36); h.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([h, pcm]);
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: 'Server is missing GEMINI_API_KEY' });
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = {}; } }
  b = b || {};
  const text = String(b.text || '').trim();
  const lang = HOW[b.lang] ? b.lang : 'en';
  if (!text) return res.status(400).json({ error: 'Nothing to read' });
  if (text.length > MAX) return res.status(413).json({ error: `Read-aloud is limited to ${MAX} characters` });

  const body = {
    contents: [{ parts: [{ text: `${HOW[lang]}\n\n${text}` }] }],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: b.voice === 'm' ? 'Charon' : 'Kore' } } }
    }
  };
  let last;
  for (const m of MODELS) {
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, {
        method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify(body)
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { last = j?.error?.message || r.status; if ([400, 401].includes(r.status)) break; continue; }
      const part = (j?.candidates?.[0]?.content?.parts || []).find(p => p.inlineData);
      if (!part) { last = 'no audio'; continue; }
      const rate = Number((part.inlineData.mimeType.match(/rate=(\d+)/) || [])[1] || 24000);
      const out = wav(Buffer.from(part.inlineData.data, 'base64'), rate);
      res.setHeader('content-type', 'audio/wav');
      res.setHeader('cache-control', 'no-store');
      res.status(200).send(out);
      return;
    } catch (e) { last = e.message; }
  }
  res.status(502).json({ error: 'Read-aloud is busy. Please try again in a moment.', detail: String(last || '') });
};
module.exports.config = { maxDuration: 60 };

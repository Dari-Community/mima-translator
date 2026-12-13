// MiMa Translator — translation endpoint (Vercel Node function).
// POST { text, source: 'en'|'fa'|'ps', mode: 'text'|'word', field: {id,name,hint}, keep: [] }
// Returns translations into the two other languages in one call.
// The Gemini key lives only in the GEMINI_API_KEY environment variable.

const MODELS = (process.env.GEMINI_MODELS ||
  'gemini-3-flash-preview,gemini-flash-latest,gemini-3.1-flash-lite,gemini-3.5-flash-lite')
  .split(',').map(s => s.trim()).filter(Boolean);

const LANGS = {
  en: 'English',
  fa: 'Persian (Dari): standard written Persian as used in Afghanistan, in Persian script. Use neutral standard vocabulary every Persian speaker understands; never Iranian colloquial forms (e.g. "میخوام", "اینجوری") and never Iran-only words where a standard or Afghan word exists (e.g. use "شفاخانه" not "بیمارستان" only when the context is Afghan; prefer neutral standard words otherwise)',
  ps: 'Pashto: Afghan standard Pashto in Pashto script'
};
const MAX_CHARS = 12000;

const COMMON = [
  `Translate the meaning, not word by word. It must read as if a native speaker wrote it.`,
  `Keep every idea, claim, number and name. Do not add, explain, summarise, soften or correct anything, even if the source seems wrong.`,
  `Keep paragraph breaks, lists and line structure.`
];

function textPrompt({ source, targets, field, keep }) {
  const special = field && field.id !== 'general';
  const L = [
    `You are a senior human translator between English, Pashto and Dari Persian.`,
    `Source language: ${LANGS[source]}.`,
    `Target languages:`,
    ...targets.map(t => `- "${t}": ${LANGS[t]}`),
    ``,
    ...COMMON
  ];
  if (special) {
    L.push(
      ``,
      `The reader works in: ${field.name}.`,
      `For each target give two versions:`,
      `"field": the way people in this field actually talk and write in Afghanistan. Technical terms they normally say in English are NOT translated: write them as loanwords in the target script (e.g. "I will write the script" -> "من اسکریپت را می‌نویسم"). When translating into English, write such loanwords as the original English term.`,
      `"plain": a complete translation where every word, including technical terms, is translated with native words, as a general dictionary would (e.g. "من متن را می‌نویسم").`,
      field.hint ? `Field notes: ${field.hint}` : '',
      keep && keep.length ? `Terms to keep as loanwords in "field": ${keep.join(', ')}.` : ''
    );
  } else {
    L.push(``, `For each target give one natural translation in "field" and repeat the same text in "plain".`);
    if (keep && keep.length) L.push(`Never translate these terms; keep them as loanwords: ${keep.join(', ')}.`);
  }
  L.push(
    ``,
    `SCRIPT RULE: Dari and Pashto text must never contain Latin (English) letters. Every loanword is spelled in Persian/Pashto script as Afghans write it: deploy -> دیپلوی, server -> سرور, email -> ایمیل, laptop -> لپ‌تاپ, X-ray -> اکس‌ری, Wi-Fi -> وای‌فای. Only digits, URLs, email addresses and code inside backticks may stay as they are.`,
    `Return strict JSON only, no markdown fences: {${targets.map(t => `"${t}": {"field": string, "plain": string}`).join(', ')}}`
  );
  return L.filter(Boolean).join('\n');
}

function wordPrompt({ source, targets, field }) {
  const f = field && field.id !== 'general' ? field.name : null;
  const entry = t => `{"headword": string (the source word exactly as the user typed it, untranslated), "pos": string (part of speech written in ${t === 'en' ? 'English' : 'that target language'}), "pron": string (pronunciation of the headword in simple Latin letters), "senses": [{"meaning": string (short gloss in that target language), "translations": [string] (1-4 real native words in that target language, most common first)}] (1-4 senses, most common first), "field": ${f ? `{"term": string (how people working in ${f} actually say this word in that target language, often an English loanword in target script; empty string if it has no special use in the field), "note": string (one short line in that target language)}` : 'null'}, "example": {"source": string (a short natural sentence with the word in the source language), "target": string (its translation into that target language)}}`;
  return [
    `You are a bilingual lexicographer for English, Pashto and Dari Persian.`,
    `The user looked up ONE word or short term in ${LANGS[source]}. Give its real dictionary meaning for each target language:`,
    ...targets.map(t => `- "${t}": ${LANGS[t]}`),
    `"translations" must be real native words; loanwords only go in "field".`,
    `Dari and Pashto values never contain Latin letters (except "headword", "pron" and "example.source"): spell loanwords in Persian/Pashto script.`,
    `If the input is not a real word, still give your best entry.`,
    `Return strict JSON only, no markdown fences: {${targets.map(t => `"${t}": ENTRY`).join(', ')}} where ENTRY is ${entry('x')}`
  ].join('\n');
}

async function callGemini(model, key, body) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 55000);
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify(body),
      signal: ctrl.signal
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw Object.assign(new Error(j?.error?.message || `HTTP ${r.status}`), { status: r.status });
    const text = (j?.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('').trim();
    if (!text) throw Object.assign(new Error('Empty response'), { status: 502 });
    return text;
  } finally { clearTimeout(timer); }
}

function parseJSON(s) {
  s = s.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
  return JSON.parse(s);
}

module.exports = async function handler(req, res) {
  res.setHeader('cache-control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: 'Server is missing GEMINI_API_KEY' });

  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = {}; } }
  b = b || {};
  const text = String(b.text || '').trim();
  const source = b.source;
  if (!text) return res.status(400).json({ error: 'Nothing to translate' });
  if (text.length > MAX_CHARS) return res.status(413).json({ error: `Text is longer than ${MAX_CHARS} characters` });
  if (!LANGS[source]) return res.status(400).json({ error: 'Unknown source language' });
  const targets = Object.keys(LANGS).filter(l => l !== source);

  const field = b.field && typeof b.field === 'object'
    ? { id: String(b.field.id || 'general').slice(0, 40), name: String(b.field.name || '').slice(0, 80), hint: String(b.field.hint || '').slice(0, 800) }
    : { id: 'general' };
  const keep = Array.isArray(b.keep) ? b.keep.map(s => String(s).slice(0, 60)).filter(Boolean).slice(0, 400) : [];
  const isWord = b.mode === 'word';

  const body = {
    systemInstruction: { parts: [{ text: isWord ? wordPrompt({ source, targets, field }) : textPrompt({ source, targets, field, keep }) }] },
    contents: [{ role: 'user', parts: [{ text }] }],
    generationConfig: { temperature: isWord ? 0.1 : 0.2, maxOutputTokens: isWord ? 4096 : 32768, responseMimeType: 'application/json' }
  };

  let lastErr;
  for (const m of MODELS) {
    try {
      let data = parseJSON(await callGemini(m, key, body));
      if (!targets.every(t => data[t])) throw Object.assign(new Error('Incomplete answer'), { status: 502 });
      const bad = latinIn(data, targets);
      if (bad.length) {
        try {
          const fix = { ...body, contents: [...body.contents, { role: 'model', parts: [{ text: JSON.stringify(data) }] },
            { role: 'user', parts: [{ text: `Your Dari/Pashto text still has English letters: ${bad.join(', ')}. Rewrite each of them in Persian/Pashto script as Afghans spell the loanword, change nothing else, and return the same JSON.` }] }] };
          const fixed = parseJSON(await callGemini(m, key, fix));
          if (targets.every(t => fixed[t]) && latinIn(fixed, targets).length < bad.length) data = fixed;
        } catch {}
      }
      return res.status(200).json({ source, mode: isWord ? 'word' : 'text', result: data });
    } catch (e) {
      lastErr = e;
      if (e instanceof SyntaxError) continue;
      if (![404, 429, 500, 502, 503].includes(e.status) && e.name !== 'AbortError') break;
    }
  }
  res.status(502).json({ error: 'busy', detail: String(lastErr?.message || '') });
};

function latinIn(data, targets) {
  const out = new Set();
  const scan = v => {
    if (typeof v === 'string') {
      const clean = v.replace(/`[^`]*`/g, '').replace(/\bhttps?:\/\/\S+/g, '').replace(/\S+@\S+\.\S+/g, '');
      (clean.match(/[A-Za-z][A-Za-z.\-]+/g) || []).forEach(w => out.add(w));
    } else if (Array.isArray(v)) v.forEach(scan);
    else if (v && typeof v === 'object') for (const k of Object.keys(v)) { if (k !== 'headword' && k !== 'pron' && k !== 'source') scan(v[k]); }
  };
  for (const t of targets) if (t !== 'en') scan(data[t]);
  return [...out].slice(0, 30);
}

module.exports.config = { maxDuration: 60 };

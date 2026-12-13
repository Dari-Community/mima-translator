/* MiMa Translator */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const FIELDS = window.MIMA_FIELDS;
  const icon = window.MIMA_ICONS;
  const store = {
    get(k, d) { try { const v = localStorage.getItem('mima.' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem('mima.' + k, JSON.stringify(v)); } catch {} }
  };

  /* ---------- interface text ---------- */
  const T = {
    en: {
      langName: { en: 'English', fa: 'Dari', ps: 'Pashto' },
      pickTitle: 'What do you do?',
      pickLead: 'MiMa keeps the words your field really uses. You can change this any time.', start: 'Start translating',
      field: 'Field', change: 'Change',
      placeholder: 'Type or paste in English, Dari or Pashto…',
      detected: 'detected', auto: 'Detect automatically', typing: 'Start typing',
      translate: 'Translate', translating: 'Translating…',
      plain: 'Fully translated', share: 'Share image', saved: 'Image saved', copy: 'Copy', copied: 'Copied', listen: 'Listen', stop: 'Stop', loadingAudio: 'Preparing voice…',
      clear: 'Clear', paste: 'Paste',
      word: 'Dictionary', inField: 'In {f}', example: 'Example', meanings: 'Meanings',
      recent: 'Recent', clearRecent: 'Clear history', noRecent: 'Your recent translations will show up here.',
      offline: 'You are offline. Translation needs a connection for now; an offline version is on the way.',
      busy: 'The translator is busy right now. Try again in a moment.', tooLong: 'That is too long. Keep it under 12,000 characters.',
      install: 'Install', keepTitle: 'Words to keep', keepHint: 'Terms MiMa should never translate, separated by commas.', save: 'Save', close: 'Close',
      chars: '{n} characters', by: 'by'
    },
    fa: {
      langName: { en: 'انگلیسی', fa: 'دری', ps: 'پشتو' },
      pickTitle: 'شما در کدام رشته کار می‌کنید؟',
      pickLead: 'میما کلمه‌هایی را که اهل رشتهٔ شما به کار می‌برند نگه می‌دارد. هر وقت خواستید تغییرش دهید.', start: 'شروع ترجمه',
      field: 'رشته', change: 'تغییر',
      placeholder: 'به انگلیسی، دری یا پشتو بنویسید یا پیست کنید…',
      detected: 'تشخیص داده شد', auto: 'تشخیص خودکار', typing: 'شروع به نوشتن کنید',
      translate: 'ترجمه', translating: 'در حال ترجمه…',
      plain: 'ترجمهٔ کامل', share: 'اشتراک تصویر', saved: 'تصویر ذخیره شد', copy: 'کاپی', copied: 'کاپی شد', listen: 'شنیدن', stop: 'توقف', loadingAudio: 'آماده‌سازی صدا…',
      clear: 'پاک کردن', paste: 'پیست',
      word: 'قاموس', inField: 'در {f}', example: 'مثال', meanings: 'معناها',
      recent: 'ترجمه‌های اخیر', clearRecent: 'پاک کردن تاریخچه', noRecent: 'ترجمه‌های اخیر شما این‌جا نمایش داده می‌شود.',
      offline: 'شما آفلاین هستید. فعلاً ترجمه به انترنت نیاز دارد؛ نسخهٔ آفلاین در راه است.',
      busy: 'مترجم فعلاً مصروف است. لحظه‌ای بعد دوباره امتحان کنید.', tooLong: 'متن خیلی طولانی است. کمتر از ۱۲٬۰۰۰ حرف باشد.',
      install: 'نصب', keepTitle: 'کلمه‌هایی که ترجمه نشوند', keepHint: 'اصطلاحاتی که میما هرگز ترجمه نکند، با کامه جدا کنید.', save: 'ذخیره', close: 'بستن',
      chars: '{n} حرف', by: 'از'
    },
    ps: {
      langName: { en: 'انګلیسي', fa: 'دري', ps: 'پښتو' },
      pickTitle: 'تاسو په کوم مسلک کې کار کوئ؟',
      pickLead: 'میما هغه کلمې ساتي چې ستاسو د مسلک خلک یې کاروي. هر وخت یې بدلولی شئ.', start: 'ژباړه پیل کړئ',
      field: 'مسلک', change: 'بدلول',
      placeholder: 'په انګلیسي، دري یا پښتو ولیکئ یا یې پیسټ کړئ…',
      detected: 'وپېژندل شوه', auto: 'په خپله پېژندنه', typing: 'لیکل پیل کړئ',
      translate: 'ژباړه', translating: 'ژباړل کېږي…',
      plain: 'بشپړه ژباړه', share: 'انځور شریکول', saved: 'انځور خوندي شو', copy: 'کاپي', copied: 'کاپي شو', listen: 'اورېدل', stop: 'درول', loadingAudio: 'غږ چمتو کېږي…',
      clear: 'پاکول', paste: 'پیسټ',
      word: 'قاموس', inField: 'په {f} کې', example: 'بېلګه', meanings: 'ماناوې',
      recent: 'وروستۍ ژباړې', clearRecent: 'تاریخچه پاکول', noRecent: 'ستاسو وروستۍ ژباړې به دلته ښکاره شي.',
      offline: 'تاسو آفلاین یاست. اوس مهال ژباړې ته انټرنېټ پکار دی؛ آفلاین نسخه په لاره ده.',
      busy: 'ژباړونکی اوس بوخت دی. یوه شېبه وروسته بیا هڅه وکړئ.', tooLong: 'متن ډېر اوږد دی. له ۱۲٬۰۰۰ تورو کم یې کړئ.',
      install: 'نصبول', keepTitle: 'هغه کلمې چې ونه ژباړل شي', keepHint: 'هغه اصطلاحګانې چې میما یې هېڅکله ونه ژباړي، په کامې یې جلا کړئ.', save: 'ساتل', close: 'بندول',
      chars: '{n} توري', by: 'د'
    }
  };
  const RTL = { en: false, fa: true, ps: true };
  const pageLang = document.documentElement.dataset.ui || 'en';
  const ui = pageLang;
  const t = (k, vars) => { let s = (T[ui] && T[ui][k]) ?? T.en[k]; if (vars) for (const v in vars) s = s.replace('{' + v + '}', vars[v]); return s; };
  const digits = s => ui === 'en' ? String(s) : String(s).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);

  /* ---------- language detection ---------- */
  const PS_LETTERS = /[ټډړښږځڅڼګۍېئ]/g;          // letters Pashto uses and Dari does not (ئ only weakly)
  const PS_STRONG = /[ټډړښږځڅڼګۍې]/g;
  const PS_WORDS = new Set('د په او چې ده دی دي کې ته سره هم زه موږ مونږ دوی ستاسو زما ستا نه وو شو کوي کوم لپاره څخه دغه دا هغه یو دلته هلته ولې څنګه کله وروسته مخکې ښه ډېر لږ ورځ کال'.split(' '));
  const FA_WORDS = new Set('است را می از به که این آن با برای هست بود شد های ها من تو ما شما آنها او نیز هم یک در تا اگر چون ولی اما چه چرا کجا کی همه خیلی خوب روز سال نمی‌ می‌شود کرد کرده باید شده'.split(' '));
  function detect(text) {
    const s = text.trim();
    if (!s) return null;
    const latin = (s.match(/[A-Za-z]/g) || []).length;
    const arabic = (s.match(/[\u0600-\u06FF]/g) || []).length;
    if (latin > arabic) return 'en';
    if (!arabic) return null;
    let ps = (s.match(PS_STRONG) || []).length * 3;
    let fa = 0;
    const words = s.replace(/[.,!?؟،؛:«»"'()\[\]\-]/g, ' ').split(/\s+/).filter(Boolean);
    for (const w of words) {
      if (PS_WORDS.has(w)) ps += 2;
      if (FA_WORDS.has(w)) fa += 2;
      if (/^می[‌ ]?/.test(w) && w.length > 3) fa += 1;          // present-tense prefix
      if (/(ګانې|ګان|ونه|وال|ي)$/.test(w)) ps += 0.3;
      if (/(ها|های|ترین|ام|ایم|اید|اند)$/.test(w)) fa += 0.5;
    }
    if (/ي\b/.test(s) && !/ی/.test(s)) ps += 1;                // Pashto final ي vs Persian ی
    if (/[گک]/.test(s) && !/[ګ]/.test(s)) fa += 0.5;
    return ps > fa ? 'ps' : 'fa';
  }

  /* ---------- state ---------- */
  let fieldId = store.get('field', null);
  let override = null;               // manual source language
  let lastReq = 0;
  let recent = store.get('recent', []);
  let keepExtra = store.get('keep', []);
  const field = () => FIELDS.find(f => f.id === fieldId) || FIELDS[0];

  /* ---------- elements ---------- */
  const el = {
    src: $('#src'), meta: $('#src-meta'), lang: $('#src-lang'), count: $('#src-count'),
    go: $('#go'), out: $('#out'), fieldSel: $('#field-sel'),
    picker: $('#picker'), pickSel: $('#pick-sel'), recentList: $('#recent-list'), offline: $('#offline'),
    keepDlg: $('#keep'), keepArea: $('#keep-area')
  };

  /* ---------- interface language ---------- */
  function applyUI() {
    $$('[data-t]').forEach(n => { n.textContent = t(n.dataset.t); });
    $$('[data-tp]').forEach(n => { n.placeholder = t(n.dataset.tp); });
    $('#ui-sel').value = ui;
    renderPicker(); updateMeta(); renderRecent();
    if (lastResult) render(lastResult);
  }
  // switching interface language opens that language's page and keeps the text
  $('#ui-sel').addEventListener('change', e => {
    const o = e.target.selectedOptions[0]; store.set('ui', o.value);
    const v = el.src.value.trim();
    location.href = o.dataset.href + (v && v.length < 1500 ? '?q=' + encodeURIComponent(v) : '');
  });

  /* ---------- profession: dropdowns ---------- */
  function fillSel(sel) {
    sel.innerHTML = '';
    FIELDS.forEach(f => { const o = document.createElement('option'); o.value = f.id; o.textContent = f.n[ui]; sel.appendChild(o); });
  }
  function setField(id, go) {
    fieldId = id; store.set('field', id);
    el.fieldSel.value = id; $('#field-ico').innerHTML = icon(id);
    if (go && el.src.value.trim()) run();
  }
  function showPickDesc() {
    const f = FIELDS.find(x => x.id === el.pickSel.value) || FIELDS[0];
    $('#pick-desc').textContent = f.d[ui]; $('#pick-ico').innerHTML = icon(f.id);
  }
  function renderPicker() {
    fillSel(el.fieldSel); fillSel(el.pickSel);
    el.fieldSel.value = field().id; el.pickSel.value = fieldId || 'general';
    $('#field-ico').innerHTML = icon(field().id); showPickDesc();
  }
  el.fieldSel.addEventListener('change', () => setField(el.fieldSel.value, true));
  el.pickSel.addEventListener('change', showPickDesc);
  el.picker.addEventListener('close', () => { setField(el.pickSel.value, true); });
  el.picker.addEventListener('cancel', e => e.preventDefault());
  function openPicker() { if (el.picker.showModal) el.picker.showModal(); else el.picker.setAttribute('open', ''); }

  /* ---------- source box ---------- */
  function source() { return override || detect(el.src.value); }
  function updateMeta() {
    const s = el.src.value.trim();
    const d = source();
    el.lang.value = override || '';
    const autoOpt = el.lang.querySelector('option[value=""]');
    autoOpt.textContent = d && !override ? `${t('langName')[d]} · ${t('detected')}` : (s ? t('auto') : t('typing'));
    $$('option[data-l]', el.lang).forEach(o => { o.textContent = t('langName')[o.value]; });
    el.count.textContent = s ? t('chars', { n: digits(s.length.toLocaleString('en')) }) : '';
    el.src.dir = d === 'en' ? 'ltr' : d ? 'rtl' : 'auto';
    el.src.classList.toggle('rtl', d === 'fa' || d === 'ps');
  }
  el.lang.addEventListener('change', () => { override = el.lang.value || null; updateMeta(); if (el.src.value.trim()) run(); });

  let timer;
  el.src.addEventListener('input', () => {
    autosize(); updateMeta();
    clearTimeout(timer);
    const v = el.src.value.trim();
    if (!v) { el.out.innerHTML = ''; lastResult = null; return; }
    if (v.length <= 600) timer = setTimeout(run, 1100);
  });
  el.src.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run(true); } });
  el.go.addEventListener('click', () => run(true));
  el.src.addEventListener('blur', () => { if (lastResult && lastResult.text === el.src.value.trim()) { clearTimeout(saveTimer); remember(lastResult); } });
  $('#clear').addEventListener('click', () => { el.src.value = ''; override = null; el.out.innerHTML = ''; lastResult = null; updateMeta(); autosize(); el.src.focus(); });
  $('#paste').addEventListener('click', async () => {
    try { const s = await navigator.clipboard.readText(); if (s) { el.src.value = s; autosize(); updateMeta(); run(); } } catch { el.src.focus(); }
  });
  $('#listen-src').addEventListener('click', e => speak(el.src.value, source(), e.currentTarget));
  function autosize() { el.src.style.height = 'auto'; el.src.style.height = Math.min(Math.max(el.src.scrollHeight, 150), window.innerHeight * 0.6) + 'px'; }

  /* ---------- translate ---------- */
  const isWord = s => !/\s/.test(s.trim()) && s.trim().length <= 40 && !/[.!?؟،,;]/.test(s.trim().slice(0, -1));
  let lastResult = null;
  let saveTimer;
  async function run(manual) {
    manual = manual === true;
    clearTimeout(timer);
    const text = el.src.value.trim();
    const src = source();
    if (!text || !src) return;
    if (!navigator.onLine) { showNote(t('offline')); return; }
    if (text.length > 12000) { showNote(t('tooLong')); return; }
    const id = ++lastReq;
    const f = field();
    const mode = isWord(text) ? 'word' : 'text';
    el.go.disabled = true; el.go.textContent = t('translating');
    el.out.classList.add('loading');
    try {
      const r = await fetch('/api/translate', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ text, source: src, mode, field: { id: f.id, name: f.n.en, hint: f.hint }, keep: [...f.keep, ...keepExtra] })
      });
      const j = await r.json().catch(() => ({}));
      if (id !== lastReq) return;
      if (!r.ok) throw new Error(r.status === 413 ? t('tooLong') : t('busy'));
      lastResult = { text, src, field: f.id, mode: j.mode, result: j.result };
      render(lastResult);
      clearTimeout(saveTimer);
      if (manual) remember(lastResult); else saveTimer = setTimeout(() => remember(lastResult), 4000);
    } catch (e) {
      if (id === lastReq) showNote(e.message || t('busy'));
    } finally {
      if (id === lastReq) { el.go.disabled = false; el.go.textContent = t('translate'); el.out.classList.remove('loading'); }
    }
  }
  function showNote(msg) { el.out.innerHTML = ''; const p = document.createElement('p'); p.className = 'note'; p.textContent = msg; el.out.appendChild(p); }

  const order = src => ['en', 'fa', 'ps'].filter(l => l !== src);
  function render(r) {
    el.out.innerHTML = '';
    const fName = (FIELDS.find(f => f.id === r.field) || FIELDS[0]).n[ui];
    const special = r.field !== 'general';
    for (const lang of order(r.src)) {
      const d = r.result[lang]; if (!d) continue;
      const card = document.createElement('article');
      card.className = 'res'; card.lang = lang === 'fa' ? 'fa-AF' : lang === 'ps' ? 'ps-AF' : 'en';
      const tdir = RTL[lang] ? 'rtl' : 'ltr';
      const head = `<header class="res-head"><span class="res-lang">${esc(t('langName')[lang])}</span><span class="res-tools"></span></header>`;
      if (r.mode === 'word') {
        const senses = (d.senses || []).map((s, i) => `<li><span class="n">${digits(i + 1)}</span><div><b dir="${tdir}">${esc((s.translations || []).join(lang === 'en' ? ', ' : '، '))}</b><small dir="${tdir}">${esc(s.meaning || '')}</small></div></li>`).join('');
        const fl = d.field && d.field.term ? `<div class="entry-field"><span class="line-ico">${icon(r.field)}</span><span class="tag">${esc(t('inField', { f: fName }))}</span><b dir="${tdir}">${esc(d.field.term)}</b>${d.field.note ? `<small dir="${tdir}">${esc(d.field.note)}</small>` : ''}</div>` : '';
        const ex = d.example && d.example.target ? `<div class="entry-ex"><span class="tag">${esc(t('example'))}</span><p dir="${RTL[r.src] ? 'rtl' : 'ltr'}">${esc(d.example.source || '')}</p><p dir="${tdir}" class="ex-t">${esc(d.example.target)}</p></div>` : '';
        card.innerHTML = `${head}<div class="entry"><div class="entry-hw"><span dir="${RTL[r.src] ? 'rtl' : 'ltr'}">${esc(r.text)}</span>${d.pron ? `<em>/${esc(d.pron)}/</em>` : ''}${d.pos ? `<span class="pos" dir="${tdir}">${esc(d.pos)}</span>` : ''}</div><div class="senses-head"><span class="line-ico">${icon('plain')}</span><span class="tag">${esc(t('meanings'))}</span></div><ol class="senses">${senses}</ol>${fl}${ex}</div>`;
        card.dataset.say = (d.senses && d.senses[0] && d.senses[0].translations || []).join('، ');
      } else {
        const showPlain = special && d.plain && norm(d.plain) !== norm(d.field);
        card.innerHTML = `${head}<div class="line main"><span class="line-ico" title="${esc(fName)}">${icon(r.field)}</span><p class="res-main" dir="${tdir}"></p></div>${showPlain ? `<div class="line plain"><span class="line-ico" title="${esc(t('plain'))}">${icon('plain')}</span><div><span class="tag">${esc(t('plain'))}</span><p dir="${tdir}"></p></div></div>` : ''}`;
        $('.res-main', card).textContent = d.field;
        if (showPlain) $('.line.plain p', card).textContent = d.plain;
        card.dataset.say = d.field;
      }
      const tools = $('.res-tools', card);
      tools.append(btn('listen', () => speak(card.dataset.say, lang, tools.firstChild)), btn('copy', b => copy(r.mode === 'word' ? card.dataset.say : d.field, b)), btn('share', b => shareImage(b)));
      el.out.appendChild(card);
    }
    if (el.out.children.length) {
      const bar = document.createElement('div'); bar.className = 'out-bar';
      const sb = document.createElement('button'); sb.type = 'button'; sb.className = 'share-btn';
      sb.innerHTML = ICON.share + `<span>${esc(t('share'))}</span>`;
      sb.addEventListener('click', () => shareImage(sb));
      bar.appendChild(sb); el.out.appendChild(bar);
    }
  }
  const norm = s => String(s || '').replace(/[\s\u200c.،,]/g, '');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function btn(key, fn) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'tool'; b.dataset.k = key;
    b.innerHTML = ICON[key === 'listen' ? 'play' : key];
    b.setAttribute('aria-label', t(key)); b.title = t(key);
    b.addEventListener('click', () => fn(b)); return b;
  }
  async function copy(s, b) {
    try { await navigator.clipboard.writeText(s); } catch { const a = document.createElement('textarea'); a.value = s; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); }
    b.classList.add('done'); b.title = t('copied'); setTimeout(() => { b.classList.remove('done'); b.title = t('copy'); }, 1400);
  }

  /* ---------- read aloud (Gemini voice) ---------- */
  const ICON = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    stop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="1.5"/></svg>',
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'
  };
  ICON.share = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M8 8l4-4 4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';

  /* ---------- share as image ---------- */
  async function shareImage(b) {
    const r = lastResult; if (!r) return;
    try { await document.fonts.ready; await Promise.all(['400 20px "Alegreya Sans"', '700 20px Alegreya', '400 20px "Noto Naskh"'].map(f => document.fonts.load(f, 'aاب'))); } catch {}
    const W = 1080, P = 80, IW = W - P * 2, S = 2;
    const C = { paper: '#f6f4ef', card: '#ffffff', ink: '#1d2430', ink2: '#58606b', ink3: '#8a909a', rule: '#e2dfd7', acc: '#2c4a96', sf: '#d39a2c' };
    const fam = l => RTL[l] ? '"Noto Naskh", Tahoma, serif' : '"Alegreya Sans", sans-serif';
    const mono = '"Alegreya Sans", sans-serif';
    const m = document.createElement('canvas').getContext('2d');
    const wrap = (txt, font, rtl) => {
      m.font = font; m.direction = rtl ? 'rtl' : 'ltr';
      const out = [];
      for (const para of String(txt).split(/\n+/)) {
        let line = '';
        for (const w of para.split(/\s+/).filter(Boolean)) {
          const tst = line ? line + ' ' + w : w;
          if (m.measureText(tst).width > IW - 40 && line) { out.push(line); line = w; } else line = tst;
        }
        if (line) out.push(line);
      }
      return out.slice(0, 18);
    };
    const fName = (FIELDS.find(f => f.id === r.field) || FIELDS[0]).n[ui];
    // blocks: source + targets
    const blocks = [];
    const srcFont = `400 34px ${fam(r.src)}`;
    blocks.push({ lang: r.src, label: t('langName')[r.src], lines: wrap(r.text, srcFont, RTL[r.src]), font: srcFont, lh: RTL[r.src] ? 62 : 48, col: C.ink2, src: true });
    for (const l of order(r.src)) {
      const d = r.result[l]; if (!d) continue;
      let main, plain = '';
      if (r.mode === 'word') {
        main = (d.senses || []).slice(0, 3).map(x => (x.translations || []).join(l === 'en' ? ', ' : '، ')).join(l === 'en' ? '; ' : '؛ ');
        if (d.field && d.field.term) plain = fName + ': ' + d.field.term;
      } else { main = d.field; if (r.field !== 'general' && d.plain && norm(d.plain) !== norm(d.field)) plain = d.plain; }
      const mf = `500 42px ${fam(l)}`, pf = `400 28px ${fam(l)}`;
      blocks.push({ lang: l, label: t('langName')[l], lines: wrap(main, mf, RTL[l]), font: mf, lh: RTL[l] ? 72 : 58, col: C.ink,
        plain: plain ? wrap(plain, pf, RTL[l]) : null, pfont: pf, plh: RTL[l] ? 50 : 40 });
    }
    let H = P + 60 + 40;
    const bh = bl => 80 + bl.lines.length * bl.lh + (bl.plain ? 64 + bl.plain.length * bl.plh : 0) + 20;
    for (const bl of blocks) H += bh(bl) + 24;
    H += 70 + P;
    const cv = document.createElement('canvas'); cv.width = W * S; cv.height = H * S;
    const c = cv.getContext('2d'); c.scale(S, S);
    c.fillStyle = C.paper; c.fillRect(0, 0, W, H);
    // header
    let y = P;
    c.fillStyle = C.acc; c.beginPath(); (c.roundRect ? c.roundRect(P, y, 44, 44, 12) : c.rect(P, y, 44, 44)); c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = 3.5; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath();
    c.moveTo(P + 11, y + 31); c.lineTo(P + 11, y + 14); c.lineTo(P + 22, y + 25); c.lineTo(P + 33, y + 14); c.lineTo(P + 33, y + 31); c.stroke();
    c.fillStyle = C.sf; c.beginPath(); c.arc(P + 22, y + 35, 2.6, 0, 7); c.fill();
    c.fillStyle = C.ink; c.font = '700 34px Alegreya, serif'; c.textBaseline = 'middle'; c.direction = 'ltr'; c.textAlign = 'left';
    c.fillText('MiMa', P + 60, y + 22);
    const mw = c.measureText('MiMa ').width;
    c.font = `400 30px "Alegreya Sans", sans-serif`; c.fillStyle = C.ink2; c.fillText('Translator', P + 60 + mw, y + 23);
    c.font = `500 24px ${RTL[ui] ? '"Noto Naskh", serif' : '"Alegreya Sans", sans-serif'}`; c.fillStyle = C.ink2; c.textAlign = 'right';
    c.fillText(fName, W - P, y + 22);
    y += 68; c.fillStyle = C.rule; c.fillRect(P, y, IW, 2); y += 40;
    const line = (txt, font, color, rtl, yy, x0 = P + 20, x1 = W - P - 20) => {
      c.font = font; c.fillStyle = color; c.direction = rtl ? 'rtl' : 'ltr'; c.textAlign = rtl ? 'right' : 'left';
      c.fillText(txt, rtl ? x1 : x0, yy);
    };
    for (const bl of blocks) {
      const rtl = !!RTL[bl.lang];
      const h = bh(bl);
      if (!bl.src) { c.fillStyle = C.card; c.strokeStyle = C.rule; c.lineWidth = 1.5; c.beginPath(); (c.roundRect ? c.roundRect(P, y, IW, h, 14) : c.rect(P, y, IW, h)); c.fill(); c.stroke(); }
      c.textBaseline = 'middle';
      line(bl.label, `700 22px ${RTL[ui] ? '"Noto Naskh", serif' : mono}`, bl.src ? C.ink3 : C.acc, RTL[ui], y + 38);
      let yy = y + 80 + bl.lh / 2 - 6;
      for (const ln of bl.lines) { line(ln, bl.font, bl.col, rtl, yy); yy += bl.lh; }
      if (bl.plain) {
        yy += 4 - bl.lh / 2; c.strokeStyle = C.rule; c.setLineDash([5, 5]); c.beginPath(); c.moveTo(P + 20, yy); c.lineTo(W - P - 20, yy); c.stroke(); c.setLineDash([]);
        yy += 28; line(t('plain'), `500 19px ${RTL[ui] ? '"Noto Naskh", serif' : mono}`, C.ink3, RTL[ui], yy); yy += 14 + bl.plh / 2;
        for (const ln of bl.plain) { line(ln, bl.pfont, C.ink2, rtl, yy); yy += bl.plh; }
      }
      y += h + 24;
    }
    y += 20; c.fillStyle = C.rule; c.fillRect(P, y, IW, 1.5); y += 40;
    c.direction = 'ltr'; c.textAlign = 'left'; c.font = `500 22px ${mono}`; c.fillStyle = C.ink3;
    c.fillText(location.host || 'mima-translator.vercel.app', P, y);
    c.textAlign = 'right'; c.font = '500 22px "Alegreya Sans", sans-serif'; c.fillText('Dari Community', W - P, y);
    const blob = await new Promise(res => cv.toBlob(res, 'image/png'));
    if (!blob) return;
    const name = 'mima-translation-' + new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-') + '.png';
    const file = new File([blob], name, { type: 'image/png' });
    const touch = matchMedia('(pointer: coarse)').matches;
    if (touch && navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: 'MiMa Translator' }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
    }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    if (b) { b.classList.add('done'); setTimeout(() => b.classList.remove('done'), 1400); }
  }
  window.__mimaShare = shareImage;

  const audioCache = new Map();
  let player = null, playingBtn = null;
  function stopAudio() { if (player) { player.pause(); player = null; } if (playingBtn) { playingBtn.innerHTML = ICON.play; playingBtn.classList.remove('busy', 'live'); playingBtn = null; } }
  async function speak(text, lang, b) {
    text = String(text || '').trim();
    if (!text || !lang) return;
    if (playingBtn === b) { stopAudio(); return; }
    stopAudio();
    playingBtn = b; b.classList.add('busy'); b.title = t('loadingAudio');
    const k = lang + '|' + text.slice(0, 2500);
    try {
      let url = audioCache.get(k);
      if (!url) {
        const r = await fetch('/api/speak', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ text: text.slice(0, 2500), lang }) });
        if (!r.ok) throw new Error();
        url = URL.createObjectURL(await r.blob());
        audioCache.set(k, url);
      }
      if (playingBtn !== b) return;
      player = new Audio(url);
      b.classList.remove('busy'); b.classList.add('live'); b.innerHTML = ICON.stop; b.title = t('stop');
      player.onended = stopAudio;
      await player.play();
    } catch {
      stopAudio(); b.title = t('busy');
    }
  }

  /* ---------- recent ---------- */
  function remember(r) {
    const k = x => x.text.replace(/\s+/g, ' ').trim().toLowerCase();
    const a = k(r);
    // drop older entries that are the same text, or an earlier/later stage of the same sentence
    recent = [r, ...recent.filter(x => { const b = k(x); return !(b === a || a.startsWith(b) || b.startsWith(a)); })].slice(0, 12);
    store.set('recent', recent); renderRecent();
  }
  function renderRecent() {
    el.recentList.innerHTML = '';
    if (!recent.length) { const li = document.createElement('li'); li.className = 'empty'; li.textContent = t('noRecent'); el.recentList.appendChild(li); return; }
    recent.forEach(r => {
      const li = document.createElement('li'); const b = document.createElement('button'); b.type = 'button';
      const first = order(r.src)[0]; const d = r.result[first] || {};
      const out = r.mode === 'word' ? ((d.senses && d.senses[0] && d.senses[0].translations) || []).join('، ') : d.field;
      b.innerHTML = `<span class="r-src" dir="auto"></span><span class="r-out" dir="auto"></span>`;
      $('.r-src', b).textContent = r.text.length > 90 ? r.text.slice(0, 90) + '…' : r.text;
      $('.r-out', b).textContent = (out || '').length > 90 ? out.slice(0, 90) + '…' : out || '';
      b.addEventListener('click', () => { el.src.value = r.text; override = null; autosize(); updateMeta(); lastResult = r; render(r); window.scrollTo({ top: 0, behavior: 'smooth' }); });
      li.appendChild(b); el.recentList.appendChild(li);
    });
  }
  $('#recent-clear').addEventListener('click', () => { recent = []; store.set('recent', recent); renderRecent(); });

  /* ---------- custom keep list ---------- */
  $('#keep-btn').addEventListener('click', () => { el.keepArea.value = keepExtra.join(', '); el.keepDlg.showModal ? el.keepDlg.showModal() : el.keepDlg.setAttribute('open', ''); });
  $('#keep-save').addEventListener('click', () => { keepExtra = el.keepArea.value.split(/[,،\n]/).map(s => s.trim()).filter(Boolean).slice(0, 200); store.set('keep', keepExtra); el.keepDlg.close(); if (el.src.value.trim()) run(); });
  $('#keep-cancel').addEventListener('click', () => el.keepDlg.close());

  /* ---------- offline + install ---------- */
  const net = () => { el.offline.hidden = navigator.onLine; };
  addEventListener('online', net); addEventListener('offline', net); net();
  let deferred = null; const inst = $('#install');
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; inst.hidden = false; });
  inst.addEventListener('click', async () => { if (!deferred) return; deferred.prompt(); await deferred.userChoice; deferred = null; inst.hidden = true; });
  if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));

  /* ---------- start ---------- */
  const q = new URLSearchParams(location.search).get('q');
  if (q) { el.src.value = q; }
  applyUI(); autosize();
  if (!fieldId) setTimeout(openPicker, 350);
  else if (q) run();
})();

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
      pickLead: 'MiMa translates the way people in your line of work actually speak. Pick one; you can change it any time.',
      field: 'Field', change: 'Change',
      placeholder: 'Type or paste in English, Dari or Pashto…',
      detected: 'detected', auto: 'Detect automatically', typing: 'Start typing',
      translate: 'Translate', translating: 'Translating…',
      plain: 'Fully translated', copy: 'Copy', copied: 'Copied', listen: 'Listen', stop: 'Stop', loadingAudio: 'Preparing voice…',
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
      pickLead: 'میما همان‌طور ترجمه می‌کند که اهل رشتهٔ شما واقعاً صحبت می‌کنند. یکی را انتخاب کنید؛ هر وقت خواستید می‌توانید تغییرش دهید.',
      field: 'رشته', change: 'تغییر',
      placeholder: 'به انگلیسی، دری یا پشتو بنویسید یا پیست کنید…',
      detected: 'تشخیص داده شد', auto: 'تشخیص خودکار', typing: 'شروع به نوشتن کنید',
      translate: 'ترجمه', translating: 'در حال ترجمه…',
      plain: 'ترجمهٔ کامل', copy: 'کاپی', copied: 'کاپی شد', listen: 'شنیدن', stop: 'توقف', loadingAudio: 'آماده‌سازی صدا…',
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
      pickLead: 'میما هغسې ژباړه کوي لکه ستاسو د مسلک خلک چې په رښتیا خبرې کوي. یو یې وټاکئ؛ هر وخت یې بدلولی شئ.',
      field: 'مسلک', change: 'بدلول',
      placeholder: 'په انګلیسي، دري یا پښتو ولیکئ یا یې پیسټ کړئ…',
      detected: 'وپېژندل شوه', auto: 'په خپله پېژندنه', typing: 'لیکل پیل کړئ',
      translate: 'ژباړه', translating: 'ژباړل کېږي…',
      plain: 'بشپړه ژباړه', copy: 'کاپي', copied: 'کاپي شو', listen: 'اورېدل', stop: 'درول', loadingAudio: 'غږ چمتو کېږي…',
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
    go: $('#go'), out: $('#out'), fieldName: $('#field-name'), fieldBtn: $('#field-btn'),
    picker: $('#picker'), pickList: $('#pick-list'), recentList: $('#recent-list'), offline: $('#offline'),
    keepDlg: $('#keep'), keepArea: $('#keep-area')
  };

  /* ---------- interface language ---------- */
  function applyUI() {
    $$('[data-t]').forEach(n => { n.textContent = t(n.dataset.t); });
    $$('[data-tp]').forEach(n => { n.placeholder = t(n.dataset.tp); });
    $$('.ui-switch a').forEach(a => { if (a.dataset.ui === ui) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    el.fieldName.textContent = field().n[ui];
    $('#field-ico').innerHTML = icon(field().id);
    renderPicker(); updateMeta(); renderRecent();
    if (lastResult) render(lastResult);
  }
  // switching interface language opens that language's page and keeps the text
  $$('.ui-switch a').forEach(a => a.addEventListener('click', e => {
    store.set('ui', a.dataset.ui);
    const v = el.src.value.trim();
    if (v && v.length < 1500) { e.preventDefault(); location.href = a.getAttribute('href') + '?q=' + encodeURIComponent(v); }
  }));

  /* ---------- profession picker ---------- */
  function renderPicker() {
    el.pickList.innerHTML = '';
    FIELDS.forEach((f, i) => {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pick' + (f.id === fieldId ? ' on' : '');
      b.innerHTML = `<span class="pick-no">${digits(String(i + 1).padStart(2, '0'))}</span><span class="pick-ico">${icon(f.id)}</span><span class="pick-name"></span><span class="pick-desc"></span>`;
      b.querySelector('.pick-name').textContent = f.n[ui];
      b.querySelector('.pick-desc').textContent = f.d[ui];
      b.addEventListener('click', () => {
        fieldId = f.id; store.set('field', fieldId);
        el.fieldName.textContent = f.n[ui];
        $('#field-ico').innerHTML = icon(f.id);
        closePicker();
        if (el.src.value.trim()) run();
      });
      li.appendChild(b); el.pickList.appendChild(li);
    });
  }
  function openPicker() { el.picker.hidden = false; document.body.classList.add('locked'); setTimeout(() => ($('.pick.on', el.picker) || $('.pick', el.picker)).focus(), 30); }
  function closePicker() { if (!fieldId) return; el.picker.hidden = true; document.body.classList.remove('locked'); el.src.focus({ preventScroll: true }); }
  el.fieldBtn.addEventListener('click', openPicker);
  $('#pick-close').addEventListener('click', closePicker);
  el.picker.addEventListener('keydown', e => { if (e.key === 'Escape') closePicker(); });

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
  el.src.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run(); } });
  el.go.addEventListener('click', run);
  $('#clear').addEventListener('click', () => { el.src.value = ''; override = null; el.out.innerHTML = ''; lastResult = null; updateMeta(); autosize(); el.src.focus(); });
  $('#paste').addEventListener('click', async () => {
    try { const s = await navigator.clipboard.readText(); if (s) { el.src.value = s; autosize(); updateMeta(); run(); } } catch { el.src.focus(); }
  });
  $('#listen-src').addEventListener('click', e => speak(el.src.value, source(), e.currentTarget));
  function autosize() { el.src.style.height = 'auto'; el.src.style.height = Math.min(Math.max(el.src.scrollHeight, 150), window.innerHeight * 0.6) + 'px'; }

  /* ---------- translate ---------- */
  const isWord = s => !/\s/.test(s.trim()) && s.trim().length <= 40 && !/[.!?؟،,;]/.test(s.trim().slice(0, -1));
  let lastResult = null;
  async function run() {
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
      remember(lastResult);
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
      tools.append(btn('listen', () => speak(card.dataset.say, lang, tools.firstChild)), btn('copy', b => copy(r.mode === 'word' ? card.dataset.say : d.field, b)));
      el.out.appendChild(card);
    }
  }
  const norm = s => String(s || '').replace(/[\s\u200c.،,]/g, '');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function btn(key, fn) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'tool'; b.dataset.k = key;
    b.innerHTML = key === 'listen' ? ICON.play : ICON.copy;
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
    recent = [r, ...recent.filter(x => !(x.text === r.text && x.field === r.field))].slice(0, 12);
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
  if (!fieldId) { el.picker.hidden = false; document.body.classList.add('locked'); $('#pick-close').hidden = true; }
  else if (q) run();
  el.pickList.addEventListener('click', () => { $('#pick-close').hidden = false; });
})();

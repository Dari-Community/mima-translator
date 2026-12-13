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
      pickLead: 'MiMa keeps the words your field really uses. You can change this any time.', start: 'Continue',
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
      pull: 'Pull for light', pullDark: 'Pull for dark', themeLabel: 'Switch dark or light mode',
      youAre: 'You are translating as', choose: 'Choose your field', changeField: 'Change field',
      dcProject: 'MiMa Translator is a Dari Community project.',
      install: 'Download', installTitle: 'Add MiMa to your home screen', installOffline: 'Once added, MiMa opens like an app, even without internet.', installed: 'MiMa is installed',
      bannerText: 'Add MiMa Translator to your home screen.', bannerBtn: 'Add', later: 'Later', shareHere: 'Share button',
      profileBtn: 'Download home screen profile', profileHint: 'Another way (no Share menu): download a small profile, then open Settings, tap “Profile Downloaded” and Install. The icon is added to your home screen. It only adds a shortcut and changes no settings.',
      stepsIOS: ['In Safari, tap the Share button (the square with an arrow pointing up).', 'Choose “Add to Home Screen”.', 'Tap “Add” at the top.'],
      stepsIOSOther: ['Open this page in Safari; on iPhone only Safari can add it.', 'Tap Share and choose “Add to Home Screen”.'],
      stepsOther: ['Open the browser menu (⋮).', 'Choose “Install app” or “Add to Home screen”.'],
      keepTitle: 'Words to keep', keepHint: 'Terms MiMa should never translate, separated by commas.', save: 'Save', close: 'Close',
      chars: '{n} characters', by: 'by'
    },
    fa: {
      langName: { en: 'انگلیسی', fa: 'دری', ps: 'پشتو' },
      pickTitle: 'شما در کدام رشته کار می‌کنید؟',
      pickLead: 'میما کلمه‌هایی را که اهل رشتهٔ شما به کار می‌برند نگه می‌دارد. هر وقت خواستید تغییرش دهید.', start: 'ادامه',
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
      pull: 'بکشید: روشن', pullDark: 'بکشید: تاریک', themeLabel: 'تغییر حالت تاریک و روشن',
      youAre: 'شما ترجمه می‌کنید به عنوان', choose: 'رشتهٔ خود را انتخاب کنید', changeField: 'تغییر رشته',
      dcProject: 'مترجم میما یک پروژهٔ دري کمیونټي است.',
      install: 'دانلود', installTitle: 'میما را به صفحهٔ اصلی اضافه کنید', installOffline: 'بعد از اضافه کردن، میما مثل یک اپ باز می‌شود، حتی بدون انترنت.', installed: 'میما نصب شد',
      bannerText: 'مترجم میما را به صفحهٔ اصلی موبایل خود اضافه کنید.', bannerBtn: 'اضافه کن', later: 'بعداً', shareHere: 'دکمهٔ اشتراک‌گذاری',
      profileBtn: 'دانلود پروفایل صفحهٔ اصلی', profileHint: 'راه دوم (بدون منوی اشتراک‌گذاری): یک پروفایل کوچک دانلود کنید، بعد در Settings روی «Profile Downloaded» بزنید و Install کنید. آیکن خودش به صفحهٔ اصلی اضافه می‌شود. این پروفایل فقط یک میان‌بر می‌سازد و هیچ تنظیمی را تغییر نمی‌دهد.',
      stepsIOS: ['در سفاری، دکمهٔ «اشتراک‌گذاری» (مربع با تیر رو به بالا) را بزنید.', 'گزینهٔ «Add to Home Screen» را انتخاب کنید.', 'در بالا «Add» را بزنید.'],
      stepsIOSOther: ['این صفحه را در سفاری باز کنید؛ در آیفون فقط سفاری می‌تواند آن را اضافه کند.', 'دکمهٔ «اشتراک‌گذاری» را بزنید و «Add to Home Screen» را انتخاب کنید.'],
      stepsOther: ['منوی مرورگر (⋮) را باز کنید.', 'گزینهٔ «Install app» یا «Add to Home screen» را انتخاب کنید.'],
      keepTitle: 'کلمه‌هایی که ترجمه نشوند', keepHint: 'اصطلاحاتی که میما هرگز ترجمه نکند، با کامه جدا کنید.', save: 'ذخیره', close: 'بستن',
      chars: '{n} حرف', by: 'از'
    },
    ps: {
      langName: { en: 'انګلیسي', fa: 'دري', ps: 'پښتو' },
      pickTitle: 'تاسو په کوم مسلک کې کار کوئ؟',
      pickLead: 'میما هغه کلمې ساتي چې ستاسو د مسلک خلک یې کاروي. هر وخت یې بدلولی شئ.', start: 'دوام',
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
      pull: 'کش یې کړئ: رڼا', pullDark: 'کش یې کړئ: تیاره', themeLabel: 'د تیاره او رڼا حالت بدلول',
      youAre: 'تاسو ژباړه کوئ د دې مسلک له مخې', choose: 'خپل مسلک وټاکئ', changeField: 'مسلک بدلول',
      dcProject: 'میما ژباړونکی د دري کمیونټي یوه پروژه ده.',
      install: 'ډاونلوډ', installTitle: 'میما خپلې کور پاڼې ته ورزیات کړئ', installOffline: 'له ورزیاتولو وروسته، میما د اپ په څېر پرانیستل کېږي، حتی پرته له انټرنېټه.', installed: 'میما نصب شو',
      bannerText: 'میما ژباړونکی د خپل موبایل کور پاڼې ته ورزیات کړئ.', bannerBtn: 'ورزیات یې کړه', later: 'وروسته', shareHere: 'د Share تڼۍ',
      profileBtn: 'د کور پاڼې پروفایل ډاونلوډ', profileHint: 'دویمه لاره (پرته له Share مینو): یو کوچنی پروفایل ډاونلوډ کړئ، بیا په Settings کې «Profile Downloaded» کېکاږئ او Install یې کړئ. آیکن پخپله کور پاڼې ته ورزیاتېږي. دا پروفایل یوازې یو شارټ‌کټ جوړوي او هیڅ تنظیم نه بدلوي.',
      stepsIOS: ['په سفاري کې د «Share» تڼۍ (مربع د پورته غشي سره) کېکاږئ.', '«Add to Home Screen» وټاکئ.', 'په سر کې «Add» کېکاږئ.'],
      stepsIOSOther: ['دا پاڼه په سفاري کې پرانیزئ؛ په آیفون کې یوازې سفاري کولی شي ورزیاته یې کړي.', 'د «Share» تڼۍ کېکاږئ او «Add to Home Screen» وټاکئ.'],
      stepsOther: ['د براوزر مینو (⋮) پرانیزئ.', '«Install app» یا «Add to Home screen» وټاکئ.'],
      keepTitle: 'هغه کلمې چې ونه ژباړل شي', keepHint: 'هغه اصطلاحګانې چې میما یې هېڅکله ونه ژباړي، په کامې یې جلا کړئ.', save: 'ساتل', close: 'بندول',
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
    go: $('#go'), out: $('#out'),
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

  /* ---------- profession: popup with a dropdown ---------- */
  function fillSel(sel) {
    sel.innerHTML = '';
    FIELDS.forEach(f => { const o = document.createElement('option'); o.value = f.id; o.textContent = f.n[ui]; sel.appendChild(o); });
  }
  function paintChip() { const f = field(); $('#field-ico').innerHTML = icon(f.id); $('#field-name').textContent = f.n[ui]; }
  function setField(id, go) {
    const changed = id !== fieldId;
    fieldId = id; store.set('field', id); paintChip();
    if (changed) { const c = $('#field-btn'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }
    if (go && changed && el.src.value.trim()) run();
  }
  function showPickDesc() {
    const f = FIELDS.find(x => x.id === el.pickSel.value) || FIELDS[0];
    $('#pick-name').textContent = f.n[ui]; $('#pick-desc').textContent = f.d[ui]; $('#pick-ico').innerHTML = icon(f.id);
  }
  function renderPicker() {
    fillSel(el.pickSel); el.pickSel.value = field().id;
    $('#pick-kicker').textContent = fieldId ? t('youAre') : t('choose');
    showPickDesc(); paintChip();
  }
  el.pickSel.addEventListener('change', showPickDesc);
  el.picker.addEventListener('close', () => setField(el.pickSel.value, true));
  el.picker.addEventListener('click', e => { if (e.target === el.picker) el.picker.close(); });   // tap outside = keep
  function openPicker() {
    renderPicker();
    if (el.picker.open) return;
    if (el.picker.showModal) el.picker.showModal(); else el.picker.setAttribute('open', '');
  }
  $('#field-btn').addEventListener('click', openPicker);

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
    try { await document.fonts.ready; await Promise.all(['400 20px Poppins', '600 20px Poppins', '700 20px Poppins', '700 20px Titr'].map(f => document.fonts.load(f, 'aاب'))); } catch {}
    const W = 1080, P = 80, IW = W - P * 2, S = 2;
    const C = { paper: '#f3ece0', card: '#fffbf4', ink: '#141c2f', ink2: '#4a5164', ink3: '#8b8d96', rule: '#ddd2bf', acc: '#1d7b82', sf: '#e2a72e', pom: '#b23a3a' };
    const fam = l => RTL[l] ? 'Titr, Tahoma, sans-serif' : 'Poppins, sans-serif';
    const mono = 'Poppins, sans-serif';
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
    { // MiMa logo: midnight tile, gold eight-point star, double M
      const k = 48 / 64, X = v => P + v * k, Y = v => y + v * k;
      c.fillStyle = C.ink; c.beginPath(); (c.roundRect ? c.roundRect(P, y, 48, 48, 12) : c.rect(P, y, 48, 48)); c.fill();
      c.fillStyle = C.sf; c.beginPath();
      for (let i = 0; i < 16; i++) { const a = (-90 + i * 22.5) * Math.PI / 180, rr = i % 2 ? 20.5 : 26; const px = X(32 + rr * Math.cos(a)), py = Y(32 + rr * Math.sin(a)); i ? c.lineTo(px, py) : c.moveTo(px, py); }
      c.closePath(); c.fill();
      c.strokeStyle = C.ink; c.lineWidth = 4.4 * k; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath();
      [[19.5, 40], [19.5, 25.5], [26.7, 34.1], [32, 27.7], [37.3, 34.1], [44.5, 25.5], [44.5, 40]].forEach(([px, py], i) => i ? c.lineTo(X(px), Y(py)) : c.moveTo(X(px), Y(py))); c.stroke();
    }
    c.fillStyle = C.ink; c.font = '700 34px Poppins, sans-serif'; c.textBaseline = 'middle'; c.direction = 'ltr'; c.textAlign = 'left';
    c.fillText('MiMa', P + 64, y + 25);
    const mw = c.measureText('MiMa ').width;
    c.font = '400 30px Poppins, sans-serif'; c.fillStyle = C.ink2; c.fillText('Translator', P + 64 + mw, y + 26);
    c.font = `600 24px ${RTL[ui] ? 'Titr, sans-serif' : 'Poppins, sans-serif'}`; c.fillStyle = C.ink2; c.textAlign = 'right';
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
      line(bl.label, `700 22px ${RTL[ui] ? 'Titr, sans-serif' : mono}`, bl.src ? C.ink3 : C.acc, RTL[ui], y + 38);
      let yy = y + 80 + bl.lh / 2 - 6;
      for (const ln of bl.lines) { line(ln, bl.font, bl.col, rtl, yy); yy += bl.lh; }
      if (bl.plain) {
        yy += 4 - bl.lh / 2; c.strokeStyle = C.rule; c.setLineDash([5, 5]); c.beginPath(); c.moveTo(P + 20, yy); c.lineTo(W - P - 20, yy); c.stroke(); c.setLineDash([]);
        yy += 28; line(t('plain'), `500 19px ${RTL[ui] ? 'Titr, sans-serif' : mono}`, C.ink3, RTL[ui], yy); yy += 14 + bl.plh / 2;
        for (const ln of bl.plain) { line(ln, bl.pfont, C.ink2, rtl, yy); yy += bl.plh; }
      }
      y += h + 24;
    }
    y += 20; c.fillStyle = C.rule; c.fillRect(P, y, IW, 1.5); y += 40;
    c.direction = 'ltr'; c.textAlign = 'left'; c.font = `500 22px ${mono}`; c.fillStyle = C.ink3;
    c.fillText(location.host || 'mima-translator.vercel.app', P, y);
    c.textAlign = 'right'; c.font = '600 22px Poppins, sans-serif'; c.fillStyle = C.ink; c.fillText('Dari Community', W - P, y);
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
  // Android / Chrome / Edge: one tap opens the system install prompt.
  // iPhone / iPad: Apple gives websites no install API, so we guide to Share → Add to Home Screen.
  const BANNER_KEY = 'banner';
  let deferred = null; const inst = $('#install');
  const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isIPad = () => /ipad/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isIOSSafari = () => isIOS() && !/crios|fxios|edgios|opios|gsa\/|fban|fbav|instagram/i.test(navigator.userAgent);
  function showSheet() {
    const ol = $('#install-steps'); ol.textContent = '';
    t(isIOS() ? (isIOSSafari() ? 'stepsIOS' : 'stepsIOSOther') : 'stepsOther').forEach(x => { const li = document.createElement('li'); li.textContent = x; ol.append(li); });
    $('#install-sheet').hidden = false; $('#sheet-close').focus();
    if (isIOSSafari()) { const ar = $('#share-arrow'); $('span', ar).textContent = t('shareHere'); ar.classList.toggle('top', isIPad()); ar.hidden = false; }
    $('#profile-opt').hidden = !isIOS();
  }
  function hideSheet() { $('#install-sheet').hidden = true; $('#share-arrow').hidden = true; }
  function showBanner() {
    if (isStandalone() || el.picker.open) return;
    if (Date.now() < store.get(BANNER_KEY, 0)) return;
    $('#install-banner').hidden = false;
  }
  function hideBanner(snooze) { $('#install-banner').hidden = true; if (snooze) store.set(BANNER_KEY, Date.now() + 3 * 864e5); }
  async function install() {
    hideBanner(false);
    if (deferred) { const p = deferred; deferred = null; p.prompt(); try { await p.userChoice; } catch {} return; }
    showSheet();
  }
  if (!isStandalone()) inst.hidden = false;
  inst.addEventListener('click', install);
  $('#banner-install').addEventListener('click', install);
  $('#banner-later').addEventListener('click', () => hideBanner(true));
  $('#profile-btn').addEventListener('click', downloadProfile);
  $('#sheet-close').addEventListener('click', () => { hideSheet(); inst.focus(); });
  $('#install-sheet').addEventListener('click', e => { if (e.target.id === 'install-sheet') hideSheet(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') hideSheet(); });
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; inst.hidden = false; setTimeout(showBanner, 6000); });
  addEventListener('appinstalled', () => { deferred = null; inst.hidden = true; hideBanner(false); });
  if (isIOS() && !isStandalone()) setTimeout(showBanner, 8000);
  // iOS Web Clip profile: adds the icon without the Share menu.
  async function downloadProfile() {
    const x = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const url = new URL(document.documentElement.dataset.ui === 'en' ? '/' : '/' + ui + '/', location.href).href;
    let ic = '';
    try { const b = new Uint8Array(await (await fetch('/icons/apple-touch-icon.png')).arrayBuffer()); let bin = ''; b.forEach(c => { bin += String.fromCharCode(c); }); ic = btoa(bin); } catch {}
    const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random()).toUpperCase();
    const label = 'MiMa';
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>PayloadContent</key><array><dict>
<key>FullScreen</key><true/>
${ic ? `<key>Icon</key><data>${ic}</data>` : ''}
<key>IsRemovable</key><true/>
<key>Label</key><string>${label}</string>
<key>PayloadDisplayName</key><string>MiMa Translator</string>
<key>PayloadIdentifier</key><string>org.daricommunity.mima.webclip</string>
<key>PayloadType</key><string>com.apple.webClip.managed</string>
<key>PayloadUUID</key><string>${uuid()}</string>
<key>PayloadVersion</key><integer>1</integer>
<key>Precomposed</key><true/>
<key>URL</key><string>${x(url)}</string>
</dict></array>
<key>PayloadDescription</key><string>Adds the MiMa Translator icon to your Home Screen. It only adds a shortcut; it changes no settings.</string>
<key>PayloadDisplayName</key><string>MiMa Translator — Dari Community</string>
<key>PayloadIdentifier</key><string>org.daricommunity.mima</string>
<key>PayloadOrganization</key><string>Dari Community</string>
<key>PayloadRemovalDisallowed</key><false/>
<key>PayloadType</key><string>Configuration</string>
<key>PayloadUUID</key><string>${uuid()}</string>
<key>PayloadVersion</key><integer>1</integer>
</dict></plist>`;
    location.href = URL.createObjectURL(new Blob([xml], { type: 'application/x-apple-aspen-config' }));
  }
  if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));


  /* ---------- pull-cord light switch ---------- */
  (() => {
    const cord = $('#cord'), knob = $('#cord-knob'), hint = $('#cord-hint'), root = document.documentElement;
    const base = cord.offsetHeight;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    const label = () => { hint.textContent = isDark() ? t('pull') : t('pullDark'); knob.setAttribute('aria-label', t('themeLabel')); };
    const metaTheme = () => $$('meta[name=theme-color]').forEach(m => { m.media = ''; m.content = isDark() ? '#151a26' : '#f3ece0'; });
    let ac;
    const click = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(); o.type = 'square'; o.frequency.value = 1800; g.gain.setValueAtTime(.06, ac.currentTime); g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + .05); o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + .06); } catch {} };
    const apply = () => { root.dataset.theme = isDark() ? 'light' : 'dark'; store.set('theme', root.dataset.theme); metaTheme(); label(); };
    function toggle() {
      click(); if (navigator.vibrate) navigator.vibrate(12);
      const r = knob.getBoundingClientRect(), x = r.left + r.width / 2, y = r.bottom - 10;
      const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      if (reduce) return apply();
      if (document.startViewTransition) {
        const vt = document.startViewTransition(apply);
        vt.ready.then(() => root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] }, { duration: 750, easing: 'cubic-bezier(.65,0,.35,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
        return;
      }
      // fallback: a disc in the new colour grows from the tassel, then the theme switches under it
      const fx = document.createElement('div'); fx.className = 'reveal-fx';
      fx.style.background = isDark() ? '#f3ece0' : '#151a26';
      fx.style.clipPath = `circle(0px at ${x}px ${y}px)`; document.body.appendChild(fx);
      const a1 = fx.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] }, { duration: 650, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' });
      a1.onfinish = () => { apply(); fx.animate({ opacity: [1, 0] }, { duration: 350, fill: 'forwards' }).onfinish = () => fx.remove(); };
    }
    const swing = () => { cord.classList.remove('swing', 'idle'); void cord.offsetWidth; cord.classList.add('swing'); setTimeout(() => { cord.classList.remove('swing'); cord.classList.add('idle'); }, 1250); };
    let y0 = null, x0 = 0, pulled = 0, moved = false, pid = null;
    knob.addEventListener('touchstart', e => e.preventDefault(), { passive: false });
    knob.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
    knob.addEventListener('pointerdown', e => {
      e.preventDefault(); y0 = e.clientY; x0 = e.clientX; pulled = 0; moved = false; pid = e.pointerId;
      try { knob.setPointerCapture(e.pointerId); } catch {}
      cord.classList.remove('swing', 'idle'); cord.style.transition = '';
    });
    addEventListener('pointermove', e => {
      if (y0 === null || e.pointerId !== pid) return;
      const dy = e.clientY - y0; if (Math.abs(dy) > 4 || Math.abs(e.clientX - x0) > 4) moved = true;
      pulled = Math.max(0, Math.min(90, dy)); cord.style.height = base + pulled + 'px';
    }, { passive: true });
    const release = e => {
      if (y0 === null || (e && e.pointerId !== pid)) return; y0 = null;
      cord.style.transition = 'height .4s cubic-bezier(.3,1.7,.5,1)'; cord.style.height = base + 'px';
      setTimeout(() => { cord.style.transition = ''; cord.style.height = ''; }, 420);
      if (pulled > 14 || !moved) toggle();
      swing();
    };
    addEventListener('pointerup', release); addEventListener('pointercancel', release);
    knob.addEventListener('click', e => { if (e.detail === 0) { toggle(); swing(); } }); // keyboard
    knob.addEventListener('keydown', e => { if (e.key === 'ArrowDown') { e.preventDefault(); toggle(); swing(); } });
    label(); if (root.dataset.theme) metaTheme();
    cord.classList.add('idle');
    if (!store.get('cordSeen', false)) { setTimeout(() => { cord.classList.add('hint'); swing(); }, 1500); setTimeout(() => cord.classList.remove('hint'), 6500); store.set('cordSeen', true); }
  })();

  /* ---------- scroll reveal ---------- */
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -40px 0px' });
    $$('.about > *, .faq details, .faq h2, .foot > *').forEach((n, k) => { n.classList.add('sr'); n.style.transitionDelay = (k % 5) * 60 + 'ms'; io.observe(n); });
  }

  /* ---------- start ---------- */
  const q = new URLSearchParams(location.search).get('q');
  if (q) { el.src.value = q; }
  applyUI(); autosize();
  // every visit opens with the profession popup, so you always know which field MiMa translates for
  setTimeout(openPicker, 300);
  if (q && fieldId) run();
})();

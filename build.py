#!/usr/bin/env python3
"""Builds the three crawlable entry pages (/, /fa/, /ps/) from one template.
Run: python3 build.py   (set SITE to the production URL)"""
import json, os, html

SITE = os.environ.get('SITE', 'https://mima-translator.vercel.app').rstrip('/')
V = '1'

PAGES = {
  'en': dict(path='/', lang='en', dir='ltr', og_locale='en_US',
    title='MiMa Translator · English, Dari and Pashto translation by profession',
    desc='Translate English, Dari (Persian) and Pashto in one box. MiMa detects the language on its own and translates the way doctors, developers, engineers and other professionals really speak. Free, with a dictionary and natural read-aloud.',
    h1='English, Dari and Pashto, translated the way your field speaks.',
    lead='Type or paste in any of the three languages. MiMa finds the language by itself and gives you the other two, tuned to your profession.',
    about_h='Why MiMa is different',
    about=[
      'Most translators turn every word into a native word, even when nobody talks that way. Say “I will write the script” to an Afghan developer and they say ⁧«من اسکریپت را می‌نویسم»⁩, not ⁧«من متن را می‌نویسم»⁩. MiMa knows the difference.',
      'Pick your field once: software and IT, medicine, engineering, law, business, education, Islamic studies, media, agriculture, NGO work, design or science. MiMa keeps the terms your field keeps and translates the rest naturally, and still shows a fully translated line underneath.',
      'One word on its own opens a dictionary entry with its real meanings, its part of speech, how your field says it, and an example.'
    ],
    faq_h='Questions',
    faq=[
      ('Do I need to choose the source language?', 'No. There is one text box. MiMa recognises English, Dari and Pashto by itself, including the letters only Pashto uses, and translates into the other two languages at once.'),
      ('Is the Persian Iranian or Afghan?', 'MiMa writes standard Persian as it is written in Afghanistan (Dari), without Iranian slang.'),
      ('Can it translate long text?', 'Yes. Sentences, paragraphs and whole essays up to 12,000 characters.'),
      ('Can it read the text aloud?', 'Yes. Press the speaker icon to hear English, Dari or Pashto in a natural voice.'),
      ('Is there an offline version?', 'The app installs on your phone or computer and opens without internet. Offline translation is in development.'),
      ('Is MiMa free?', 'Yes, MiMa Translator is free to use.')
    ],
    keywords='Pashto translator, Dari translator, English to Pashto, Pashto to English, English to Dari, Dari to English, Pashto to Persian, Persian to Pashto, Afghan translator, technical translation'),
  'fa': dict(path='/fa/', lang='fa-AF', dir='rtl', og_locale='fa_AF',
    title='مترجم میما · ترجمهٔ انگلیسی، دری و پشتو مطابق رشتهٔ شما',
    desc='انگلیسی، دری و پشتو را در یک جعبه ترجمه کنید. میما زبان را خودش تشخیص می‌دهد و همان‌طور ترجمه می‌کند که داکتران، برنامه‌نویسان، انجنیران و دیگر متخصصان واقعاً صحبت می‌کنند. رایگان، با قاموس و خواندن طبیعی متن.',
    h1='انگلیسی، دری و پشتو؛ همان‌طور که اهل رشتهٔ شما می‌گویند.',
    lead='به هر کدام از این سه زبان بنویسید یا پیست کنید. میما زبان را خودش پیدا می‌کند و دو زبان دیگر را، مطابق رشتهٔ شما، به شما می‌دهد.',
    about_h='چرا میما فرق دارد',
    about=[
      'بیشتر مترجم‌ها هر کلمه را به کلمهٔ بومی برمی‌گردانند، حتی وقتی کسی آن‌طور صحبت نمی‌کند. یک برنامه‌نویس افغان نمی‌گوید «من متن را می‌نویسم»؛ می‌گوید «من اسکریپت را می‌نویسم». میما این فرق را می‌فهمد.',
      'رشتهٔ خود را یک بار انتخاب کنید: نرم‌افزار و آی‌تی، طب، انجنیری، حقوق، تجارت، تعلیم، علوم اسلامی، رسانه، زراعت، مؤسسات، دیزاین یا علوم. میما اصطلاحات رشتهٔ شما را نگه می‌دارد، باقی را طبیعی ترجمه می‌کند و زیر آن ترجمهٔ کامل را هم نشان می‌دهد.',
      'اگر فقط یک کلمه بنویسید، قاموس باز می‌شود: معناهای واقعی، نوع کلمه، اصطلاح رشتهٔ شما و یک مثال.'
    ],
    faq_h='پرسش‌ها',
    faq=[
      ('آیا باید زبان مبدأ را انتخاب کنم؟', 'نه. فقط یک جعبهٔ متن است. میما انگلیسی، دری و پشتو را خودش تشخیص می‌دهد، حتی از روی حروف مخصوص پشتو، و هم‌زمان به دو زبان دیگر ترجمه می‌کند.'),
      ('فارسی آن ایرانی است یا افغانی؟', 'میما فارسی معیار را همان‌طور که در افغانستان نوشته می‌شود (دری) و بدون اصطلاحات عامیانهٔ ایرانی می‌نویسد.'),
      ('آیا متن طولانی را ترجمه می‌کند؟', 'بله. جمله، پاراگراف و مقالهٔ کامل تا ۱۲٬۰۰۰ حرف.'),
      ('آیا متن را بلند می‌خواند؟', 'بله. روی آیکن بلندگو بزنید تا انگلیسی، دری یا پشتو را با صدای طبیعی بشنوید.'),
      ('نسخهٔ آفلاین دارد؟', 'اپلیکیشن روی موبایل و کمپیوتر نصب می‌شود و بدون انترنت باز می‌شود. ترجمهٔ آفلاین در حال ساخت است.'),
      ('میما رایگان است؟', 'بله، مترجم میما رایگان است.')
    ],
    keywords='مترجم پشتو، مترجم دری، ترجمه انگلیسی به دری، ترجمه پشتو به دری، ترجمه دری به پشتو، ترجمه انگلیسی به پشتو، دیکشنری پشتو، قاموس دری'),
  'ps': dict(path='/ps/', lang='ps-AF', dir='rtl', og_locale='ps_AF',
    title='میما ژباړونکی · انګلیسي، دري او پښتو ژباړه ستاسو د مسلک سره سم',
    desc='انګلیسي، دري او پښتو په یوه بکس کې وژباړئ. میما ژبه پخپله پېژني او هغسې ژباړه کوي لکه ډاکټران، پروګرامران، انجنیران او نور مسلکي کسان چې په رښتیا خبرې کوي. وړیا، له قاموس او طبیعي لوستلو سره.',
    h1='انګلیسي، دري او پښتو؛ هغسې لکه ستاسو د مسلک خلک چې وايي.',
    lead='په دې دریو ژبو کې په هره یوه ولیکئ یا پیسټ یې کړئ. میما ژبه پخپله پیدا کوي او نورې دوه ژبې، ستاسو د مسلک سره سمې، درکوي.',
    about_h='میما ولې توپیر لري',
    about=[
      'ډېری ژباړونکي هره کلمه په کورنۍ کلمه اړوي، که څه هم څوک داسې خبرې نه کوي. یو افغان پروګرامر نه وايي «زه متن لیکم»؛ وايي «زه اسکرېپټ لیکم». میما دا توپیر پېژني.',
      'خپل مسلک یو ځل وټاکئ: سافټویر او آی ټي، طب، انجنیري، حقوق، سوداګري، ښوونه، اسلامي علوم، رسنۍ، کرهڼه، موسسې، ډیزاین یا ساینس. میما ستاسو د مسلک اصطلاحګانې ساتي، پاتې برخه طبیعي ژباړي او لاندې یې بشپړه ژباړه هم ښيي.',
      'که یوازې یوه کلمه ولیکئ، قاموس پرانیستل کېږي: رښتیني ماناوې، د کلمې ډول، ستاسو د مسلک اصطلاح او یوه بېلګه.'
    ],
    faq_h='پوښتنې',
    faq=[
      ('ایا د سرچینې ژبه ټاکل اړین دي؟', 'نه. یوازې یو متن بکس دی. میما انګلیسي، دري او پښتو پخپله پېژني، حتی د پښتو له ځانګړو تورو، او سمدستي یې نورو دوو ژبو ته ژباړي.'),
      ('دري یې ایراني ده که افغاني؟', 'میما معیاري فارسي هغسې لیکي لکه په افغانستان کې چې لیکل کېږي (دري)، پرته له ایراني عامیانه اصطلاحګانو.'),
      ('ایا اوږد متن ژباړلی شي؟', 'هو. جملې، پراګرافونه او بشپړې مقالې تر ۱۲٬۰۰۰ تورو پورې.'),
      ('ایا متن په لوړ غږ لوستلی شي؟', 'هو. د سپیکر په نښه ټک وکړئ او انګلیسي، دري یا پښتو په طبیعي غږ واورئ.'),
      ('آفلاین نسخه لري؟', 'اپلیکېشن په موبایل او کمپیوټر نصبېږي او له انټرنېټ پرته پرانیستل کېږي. آفلاین ژباړه جوړېږي.'),
      ('ایا میما وړیا ده؟', 'هو، میما ژباړونکی وړیا دی.')
    ],
    keywords='پښتو ژباړونکی، دري ژباړونکی، انګلیسي پښتو ژباړه، پښتو انګلیسي ژباړه، دري پښتو ژباړه، پښتو قاموس، د پښتو ژباړه')
}

TPL = open('template.html', encoding='utf-8').read()

def e(s): return html.escape(s, quote=True)

for key, p in PAGES.items():
    url = SITE + p['path']
    alt = '\n'.join(
        f'  <link rel="alternate" hreflang="{q["lang"]}" href="{SITE + q["path"]}">' for q in PAGES.values()
    ) + f'\n  <link rel="alternate" hreflang="x-default" href="{SITE}/">'
    ld = [
      {"@context": "https://schema.org", "@type": "WebApplication", "name": "MiMa Translator",
       "alternateName": ["مترجم میما", "میما ژباړونکی"], "url": url, "description": p['desc'],
       "applicationCategory": "UtilitiesApplication", "operatingSystem": "Web, Android, iOS, Windows, macOS",
       "inLanguage": ["en", "fa-AF", "ps-AF"], "isAccessibleForFree": True,
       "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"},
       "image": SITE + "/og.png",
       "publisher": {"@type": "Organization", "name": "Dari Community", "url": "https://daricommunity.vercel.app",
                     "logo": SITE + "/assets/dari-community.png"}},
      {"@context": "https://schema.org", "@type": "FAQPage", "inLanguage": p['lang'],
       "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in p['faq']]}
    ]
    about = '\n'.join(f'        <p>{e(x)}</p>' for x in p['about'])
    faq = '\n'.join(f'        <details><summary>{e(q)}</summary><p>{e(a)}</p></details>' for q, a in p['faq'])
    out = (TPL
      .replace('{{LANG}}', p['lang']).replace('{{UI}}', key).replace('{{DIR}}', p['dir'])
      .replace('{{TITLE}}', e(p['title'])).replace('{{DESC}}', e(p['desc'])).replace('{{KEYWORDS}}', e(p['keywords']))
      .replace('{{URL}}', url).replace('{{SITE}}', SITE).replace('{{OG_LOCALE}}', p['og_locale'])
      .replace('{{ALTERNATES}}', alt).replace('{{LD}}', json.dumps(ld, ensure_ascii=False))
      .replace('{{H1}}', e(p['h1'])).replace('{{LEAD}}', e(p['lead']))
      .replace('{{ABOUT_H}}', e(p['about_h'])).replace('{{ABOUT}}', about)
      .replace('{{FAQ_H}}', e(p['faq_h'])).replace('{{FAQ}}', faq).replace('{{V}}', V))
    dest = 'index.html' if key == 'en' else f'{key}/index.html'
    os.makedirs(os.path.dirname(dest) or '.', exist_ok=True)
    open(dest, 'w', encoding='utf-8').write(out)

sm = ['<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
for p in PAGES.values():
    sm.append(f'  <url><loc>{SITE + p["path"]}</loc><changefreq>weekly</changefreq><priority>{"1.0" if p["path"] == "/" else "0.9"}</priority>')
    for q in PAGES.values():
        sm.append(f'    <xhtml:link rel="alternate" hreflang="{q["lang"]}" href="{SITE + q["path"]}"/>')
    sm.append('  </url>')
sm.append('</urlset>')
open('sitemap.xml', 'w').write('\n'.join(sm) + '\n')
open('robots.txt', 'w').write(f'User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: {SITE}/sitemap.xml\n')
print('built', SITE)

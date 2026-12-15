# MiMa Translator

English, Dari and Pashto translation that speaks the language of your profession.

- One text box. The language is detected on its own (English, Dari or Pashto) and the text is translated into the other two at once.
- Pick a profession (Software & IT, Medicine, Engineering, Law, Business, Education, Islamic Studies, Media, Agriculture, NGO, Design, Science). Terms that people in that field say in English stay as loanwords: "I will write the script" → «من اسکریپت را می‌نویسم». A fully translated line is shown underneath.
- A single word opens a dictionary entry: real meanings, part of speech, the field's term and an example.
- Read aloud in all three languages with Gemini's natural voices.
- Installable, opens offline. Offline translation is planned.

Made by [Laal Community](https://github.com/Laal-Community).

## Run

Deploy on Vercel and set the environment variable `GEMINI_API_KEY`. Optional: `GEMINI_MODELS`, `GEMINI_TTS_MODELS` (comma-separated fallbacks).

The three entry pages (`/`, `/fa/`, `/ps/`), `sitemap.xml` and `robots.txt` are generated from `template.html`:

```
SITE=https://your-domain python3 build.py
```

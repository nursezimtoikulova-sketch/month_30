# Lesson format (data/<code>.js)
The learner: adult teacher from Kyrgyzstan, speaks Kyrgyz/Russian natively-ish, English B2, Turkish A2. Interests: AI, cybersecurity, education, career, travel. All explanations in clear simple Russian. Serious, adult content; no childish filler.
File = `RAW.<code>=String.raw\`` + lessons + `` `; `` . No backticks and no `${` inside. One item per line, fields split by `|` (never use | inside a field). 15 lessons, titles/topics in the exact order of PLAN.<code>.t in data/plan.js. Each lesson uses only grammar taught so far (beginner languages) and recycles earlier words.
Line types, in this order:
- `# n | title in Russian (title in target language) | goal: what she will be able to do` 
- `T: heading :: explanation` 3-4 per lesson. HTML allowed here only: <b>, <br>, <table><tr><td>. Give the RULE, a form table where useful, 3+ examples with Russian translation, and an exception/tip. 50-110 words each.
- `W: word | transcription | Russian` 14-16 per lesson, no duplicate words or duplicate translations inside a lesson. zh: pinyin with tone marks; ko: romanisation; fr: simple IPA; en: IPA. es/tr: ALSO 3 fields, field 2 = short example sentence in the language. ru: `W: слово/выражение | пример предложения | значение`.
- `D: speaker | sentence | transcription | Russian` 8-12 lines: a dialogue or a serious coherent text (speaker empty for a text). zh/ko: field 3 pinyin/romanisation. Others: leave field 3 empty (`| |`). zh sentences: put a SPACE between words (我 是 老师。), needed for word tiles. ru: field 4 = short comment on the grammar used, never empty.
- `M: wrong | right | why` 4 per lesson, real mistakes of Russian/Kyrgyz speakers.
- `Q: question | CORRECT | wrong | wrong | wrong | ? why` 7 per lesson. First option is ALWAYS the correct one (app shuffles). Exactly one option may be defensible. Last field starts with `?` and explains the rule in Russian. Mix grammar, meaning, and 2 questions about understanding the D text.
- `G: sentence with {correct/wrong/wrong} gap | Russian translation | why` 6 per lesson. Correct first. The wrong ones must be truly impossible in this sentence. zh: spaces between words too. ru: field 2 = hint.
- `S: speaking question in target language | Russian translation` 5 per lesson (ru: field 2 = what to pay attention to).
- `O: writing task in Russian | model answer in target language` 1 per lesson.
Lesson 15 = revision of the month with a longer text about oneself.
Before finishing: reread your file once as a strict native-speaker editor: fix unnatural sentences, wrong transcription/tones, wrong agreement, ambiguous quiz options, false facts. Then run `node check.js <code>` from this folder and fix until it prints OK.
Example:
# 2 | Être: кто я (Je suis…) | назвать себя, профессию и страну
Q: Elle ___ professeure. | est | suis | es | sont | ? С elle глагол être имеет форму est.
G: Nous {sommes/êtes/sont} étudiants. | Мы студенты. | С nous всегда sommes.
D: Léa | Je suis ingénieure. | | Я инженер.

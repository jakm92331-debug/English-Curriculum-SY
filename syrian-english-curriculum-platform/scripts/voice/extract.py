import re, json, unicodedata

FILES = ['src/data/grade8Lesson1.ts','src/data/grade8Lesson2.ts',
         'src/data/grade8Lesson3.ts','src/data/grade8Lesson4.ts',
         'src/data/grade8Lesson5.ts',
         # grade 5 lessons 1-4
         'src/data/grade5Lesson1.ts','src/data/grade5Lesson2.ts',
         'src/data/grade5Lesson3.ts','src/data/grade5Lesson4.ts']

def slug(text: str) -> str:
    s = text.lower().replace('\u2019', "'").replace('\u2018', "'")
    s = re.sub(r'^to\s+', '', s.strip())
    s = re.sub(r"[^a-z0-9']", '-', s)
    s = s.replace("'", '')
    s = re.sub(r'-+', '-', s).strip('-')
    return s

items = []   # (display, slug) unique by slug, first display wins
seen = {}
for f in FILES:
    txt = open(f).read()
    m = re.search(r'vocabulary:\s*\[(.*?)\n\s*\],', txt, re.S)
    for w in re.findall(r'en:\s*"([^"]+)"', m.group(1)):
        k = slug(w)
        if k not in seen:
            seen[k] = w
            items.append({'display': w, 'slug': k})

# syllable-ish prior (# vowel groups), used to sanity-check durations
def syl(text):
    t = re.sub(r"[^a-z]", ' ', text.lower())
    words = [w for w in t.split() if w]
    n = 0
    for w in words:
        groups = re.findall(r'[aeiouy]+', w)
        n += max(1, len(groups))
    return n

for it in items:
    it['syllables'] = syl(it['display'])

json.dump(items, open('scripts/voice/words.json','w'), indent=1, ensure_ascii=False)
print('unique slugs:', len(items))
print('total syllables:', sum(i['syllables'] for i in items))

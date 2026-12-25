"""Split a spoken batch into one clip per word.

The voice engine puts a pause between lines, so the words are separated on the
energy envelope. Nothing here needs a model: it is plain DSP, and every
segment is measured and reported so a bad split cannot pass unnoticed.

Two strategies, tried in this order:

1. `segments()` — a fixed rule: speech runs less than 0.30 s apart belong to
   the same item. This is how the first 192 recordings were cut.
2. `fit_segments()` — used when the fixed rule does not find the expected
   number of items, because some engines read a list of short items with
   less than 0.30 s between them. It looks for the pauses that best explain
   the items, using the syllable count of each word as a guide to its
   length. It reports how much worse the best rival cut is (`confidence`) and
   the margin between the shortest cut and the longest pause it left alone,
   so a doubtful split cannot pass unnoticed.
"""
import json
import numpy as np, miniaudio, lameenc

SR = 22050
HOP = 0.01          # 10 ms analysis step
MIN_CONFIDENCE = 0.3   # the best rival cut must be this much worse than the chosen one

def load(path):
    dec = miniaudio.decode_file(path, output_format=miniaudio.SampleFormat.FLOAT32,
                                nchannels=1, sample_rate=44100)
    return np.frombuffer(bytes(dec.samples), dtype=np.float32).astype(np.float64)

def envelope(a, sr=44100):
    win = int(sr * 0.025)
    hop = int(sr * HOP)
    frames = 1 + max(0, (len(a) - win) // hop)
    e = np.empty(frames)
    for i in range(frames):
        s = a[i * hop: i * hop + win]
        e[i] = np.sqrt(np.mean(s * s)) if len(s) else 0.0
    return e

def segments(e):
    noise = np.percentile(e, 10)
    peak = e.max()
    thr = max(noise * 4, peak * 0.02, 1e-5)
    on = e > thr
    off = e < thr * 0.55
    runs, i, n = [], 0, len(e)
    while i < n:
        if on[i]:
            j = i
            while j < n and not off[j]:
                j += 1
            runs.append([i, j])
            i = j
        else:
            i += 1
    # merge the pauses inside one utterance
    merged = []
    for s, t in runs:
        if merged and (s - merged[-1][1]) * HOP < 0.30:
            merged[-1][1] = t
        else:
            merged.append([s, t])
    return [m for m in merged if (m[1] - m[0]) * HOP >= 0.06]

def quiet_runs(e):
    """Silent runs of the envelope as [start, end] frame pairs."""
    noise = np.percentile(e, 10)
    peak = e.max()
    thr = max(noise * 4, peak * 0.02, 1e-5)
    quiet = e < thr
    runs, i, n = [], 0, len(quiet)
    while i < n:
        if quiet[i]:
            j = i
            while j < n and quiet[j]:
                j += 1
            runs.append([i, j])
            i = j
        else:
            i += 1
    return runs

def merge_blips(runs, max_blip=0.06):
    """Join silent runs that a blip splits: a breath, a click or a weak release
    in the middle of a pause. Each merged pause keeps its parts [start, end,
    parts], so the cutter can still see where the blips are."""
    merged = []
    for r in runs:
        if merged and (r[0] - merged[-1][1]) * HOP < max_blip:
            merged[-1][1] = r[1]
            merged[-1][2].append(r)
        else:
            merged.append([r[0], r[1], [r]])
    return merged

def fit_segments(e, syllables, lead=0.12, tail=0.15, pad=0.03, pause_bonus=0.6):
    """Choose the pauses that best explain the items, one clip per item.

    `syllables` is the syllable count of each item, used as a rough guide to
    how long its clip should be. Every pause in the recording is a candidate
    boundary; the search keeps the n-1 pauses whose clip lengths fit the
    syllable counts best and that are themselves long, so a short breath
    inside a word is not mistaken for the end of the word.

    Returns ([start, end, before, after] per item, info). `before` / `after`
    are the seconds of pause kept around each item: generous when the pause
    is long, so a weak first or last consonant is never clipped, and never
    more than half of a short pause, so two items can never overlap. A weak
    release inside a pause (the /t/ of "net", the /kt/ of "reflect") stays
    with the item before it; the next item never starts on one.
    """
    n = len(syllables)
    total = len(e) * HOP
    pauses = merge_blips(quiet_runs(e))
    # a candidate is a pause inside the recording; a gap of a few frames is a
    # closed consonant inside a word, never the end of one
    inner = [p for p in pauses
             if p[0] * HOP > 0.05 and p[1] * HOP < total - 0.05
             and (p[1] - p[0]) * HOP >= 0.04]
    if len(inner) < n - 1:
        raise ValueError(f'only {len(inner)} pause(s) for {n} items')
    first = pauses[0][1] if pauses and pauses[0][0] == 0 else 0
    last = pauses[-1][0] if pauses and pauses[-1][1] >= len(e) - 1 else len(e)

    if n == 1:
        # nothing to choose: the whole utterance is the one item
        return ([[first, last, round(min(lead, first * HOP), 3),
                  round(min(tail, (len(e) - last) * HOP), 3)]],
                {'margin': 0.0, 'pauses': [], 'longest_left': 0.0, 'fit': 0.0})

    speech = (last - first) * HOP - sum((p[1] - p[0]) * HOP for p in inner)
    per_syllable = max((speech - n * 0.15) / sum(syllables), 0.05)
    expected = [per_syllable * s + 0.15 for s in syllables]
    bonus = [pause_bonus * min((p[1] - p[0]) * HOP, 0.30) / 0.30 for p in inner]

    def cost(i, a, b):
        return (((b - a) * HOP - expected[i]) / expected[i]) ** 2

    def search(cands):
        """Cheapest way to cut `cands` into n items: (cost, indices used)."""
        m = len(cands)
        best = [[float('inf')] * m for _ in range(n - 1)]
        back = [[-1] * m for _ in range(n - 1)]
        for j in range(m):
            best[0][j] = cost(0, first, cands[j][0]) - bonus[cands[j][3]]
        for i in range(1, n - 1):
            for j in range(i, m):
                for k in range(i - 1, j):
                    c = (best[i - 1][k] + cost(i, cands[k][1], cands[j][0])
                         - bonus[cands[j][3]])
                    if c < best[i][j]:
                        best[i][j], back[i][j] = c, k
        final, at = float('inf'), -1
        for j in range(n - 2, m):
            c = best[n - 2][j] + cost(n - 1, cands[j][1], last)
            if c < final:
                final, at = c, j
        picks = [at]
        for i in range(n - 2, 0, -1):
            picks.append(back[i][picks[-1]])
        picks.reverse()
        return final, picks

    # every candidate keeps its index in `inner`, so the bonus stays attached
    cands = [p + [j] for j, p in enumerate(inner)]
    final, picks = search(cands)
    # the best cut that leaves out one of the chosen pauses: if it is nearly
    # as good, the split is doubtful
    rival = (min(search([p for p in cands if p[3] != k])[0] for k in picks)
             if picks else float('inf'))
    chosen = [cands[j] for j in picks]
    rest = [p for j, p in enumerate(cands) if j not in picks]

    starts = [first] + [p[1] for p in chosen]
    ends = [p[0] for p in chosen] + [last]
    befores = [min(lead, first * HOP)]
    afters = []
    for gs, ge, parts, _ in chosen:
        length = (ge - gs) * HOP
        blips = [(parts[k][1], parts[k + 1][0]) for k in range(len(parts) - 1)]
        tail_end = gs + min(tail, length / 2) / HOP
        for bs, be in blips:                 # a weak release belongs to the item before it
            if bs <= tail_end:
                tail_end = be + pad / HOP
            else:
                break
        lead_start = ge - min(lead, length / 2) / HOP
        if blips:
            lead_start = max(lead_start, blips[-1][1])   # never start on a release
        mid = (gs + ge) / 2
        tail_end = min(tail_end, mid)
        lead_start = max(lead_start, mid)
        afters.append((tail_end - gs) * HOP)
        befores.append((ge - lead_start) * HOP)
    afters.append(min(tail, (len(e) - last) * HOP))

    segs = [[s, t, round(b, 3), round(a, 3)]
            for s, t, b, a in zip(starts, ends, befores, afters)]
    shortest = min((p[1] - p[0]) * HOP for p in chosen)
    longest_left = max(((p[1] - p[0]) * HOP for p in rest), default=0.0)
    info = {'margin': round(shortest / max(longest_left, 1e-3), 2),
            'pauses': [round((p[1] - p[0]) * HOP, 2) for p in chosen],
            'longest_left': round(longest_left, 2),
            'fit': round(final, 3),
            'confidence': round(rival - final, 2)}
    return segs, info

def cut(a, segs, before=0.05, after=0.12, fade=0.008):
    out = []
    f = int(fade * 44100)
    for seg in segs:
        s, t = seg[0], seg[1]
        b = seg[2] if len(seg) > 2 else before
        tr = seg[3] if len(seg) > 3 else after
        s0 = max(0, int(s * HOP * 44100) - int(b * 44100))
        t0 = min(len(a), int(t * HOP * 44100) + int(tr * 44100))
        seg = a[s0:t0].copy()
        if f and len(seg) > 2 * f:
            ramp = np.linspace(0, 1, f)
            seg[:f] *= ramp
            seg[-f:] *= ramp[::-1]
        peak = np.abs(seg).max()
        if peak > 0:
            seg *= min(0.89 / peak, 6.0)      # level every clip the same way
        out.append(seg)
    return out

def resample(x, src=44100, dst=SR):
    if src == dst:
        return x
    t_out = np.arange(int(len(x) * dst / src)) * (src / dst)
    return np.interp(t_out, np.arange(len(x)), x)

def to_mp3(x, bitrate=24):
    pcm = (np.clip(x, -1, 1) * 32767).astype('<i2').tobytes()
    enc = lameenc.Encoder()
    enc.set_bit_rate(bitrate); enc.set_in_sample_rate(SR)
    enc.set_channels(1); enc.set_quality(5)
    return enc.encode(pcm) + enc.flush()

if __name__ == '__main__':
    import os
    # words added after the first extract pass keep their own list
    words = {w['slug']: w for w in json.load(open('scripts/voice/words.json'))}
    for extra in ('scripts/voice/words-4.json', 'scripts/voice/words-6.json',
                  'scripts/voice/words-grade4.json',
                  'scripts/voice/words-grade4-u4u5.json',
                  'scripts/voice/words-grade4-u6u8.json',
                  'scripts/voice/words-grade3.json',
                  'scripts/voice/words-grade5-l5l6.json',
                  'scripts/voice/words-grade5-l7l9.json',
                  'scripts/voice/words-grade8-l6.json',
                  'scripts/voice/words-grade4-l9l10.json'):
        if os.path.exists(extra):
            words.update({w['slug']: w for w in json.load(open(extra))})
    batches = json.load(open('scripts/voice/batches.json'))
    # every word added to the curriculum after the first pass, in later batches
    batches += json.load(open('scripts/voice/batches-2.json'))
    batches += json.load(open('scripts/voice/batches-3.json'))
    # Grade 5 lessons 1-2 (Unit 1 At School, Unit 2 Family)
    batches += json.load(open('scripts/voice/batches-5.json'))
    # Grade 5 lessons 3-4 (Unit 3 Daily Routines, Unit 4 The Five Senses)
    if os.path.exists('scripts/voice/batches-6.json'):
        batches += json.load(open('scripts/voice/batches-6.json'))
    # Grade 4 lessons 1-3 — recorded with the selected female US voice.
    if os.path.exists('scripts/voice/batches-7.json'):
        batches += json.load(open('scripts/voice/batches-7.json'))
    # Grade 4 lessons 4–5 — re-recorded with the selected feminine US voice.
    if os.path.exists('scripts/voice/batches-8.json'):
        batches += json.load(open('scripts/voice/batches-8.json'))
    # Grade 4 lessons 6–8 — recorded with the selected feminine US voice.
    if os.path.exists('scripts/voice/batches-9.json'):
        batches += json.load(open('scripts/voice/batches-9.json'))
    # Grade 3 lessons 1-3 — recorded with the selected feminine US voice.
    if os.path.exists('scripts/voice/batches-10.json'):
        batches += json.load(open('scripts/voice/batches-10.json'))
    # Grade 3 lessons 4-6 — recorded with the selected feminine US voice.
    if os.path.exists('scripts/voice/batches-11.json'):
        batches += json.load(open('scripts/voice/batches-11.json'))
    # Grade 3 lessons 7-9 — recorded with the selected feminine US voice.
    if os.path.exists('scripts/voice/batches-12.json'):
        batches += json.load(open('scripts/voice/batches-12.json'))
    # Grade 5 lessons 5-6 (Unit 5 Clothes, Unit 6 Healthy Lifestyle) —
    # recorded with the selected feminine US voice. Batch 100 was recorded
    # clip by clip; batches 101-107 are raw takes in .cache/voice-raw/.
    if os.path.exists('scripts/voice/batches-13.json'):
        batches += json.load(open('scripts/voice/batches-13.json'))
    # Grade 8 lesson 6 (Unit 6 Dream and Reality) — recorded with the
    # selected feminine US voice (raw takes b210-b217 in .cache/voice-raw/).
    if os.path.exists('scripts/voice/batches-14.json'):
        batches += json.load(open('scripts/voice/batches-14.json'))
    # Grade 5 lessons 7-9 (Unit 7 Hobbies, Unit 8 Inventions, Unit 9 Music) —
    # recorded with the selected feminine US voice.
    if os.path.exists('scripts/voice/batches-15.json'):
        batches += json.load(open('scripts/voice/batches-15.json'))
    # Grade 4 lessons 9-10 (Unit 9 Giving Directions, Unit 10 My Computer) —
    # recorded with the selected feminine US voice.
    if os.path.exists('scripts/voice/batches-17.json'):
        batches += json.load(open('scripts/voice/batches-17.json'))
    os.makedirs('src/assets/audio', exist_ok=True)
    report = []
    for b in batches:
        path = f".cache/voice-raw/b{b['batch']}.mp3"
        if not os.path.exists(path):
            report.append({'batch': b['batch'], 'status': 'missing'}); continue
        a = load(path); e = envelope(a)
        expect = b['slugs']
        segs = segments(e)
        min_confidence = b.get('minConfidence', MIN_CONFIDENCE)
        max_per_syllable = b.get('maxPerSyllable', 0.85)
        row = {'batch': b['batch'], 'words': len(expect), 'found': len(segs),
               'strategy': 'fixed-threshold'}
        if len(segs) != len(expect):
            try:
                segs, info = fit_segments(e, [words[s]['syllables'] for s in expect])
                row.update(found=len(segs), strategy='pause-fit', **info)
            except ValueError as err:
                row.update(found=0, error=str(err)); segs = []
        syl = sum(words[s]['syllables'] for s in expect)
        voiced = sum((t - s) * HOP for s, t, *_ in segs)
        row.update(syllables=syl, voiced_s=round(voiced, 2), ok=len(segs) == len(expect))
        row['durations'] = [round((t - s) * HOP, 2) for s, t, *_ in segs]
        if row['ok']:
            row['per_syllable'] = [round((seg[1] - seg[0]) * HOP / words[slug]['syllables'], 2)
                                   for slug, seg in zip(expect, segs)]
            # a clip that is far too short or too long for its syllables is a bad split;
            # a batch of one has nothing to split, so only its length is checked;
            # single-syllable words with consonant clusters (e.g. "bland", 0.75 s) can reach ~0.85 s
            row['plausible'] = (row['voiced_s'] <= 1.5 if len(expect) == 1
                                else all(0.06 <= v <= max_per_syllable for v in row['per_syllable']))
            row['ok'] = row['plausible'] and row.get('confidence', min_confidence) >= min_confidence
        report.append(row)
        if row['ok']:
            for slug, seg in zip(expect, cut(a, segs)):
                open(f"src/assets/audio/{slug}.mp3", 'wb').write(to_mp3(resample(seg)))
    json.dump(report, open('.cache/voice-split-report.json', 'w'), indent=1)
    for r in report: print(r)

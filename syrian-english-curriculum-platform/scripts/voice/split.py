"""Split a spoken batch into one clip per word.

The voice engine puts a clear pause between lines, so the words are separated
on the energy envelope. Nothing here needs a model: it is plain DSP, and every
segment is measured and reported so a bad split cannot pass unnoticed.
"""
import json, sys, wave, io
import numpy as np, miniaudio, lameenc

SR = 22050
HOP = 0.01          # 10 ms analysis step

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

def cut(a, segs, before=0.05, after=0.12, fade=0.008):
    out = []
    lead = int(before * 44100); tail = int(after * 44100); f = int(fade * 44100)
    for s, t in segs:
        s0 = max(0, int(s * HOP * 44100) - lead)
        t0 = min(len(a), int(t * HOP * 44100) + tail)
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
    words = {w['slug']: w for w in json.load(open('scripts/voice/words.json'))}
    batches = json.load(open('scripts/voice/batches.json'))
    # every word added to the curriculum after the first pass, in later batches
    batches += json.load(open('scripts/voice/batches-2.json'))
    os.makedirs('src/assets/audio', exist_ok=True)
    report = []
    for b in batches:
        path = f".cache/voice-raw/b{b['batch']}.mp3"
        if not os.path.exists(path):
            report.append({'batch': b['batch'], 'status': 'missing'}); continue
        a = load(path); e = envelope(a); segs = segments(e)
        expect = b['slugs']
        syl = sum(words[s]['syllables'] for s in expect)
        voiced = sum((t - s) * HOP for s, t in segs)
        row = {'batch': b['batch'], 'words': len(expect), 'found': len(segs),
               'syllables': syl, 'voiced_s': round(voiced, 2), 'ok': len(segs) == len(expect)}
        report.append(row)
        if row['ok']:
            for slug, seg in zip(expect, cut(a, segs)):
                open(f"src/assets/audio/{slug}.mp3", 'wb').write(to_mp3(resample(seg)))
        else:
            row['durations'] = [round((t - s) * HOP, 2) for s, t in segs]
    json.dump(report, open('.cache/voice-split-report.json', 'w'), indent=1)
    for r in report: print(r)

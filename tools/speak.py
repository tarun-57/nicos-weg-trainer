"""Records every line of tools/list.js with two Supertonic 3 voices, then listens to each clip with Whisper and
re-records the unclear ones. Clips are cached by voice, speed and text, so reruns only do what changed.
  python speak.py WORKDIR SHARD SHARDS     (WORKDIR holds list.tsv, the voice model x-sup.tbz/ and the recogniser x-asr.tbz/)"""
import sys, os, re, glob, json, wave, hashlib
import numpy as np, sherpa_onnx as s
T, shard, shards = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); C = T + '/clips3'; os.makedirs(C, exist_ok=True)
VOICE = {'f': 1, 'm': 5}; RATE = 24000; SPARE = {'f': (0, 2), 'm': (8, 7)}
kind = lambda pack: 'exam' if re.match(r'x?h\d', pack) else 'study'
want = lambda pack, t: .25 + len(t) / (16 if kind(pack) == 'exam' else 13.5)   # seconds of speech: the model's own speed setting is unreliable for short lines
key = lambda p, v, t: hashlib.md5(f'{VOICE[v]}|{kind(p)}|{t}'.encode()).hexdigest()
d = glob.glob(T + '/x-sup.tbz/*')[0]; w = glob.glob(T + '/x-asr.tbz/*')[0]
tts = s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(supertonic=s.OfflineTtsSupertonicModelConfig(
    f'{d}/duration_predictor.int8.onnx', f'{d}/text_encoder.int8.onnx', f'{d}/vector_estimator.int8.onnx', f'{d}/vocoder.int8.onnx', f'{d}/tts.json', f'{d}/unicode_indexer.bin', f'{d}/voice.bin'), num_threads=1)))
asr = s.OfflineRecognizer.from_whisper(encoder=f'{w}/small-encoder.int8.onnx', decoder=f'{w}/small-decoder.int8.onnx', tokens=f'{w}/small-tokens.txt', language='de', task='transcribe', num_threads=1)
norm = lambda t: re.sub(r'\s+', ' ', re.sub(r'[^\wäöüß ]', ' ', t.lower())).strip()
def edits(a, b):
    p = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        r = [i]
        for j, y in enumerate(b, 1): r.append(min(p[j] + 1, r[-1] + 1, p[j - 1] + (x != y)))
        p = r
    return p[-1]
def resample(x, sr):                                                  # low-pass, then interpolate
    n = np.arange(-48, 49); fc = .46 * RATE / sr; x = np.convolve(x, 2 * fc * np.sinc(2 * fc * n) * np.hamming(97), 'same')
    return np.interp(np.arange(0, len(x) - 1, sr / RATE), np.arange(len(x)), x)
def tidy(x, sr):                                                      # cut silence at both ends, even out loudness
    x = resample(x, sr); e = np.sqrt(np.convolve(x * x, np.ones(240) / 240, 'same')); on = np.where(e > .012 * max(1e-6, np.abs(x).max()) + .002)[0]
    if len(on): x = x[max(0, on[0] - 1200):on[-1] + 2400]
    loud = e[e > .1 * e.max()]; return x * min(.93 / np.abs(x).max(), .12 / np.sqrt((loud ** 2).mean()))
def slower(x, f):                                                      # longer at the same pitch (WSOLA)
    W = 720; H = W // 2; D = 240; n = int(len(x) * f / H); win = .5 - .5 * np.cos(2 * np.pi * np.arange(W) / W); x = np.concatenate([x, np.zeros(2 * W + D)]); out = np.zeros(n * H + 2 * W); out[:W] += x[:W] * np.where(np.arange(W) < H, 1, win); p = 0
    for k in range(1, n):
        t = int(k * H / f); lo = max(0, t - D); ref = x[p + H:p + W]
        if len(ref) < H or t + D + W > len(x): break
        seg = x[lo:t + D + H]; c = np.correlate(seg, ref, 'valid'); e = np.sqrt(np.convolve(seg * seg, np.ones(H), 'valid') + 1e-6); p = lo + int(np.argmax(c / e)); out[k * H:k * H + W] += x[p:p + W] * win
    return out[:int((len(x) - 2 * W - D) * f)]
def listen(x):
    st = asr.create_stream(); st.accept_waveform(RATE, np.concatenate([np.zeros(6000), x, np.zeros(12000)]).astype(np.float32)); asr.decode_stream(st); return st.result.text
jobs = list(dict.fromkeys(tuple(l.rstrip('\n').split('\t')) for l in open(T + '/list.tsv', encoding='utf-8')))[shard::shards]
def record(p, v, t):                                                  # best of several tries: (edits, audio, what the recogniser heard)
    best = None
    for sid, k in [(VOICE[v], k) for k in (1, .96, 1.05, .92, .88, 1.1)] + [(x, k) for x in SPARE[v] for k in (1, .92)]:   # other voices only if the main one stays unclear
        c = s.GenerationConfig(); c.sid = sid; c.speed = (.8 if kind(p) == 'exam' else .66) * k; c.num_steps = 10; c.extra = {'lang': 'de'}
        a = tts.generate(t if t[-1] in '.!?' else t + '.', c); x = tidy(np.array(a.samples), a.sample_rate); z = want(p, t) / (len(x) / RATE - .15)
        if z > 1.04: x = slower(x, min(z, 1.5))
        g = listen(x); e = edits(norm(t), norm(g)) + (2 if z < .68 else 0)          # much too slow usually means odd pauses
        if best is None or e < best[0]: best = (e, x, g)
        if e <= max(1, .05 * len(t)) or (re.search(r'\d', g) and z >= .68): break
    return best
for p, v, t in jobs:
    f = f'{C}/{key(p, v, t)}'
    if os.path.exists(f + '.json'): continue
    parts = [record(p, v, x) for x in (re.split(r'(?<=[.!?])\s+', t) if len(t) > 90 else [t])]          # long texts sentence by sentence
    x = np.concatenate([y for b in parts for y in (b[1], np.zeros(int(.25 * RATE)))][:-1]); best = (sum(b[0] for b in parts), x, ' '.join(b[2] for b in parts))
    with wave.open(f + '.wav', 'wb') as o: o.setnchannels(1); o.setsampwidth(2); o.setframerate(RATE); o.writeframes((best[1] * 32767).astype('<i2').tobytes())
    json.dump({'pack': p, 'voice': v, 'text': t, 'heard': best[2], 'edits': best[0], 'secs': len(best[1]) / RATE, 'want': want(p, t)}, open(f + '.json', 'w'), ensure_ascii=False)

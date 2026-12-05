import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';

const EPISODE_ID = (process.argv[2] || 'ep01').toLowerCase();
const EPISODES_PATH = path.resolve('src/data/episodes.json');
const AUDIO_DIR = path.resolve('public/audio');
const TMP_DIR = path.resolve('public/audio/_tmp');
const PROPS_PATH = path.resolve(`render-props-${EPISODE_ID}.json`);

fs.mkdirSync(AUDIO_DIR, {recursive: true});

const SAMPLE_RATE = 44100;
const FPS = 30;
const INTRO_GAP = 0.3;
const OUTRO_GAP = 1.0;

const episodes = JSON.parse(fs.readFileSync(EPISODES_PATH, 'utf8'));
const ep = episodes.find((e) => e.id === EPISODE_ID);
if (!ep) {
  throw new Error(`Episode "${EPISODE_ID}" tidak ditemukan di src/data/episodes.json`);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const spokenOf = (l) => l.s || l.t;

function getAudioDurationSec(filePath) {
  const out = execFileSync(
    'ffprobe',
    ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', filePath],
    {encoding: 'utf8'}
  ).trim();
  return parseFloat(out);
}

function createSilenceWav(outPath, dur) {
  execFileSync(
    'ffmpeg',
    ['-y', '-f', 'lavfi', '-i', `anullsrc=r=${SAMPLE_RATE}:cl=stereo`, '-t', dur.toFixed(3), '-c:a', 'pcm_s16le', outPath],
    {stdio: 'ignore'}
  );
}

function buildTimeline(voiceDur) {
  const items = [];
  ep.scenes.forEach((sc, si) =>
    sc.lines.forEach((l) => items.push({scene: si, text: l.t, w: spokenOf(l).length + 6}))
  );
  const totalW = items.reduce((a, b) => a + b.w, 0);

  let cur = INTRO_GAP;
  const cues = items.map((it) => {
    const d = (voiceDur * it.w) / totalW;
    const c = {start: cur, end: cur + d, text: it.text, scene: it.scene};
    cur += d;
    return c;
  });
  for (let i = 0; i < cues.length - 1; i++) {
    cues[i].end = cues[i + 1].start - 0.03;
  }

  const rawTotal = Math.ceil((INTRO_GAP + voiceDur + OUTRO_GAP) * FPS);
  const starts = ep.scenes.map((_, si) => {
    if (si === 0) return 0;
    const first = cues.find((c) => c.scene === si);
    return first ? Math.max(0, Math.round((first.start - 0.08) * FPS)) : 0;
  });
  const sceneFrames = starts.map((s, i) =>
    Math.max(40, (i < starts.length - 1 ? starts[i + 1] : rawTotal) - s)
  );

  return {
    sceneFrames,
    cues: cues.map((c) => ({...c, start: +c.start.toFixed(2), end: +c.end.toFixed(2)})),
    totalFrames: sceneFrames.reduce((a, b) => a + b, 0),
  };
}

function finalizeVoiceTrack(voiceWavPath, outMp3Name) {
  fs.mkdirSync(TMP_DIR, {recursive: true});
  const introSil = path.join(TMP_DIR, 'sil_in.wav');
  const outroSil = path.join(TMP_DIR, 'sil_out.wav');
  createSilenceWav(introSil, INTRO_GAP);
  createSilenceWav(outroSil, OUTRO_GAP);

  const voiceDur = getAudioDurationSec(voiceWavPath);
  const listFile = path.join(TMP_DIR, 'concat.txt');
  fs.writeFileSync(
    listFile,
    [introSil, voiceWavPath, outroSil].map((p) => `file '${p.replace(/\\/g, '/')}'`).join('\n')
  );

  const outMp3 = path.join(AUDIO_DIR, outMp3Name);
  execFileSync(
    'ffmpeg',
    ['-y', '-f', 'concat', '-safe', '0', '-i', listFile, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-codec:a', 'libmp3lame', '-q:a', '2', outMp3],
    {stdio: 'inherit'}
  );

  fs.rmSync(TMP_DIR, {recursive: true, force: true});
  return buildTimeline(voiceDur);
}

async function generateGeminiSingleCall(apiKey, voiceName, outMp3Name) {
  fs.rmSync(TMP_DIR, {recursive: true, force: true});
  fs.mkdirSync(TMP_DIR, {recursive: true});

  const fullScript = ep.scenes
    .flatMap((sc) => sc.lines)
    .map((l) => spokenOf(l))
    .join(' ');

  const prompt =
    'Bacakan naskah edukasi Excel untuk TikTok ini dalam Bahasa Indonesia yang sangat natural, santai, ceria, cepat, dan tidak kaku seperti kreator edukasi muda Indonesia (gaya Gen-Z ramah dan antusias): "' +
    fullScript +
    '"';

  console.log(`[Gemini TTS] Generating ${EPISODE_ID} (${ep.title}) in 1 API call with voice "${voiceName}"...`);
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${encodeURIComponent(apiKey)}`;

  let lastErr;
  for (let attempt = 1; attempt <= 3; attempt++) {
    const res = await fetch(url, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        contents: [{parts: [{text: prompt}]}],
        generationConfig: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {voiceName},
            },
          },
        },
      }),
    });

    if (res.status === 429 || res.status >= 500) {
      const errText = await res.text();
      lastErr = new Error(`Gemini TTS HTTP ${res.status}: ${errText}`);
      if (errText.includes('PerDay') || errText.includes('daily')) throw lastErr;
      const waitMs = attempt * 20000;
      console.log(`[Gemini TTS] Temporary ${res.status}. Retrying in ${waitMs / 1000}s...`);
      await sleep(waitMs);
      continue;
    }

    if (!res.ok) {
      throw new Error(`Gemini TTS API error (${res.status}): ${await res.text()}`);
    }

    const json = await res.json();
    const inlineData = json?.candidates?.[0]?.content?.parts?.find((p) => p.inlineData)?.inlineData;
    if (!inlineData?.data) throw new Error('Gemini TTS returned no audio data.');

    const mime = inlineData.mimeType || 'audio/L16;codec=pcm;rate=24000';
    const rateMatch = mime.match(/rate=(\d+)/);
    const inputRate = rateMatch ? rateMatch[1] : '24000';

    const rawPath = path.join(TMP_DIR, 'voice.pcm');
    const wavPath = path.join(TMP_DIR, 'voice.wav');
    fs.writeFileSync(rawPath, Buffer.from(inlineData.data, 'base64'));

    const inArgs =
      mime.includes('L16') || mime.includes('pcm')
        ? ['-f', 's16le', '-ar', inputRate, '-ac', '1', '-i', rawPath]
        : ['-i', rawPath];

    execFileSync(
      'ffmpeg',
      [
        '-y',
        ...inArgs,
        '-ar',
        String(SAMPLE_RATE),
        '-ac',
        '2',
        '-af',
        'silenceremove=start_periods=1:start_silence=0.05:start_threshold=-45dB',
        '-c:a',
        'pcm_s16le',
        wavPath,
      ],
      {stdio: 'ignore'}
    );
    fs.unlinkSync(rawPath);
    return finalizeVoiceTrack(wavPath, outMp3Name);
  }

  throw lastErr || new Error('Gemini TTS failed.');
}

function writeStereoWav(filePath, left, right) {
  const n = left.length;
  const dataSize = n * 4;
  const buf = Buffer.alloc(44 + dataSize);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataSize, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(SAMPLE_RATE, 24);
  buf.writeUInt32LE(SAMPLE_RATE * 4, 28);
  buf.writeUInt16LE(4, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(dataSize, 40);

  let off = 44;
  for (let i = 0; i < n; i++) {
    buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, left[i])) * 32767), off);
    buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, right[i])) * 32767), off + 2);
    off += 4;
  }
  fs.writeFileSync(filePath, buf);
}

function wavToMp3(wavPath, mp3Path) {
  execFileSync('ffmpeg', ['-y', '-i', wavPath, '-codec:a', 'libmp3lame', '-q:a', '3', mp3Path], {stdio: 'ignore'});
  fs.unlinkSync(wavPath);
}

/** Upbeat 112 BPM Pop / Chill-Hop Groove BGM */
function generateUpbeatBgm(outMp3, durationSec = 75) {
  const total = SAMPLE_RATE * durationSec;
  const left = new Float32Array(total);
  const right = new Float32Array(total);

  const bpm = 112;
  const beatDur = 60 / bpm;
  const stepDur = beatDur / 4;
  const barDur = beatDur * 4;

  const chords = [
    [174.61, 220.0, 261.63, 329.63],
    [196.0, 246.94, 293.66, 329.63],
    [164.81, 196.0, 246.94, 293.66],
    [220.0, 261.63, 329.63, 392.0],
  ];
  const bassRoots = [87.31, 98.0, 82.41, 110.0];
  const melodyBar = [523.25, 0, 659.25, 0, 587.33, 0, 523.25, 440.0, 0, 523.25, 659.25, 0, 783.99, 0, 659.25, 0];
  const kickPattern = [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 0, 0];
  const clapPattern = [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0];
  const hatPattern = [0.6, 0.25, 0.8, 0.25, 0.6, 0.25, 0.9, 0.35, 0.6, 0.25, 0.8, 0.25, 0.6, 0.25, 0.95, 0.4];

  let seed = 2026;
  const nextRand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed / 2147483647) * 2 - 1;
  };
  let hpPrev = 0;
  let hpNoisePrev = 0;

  for (let i = 0; i < total; i++) {
    const t = i / SAMPLE_RATE;
    const barIdx = Math.floor(t / barDur);
    const chordIdx = barIdx % chords.length;
    const barTime = t % barDur;
    const stepIdx = Math.floor(barTime / stepDur) % 16;
    const stepTime = barTime % stepDur;

    const chord = chords[chordIdx];
    const bassFreq = bassRoots[chordIdx];

    const chordEnv =
      Math.min(1, barTime / 0.04) * Math.exp(-barTime * 1.1) * 0.65 +
      (barTime > beatDur * 2.5 ? Math.exp(-(barTime - beatDur * 2.5) * 2.2) * 0.35 : 0);

    let padL = 0;
    let padR = 0;
    for (let n = 0; n < chord.length; n++) {
      const f = chord[n];
      const fm = Math.sin(2 * Math.PI * f * 2 * t) * 0.25 * Math.exp(-barTime * 3);
      const tone = Math.sin(2 * Math.PI * f * t + fm);
      const pan = n % 2 === 0 ? 0.65 : 0.35;
      padL += tone * pan;
      padR += tone * (1 - pan);
    }
    padL = (padL / chord.length) * chordEnv * 0.28;
    padR = (padR / chord.length) * chordEnv * 0.28;

    let leadL = 0;
    let leadR = 0;
    const mFreq = melodyBar[stepIdx];
    if (mFreq > 0) {
      const mEnv = Math.exp(-stepTime * 14);
      const val =
        (Math.sin(2 * Math.PI * mFreq * t) * 0.8 + Math.sin(2 * Math.PI * mFreq * 3 * t) * 0.12 * Math.exp(-stepTime * 28)) *
        mEnv *
        0.16;
      leadL = val * (stepIdx % 4 < 2 ? 0.7 : 0.3);
      leadR = val * (stepIdx % 4 < 2 ? 0.3 : 0.7);
    }

    const bassGate = kickPattern[stepIdx] ? 1.0 : stepIdx % 4 === 2 ? 0.55 : 0.2;
    const bass =
      (Math.sin(2 * Math.PI * bassFreq * t) * 0.8 + Math.sin(2 * Math.PI * bassFreq * 2 * t) * 0.2) *
      Math.exp(-stepTime * 6.5) *
      bassGate *
      0.34;

    let kick = 0;
    if (kickPattern[stepIdx] && stepTime < 0.16) {
      const kFreq = 135 * Math.exp(-stepTime * 34) + 46;
      kick = Math.sin(2 * Math.PI * kFreq * stepTime) * Math.exp(-stepTime * 20) * 0.38;
    }

    const white = nextRand();
    const hp = 0.85 * (hpPrev + white - hpNoisePrev);
    hpPrev = hp;
    hpNoisePrev = white;

    let clap = 0;
    if (clapPattern[stepIdx] && stepTime < 0.12) {
      const snap = Math.sin(2 * Math.PI * 190 * stepTime) * Math.exp(-stepTime * 35) * 0.25;
      clap = (hp * Math.exp(-stepTime * 28) * 0.22 + snap) * 0.85;
    }
    const hat = hp * Math.exp(-stepTime * 55) * hatPattern[stepIdx] * 0.09;

    left[i] = Math.tanh((padL + leadL + bass + kick + clap * 0.95 + hat * 0.8) * 1.1);
    right[i] = Math.tanh((padR + leadR + bass + kick + clap * 1.05 + hat * 1.2) * 1.1);
  }

  const tmp = path.join(AUDIO_DIR, '_tmp_bgm.wav');
  writeStereoWav(tmp, left, right);
  wavToMp3(tmp, outMp3);
}

function generateWhooshSfx() {
  const dur = 0.4;
  const n = Math.floor(SAMPLE_RATE * dur);
  const l = new Float32Array(n);
  const r = new Float32Array(n);
  let seed = 42;
  let prev = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    seed = (seed * 16807) % 2147483647;
    const white = (seed / 2147483647) * 2 - 1;
    const env = Math.sin((t / dur) * Math.PI);
    prev = prev * 0.86 + white * 0.14;
    l[i] = prev * env * 0.5;
    r[i] = prev * env * 0.5;
  }
  const tmp = path.join(AUDIO_DIR, '_tmp_whoosh.wav');
  writeStereoWav(tmp, l, r);
  wavToMp3(tmp, path.join(AUDIO_DIR, 'sfx_whoosh.mp3'));
}

function findFirstExisting(base, exts) {
  for (const ext of exts) {
    const p = path.join(AUDIO_DIR, `${base}.${ext}`);
    if (fs.existsSync(p)) return p;
  }
  return null;
}

async function main() {
  const geminiKey = (process.env.GEMINI_API_KEY || '').trim();
  const geminiVoice = (process.env.GEMINI_VOICE_NAME || 'Puck').trim();
  const voiceFile = `vo_${EPISODE_ID}_ready.mp3`;

  let hasVoiceover = false;
  let timeline = {};

  // PRIORITY 0: Zero-quota cached voiceover (public/audio/vo_cached_ep01.mp3)
  const cached = findFirstExisting(`vo_cached_${EPISODE_ID}`, ['mp3', 'wav', 'm4a']);
  if (cached) {
    console.log(`Found cached voiceover (${cached}) — 0 Gemini API calls used!`);
    fs.mkdirSync(TMP_DIR, {recursive: true});
    const tmpWav = path.join(TMP_DIR, 'cached.wav');
    execFileSync('ffmpeg', ['-y', '-i', cached, '-ar', String(SAMPLE_RATE), '-ac', '2', '-c:a', 'pcm_s16le', tmpWav], {
      stdio: 'ignore',
    });
    timeline = finalizeVoiceTrack(tmpWav, voiceFile);
    hasVoiceover = true;
  }

  // PRIORITY 1: Gemini TTS (Puck) — 1 single API call per episode!
  if (!hasVoiceover && geminiKey) {
    timeline = await generateGeminiSingleCall(geminiKey, geminiVoice, voiceFile);
    hasVoiceover = true;
  }

  // BGM (custom or auto-generated 112 BPM groove)
  const bgmCustom = findFirstExisting('bgm', ['mp3', 'wav', 'm4a']);
  const bgmOut = path.join(AUDIO_DIR, 'bgm_ready.mp3');
  if (bgmCustom) {
    execFileSync('ffmpeg', ['-y', '-i', bgmCustom, '-af', 'loudnorm=I=-18:TP=-2:LRA=11', '-codec:a', 'libmp3lame', '-q:a', '3', bgmOut], {
      stdio: 'ignore',
    });
  } else {
    generateUpbeatBgm(bgmOut, 75);
  }

  generateWhooshSfx();

  const props = {
    episodeId: EPISODE_ID,
    hasVoiceover,
    hasBgm: true,
    hasSfx: true,
    voiceFile: hasVoiceover ? voiceFile : undefined,
    ...timeline,
  };
  fs.writeFileSync(PROPS_PATH, JSON.stringify(props, null, 2));
  console.log(`Audio ready for ${EPISODE_ID}! Total frames: ${props.totalFrames || 'estimated'}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

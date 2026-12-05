import fs from 'node:fs';
import path from 'node:path';
import {execFileSync, spawnSync} from 'node:child_process';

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

/**
 * Detect natural speech pause midpoints in the actual voiceover WAV using ffmpeg silencedetect.
 * This lets us snap sentence transitions to REAL pauses in Gemini Puck's speech!
 */
function detectPausesSec(wavPath) {
  const res = spawnSync(
    'ffmpeg',
    ['-i', wavPath, '-af', 'silencedetect=noise=-34dB:d=0.14', '-f', 'null', '-'],
    {encoding: 'utf8'}
  );
  return parseSilences((res.stderr || '') + '\n' + (res.stdout || ''));
}

function parseSilences(logText) {
  const pauses = [];
  const lines = logText.split(/\r?\n/);
  let currentStart = null;
  for (const line of lines) {
    const sMatch = line.match(/silence_start:\s*([0-9.]+)/);
    if (sMatch) {
      currentStart = parseFloat(sMatch[1]);
    }
    const eMatch = line.match(/silence_end:\s*([0-9.]+)\s*\|\s*silence_duration:\s*([0-9.]+)/);
    if (eMatch && currentStart !== null) {
      const end = parseFloat(eMatch[1]);
      const dur = parseFloat(eMatch[2]);
      pauses.push({start: currentStart, end, mid: (currentStart + end) / 2, dur});
      currentStart = null;
    }
  }
  return pauses;
}

/**
 * Estimate spoken duration weight accurately (words + syllables + punctuation pauses)
 */
function spokenWeight(text) {
  const clean = text.trim();
  const baseChars = clean.replace(/[^a-zA-Z0-9]/g, '').length;
  const commas = (clean.match(/[,;:]/g) || []).length * 4.5;
  const stops = (clean.match(/[.!?]/g) || []).length * 9.5;
  return Math.max(8, baseChars + commas + stops);
}

function buildTimeline(voiceDur, pauses = []) {
  const items = [];
  ep.scenes.forEach((sc, si) =>
    sc.lines.forEach((l) => items.push({scene: si, text: l.t, w: spokenWeight(spokenOf(l))}))
  );
  const totalW = items.reduce((a, b) => a + b.w, 0);

  // Step 1: Compute initial proportional boundaries in voice-relative seconds [0..voiceDur]
  const rawBounds = [0];
  let acc = 0;
  for (const it of items) {
    acc += (voiceDur * it.w) / totalW;
    rawBounds.push(acc);
  }
  rawBounds[rawBounds.length - 1] = voiceDur;

  // Step 2: Snap internal sentence boundaries to nearest REAL detected silence pause (within ±0.85s)
  const snapped = [...rawBounds];
  const usedPauseIdx = new Set();
  for (let i = 1; i < snapped.length - 1; i++) {
    const target = snapped[i];
    const minAllowed = snapped[i - 1] + 0.55;
    const maxAllowed = rawBounds[i + 1] - 0.55;
    let bestIdx = -1;
    let bestScore = Infinity;

    for (let p = 0; p < pauses.length; p++) {
      if (usedPauseIdx.has(p)) continue;
      const mid = pauses[p].mid;
      if (mid < minAllowed || mid > maxAllowed) continue;
      const dist = Math.abs(mid - target);
      if (dist <= 0.85) {
        // Prefer closer pauses, slightly favoring longer pauses at scene boundaries
        const score = dist - Math.min(0.18, pauses[p].dur * 0.25);
        if (score < bestScore) {
          bestScore = score;
          bestIdx = p;
        }
      }
    }

    if (bestIdx !== -1) {
      snapped[i] = pauses[bestIdx].mid;
      usedPauseIdx.add(bestIdx);
    }
  }

  // Step 3: Build final cues shifted by INTRO_GAP
  const cues = items.map((it, i) => ({
    start: +(INTRO_GAP + snapped[i]).toFixed(2),
    end: +(INTRO_GAP + snapped[i + 1] - (i < items.length - 1 ? 0.04 : 0)).toFixed(2),
    text: it.text,
    scene: it.scene,
  }));

  const rawTotal = Math.ceil((INTRO_GAP + voiceDur + OUTRO_GAP) * FPS);
  const starts = ep.scenes.map((_, si) => {
    if (si === 0) return 0;
    const first = cues.find((c) => c.scene === si);
    return first ? Math.max(0, Math.round((first.start - 0.06) * FPS)) : 0;
  });
  const sceneFrames = starts.map((s, i) =>
    Math.max(40, (i < starts.length - 1 ? starts[i + 1] : rawTotal) - s)
  );

  console.log(`[Sync] Detected ${pauses.length} natural pauses, snapped ${usedPauseIdx.size}/${items.length - 1} cue boundaries!`);

  return {
    sceneFrames,
    cues,
    totalFrames: sceneFrames.reduce((a, b) => a + b, 0),
  };
}

function finalizeVoiceTrack(voiceWavPath, outMp3Name) {
  fs.mkdirSync(TMP_DIR, {recursive: true});

  // Always trim BOTH leading & trailing silence first (prevents double-padding on cached MP3s!)
  const trimmedWav = path.join(TMP_DIR, 'trimmed.wav');
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-i',
      voiceWavPath,
      '-af',
      'silenceremove=start_periods=1:start_silence=0.04:start_threshold=-42dB,areverse,silenceremove=start_periods=1:start_silence=0.04:start_threshold=-42dB,areverse',
      '-ar',
      String(SAMPLE_RATE),
      '-ac',
      '2',
      '-c:a',
      'pcm_s16le',
      trimmedWav,
    ],
    {stdio: 'ignore'}
  );

  const voiceDur = getAudioDurationSec(trimmedWav);
  const pauses = detectPausesSec(trimmedWav);

  const introSil = path.join(TMP_DIR, 'sil_in.wav');
  const outroSil = path.join(TMP_DIR, 'sil_out.wav');
  createSilenceWav(introSil, INTRO_GAP);
  createSilenceWav(outroSil, OUTRO_GAP);

  const listFile = path.join(TMP_DIR, 'concat.txt');
  fs.writeFileSync(
    listFile,
    [introSil, trimmedWav, outroSil].map((p) => `file '${p.replace(/\\/g, '/')}'`).join('\n')
  );

  const outMp3 = path.join(AUDIO_DIR, outMp3Name);
  execFileSync(
    'ffmpeg',
    ['-y', '-f', 'concat', '-safe', '0', '-i', listFile, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-codec:a', 'libmp3lame', '-q:a', '2', outMp3],
    {stdio: 'inherit'}
  );

  fs.rmSync(TMP_DIR, {recursive: true, force: true});
  return buildTimeline(voiceDur, pauses);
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

/**
 * Soft, Warm, Silky Lo-Fi Ambient Piano Pad (82 BPM, ZERO harsh drums/hi-hats!)
 * Low-passed via ffmpeg (1600Hz) so it sounds warm, cozy, and soothing behind narration.
 */
function generateUpbeatBgm(outMp3, durationSec = 75) {
  const total = SAMPLE_RATE * durationSec;
  const left = new Float32Array(total);
  const right = new Float32Array(total);

  const bpm = 82;
  const barDur = (60 / bpm) * 4;

  // Warm jazz/lo-fi piano chords: Cmaj9 -> Am9 -> Fmaj9 -> G6
  const chords = [
    [130.81, 164.81, 196.0, 246.94, 293.66], // Cmaj9
    [110.0, 164.81, 196.0, 246.94, 261.63],  // Am9
    [87.31, 130.81, 164.81, 196.0, 220.0],   // Fmaj9
    [98.0, 146.83, 164.81, 196.0, 246.94],   // G6
  ];

  // Simple 1-pole lowpass state for silky smooth warmth
  let lpL = 0;
  let lpR = 0;
  const alpha = 0.08;

  for (let i = 0; i < total; i++) {
    const t = i / SAMPLE_RATE;
    const barIdx = Math.floor(t / barDur);
    const chord = chords[barIdx % chords.length];
    const barTime = t % barDur;

    // Gentle swell in & smooth fade across each bar (no clicks, no sharp attacks)
    const env = Math.sin((barTime / barDur) * Math.PI) * 0.65 + 0.35;
    const tremolo = 0.92 + 0.08 * Math.sin(2 * Math.PI * 1.4 * t);

    let rawL = 0;
    let rawR = 0;
    for (let n = 0; n < chord.length; n++) {
      const f = chord[n];
      // Slight gentle chorus detune for lush warm stereo width
      const sL = Math.sin(2 * Math.PI * (f - 0.18) * t);
      const sR = Math.sin(2 * Math.PI * (f + 0.18) * t);
      const weight = n === 0 ? 0.38 : 0.22;
      rawL += sL * weight;
      rawR += sR * weight;
    }

    // Soft gentle bell-less electric piano touch on beat 1 & 3
    const halfBarTime = barTime % (barDur / 2);
    const keyNote = chord[(barIdx + (barTime > barDur / 2 ? 3 : 2)) % chord.length] * 2;
    const keyEnv = Math.min(1, halfBarTime / 0.08) * Math.exp(-halfBarTime * 2.2);
    const keyTone = Math.sin(2 * Math.PI * keyNote * t) * keyEnv * 0.12;

    const targetL = (rawL * env * tremolo + keyTone * 0.6) * 0.32;
    const targetR = (rawR * env * tremolo + keyTone * 0.4) * 0.32;

    lpL = lpL + alpha * (targetL - lpL);
    lpR = lpR + alpha * (targetR - lpR);

    left[i] = lpL;
    right[i] = lpR;
  }

  const tmp = path.join(AUDIO_DIR, '_tmp_bgm.wav');
  writeStereoWav(tmp, left, right);
  execFileSync(
    'ffmpeg',
    ['-y', '-i', tmp, '-af', 'lowpass=f=1500,loudnorm=I=-22:TP=-3:LRA=11', '-codec:a', 'libmp3lame', '-q:a', '3', outMp3],
    {stdio: 'ignore'}
  );
  fs.unlinkSync(tmp);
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

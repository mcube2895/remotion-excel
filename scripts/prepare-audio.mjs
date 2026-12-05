import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';

const AUDIO_DIR = path.resolve('public/audio');
const TMP_TTS_DIR = path.resolve('public/audio/_tts_tmp');

fs.mkdirSync(AUDIO_DIR, {recursive: true});

const SAMPLE_RATE = 44100;
const FPS = 30;

// CLI arg: node scripts/prepare-audio.mjs video1 | video2
const VIDEO_ID = (process.argv[2] || 'video1').toLowerCase();
const PROPS_PATH = path.resolve(`render-props-${VIDEO_ID}.json`);
const LEGACY_PROPS_PATH = path.resolve('render-props.json');

const VIDEOS = {
  video1: {
    outputMp3: 'vo_video1_ready.mp3',
    cacheBase: 'vo_cached_video1',
    recordedBase: 'vo_video1',
    sceneLabels: [
      '01 • Masalah Gaji',
      '02 • Kebocoran Halus',
      '03 • Pembagi Otomatis',
      '04 • Alarm Over Budget',
      '05 • 7 Tab Lengkap',
      '06 • Promo Lynk.id',
    ],
    promptStyle:
      'Bacakan seluruh naskah video TikTok ini dalam Bahasa Indonesia yang sangat natural, tidak kaku, ekspresif seperti konten kreator finansial muda Indonesia. Mulai dengan nada kaget di dua kalimat pertama, lalu santai menjelaskan, tegas saat menyebut alarm OVER BUDGET, dan semangat persuasif di akhir promo',
    lines: [
      {
        id: 1,
        sceneIndex: 0,
        text: 'Baru tanggal 15... tapi saldo rekening udah tinggal segini?!',
        spokenText: 'Baru tanggal lima belas, tapi saldo rekening udah tinggal segini?!',
        highlight: 'tanggal 15',
        expression: 'shocked',
      },
      {
        id: 2,
        sceneIndex: 0,
        text: 'Tiap bulan rasanya gaji cuma numpang lewat doang ya!',
        highlight: 'numpang lewat',
        expression: 'shocked',
      },
      {
        id: 3,
        sceneIndex: 1,
        text: 'Aslinya, bukan karena gajimu kurang — tapi karena nggak langsung dibagi posnya.',
        highlight: 'nggak langsung dibagi',
        expression: 'explaining',
      },
      {
        id: 4,
        sceneIndex: 1,
        text: 'Akhirnya bocor halus ke kopi, checkout impulsif, sampai cicilan yang menumpuk!',
        highlight: 'bocor halus',
        expression: 'warning',
      },
      {
        id: 5,
        sceneIndex: 2,
        text: 'Makanya, mulai gajian besok pakai sistem otomatis ini dari KalaDigital.',
        spokenText: 'Makanya, mulai gajian besok pakai sistem otomatis ini dari Kala Digital.',
        highlight: 'sistem otomatis',
        expression: 'pointing',
      },
      {
        id: 6,
        sceneIndex: 2,
        text: 'Kamu cukup ketik angka gajimu di kotak kuning — mau 5 juta atau 8 juta...',
        spokenText: 'Kamu cukup ketik angka gajimu di kotak kuning, mau lima juta atau delapan juta.',
        highlight: 'kotak kuning',
        expression: 'pointing',
      },
      {
        id: 7,
        sceneIndex: 2,
        text: 'Kebutuhan, jajan, tabungan, cicilan, dan grafik 12 bulan langsung kebagi otomatis!',
        spokenText:
          'Kebutuhan, jajan, tabungan, cicilan, dan grafik dua belas bulan langsung kebagi otomatis!',
        highlight: 'langsung kebagi otomatis',
        expression: 'excited',
      },
      {
        id: 8,
        sceneIndex: 3,
        text: 'Yang paling ampuh: ada rem otomatis biar kamu nggak kalap belanja!',
        highlight: 'rem otomatis',
        expression: 'explaining',
      },
      {
        id: 9,
        sceneIndex: 3,
        text: 'Tinggal catat jajan di jurnal harian — butuh kurang dari 2 menit sehari kok!',
        spokenText: 'Tinggal catat jajan di jurnal harian, butuh kurang dari dua menit sehari kok!',
        highlight: '2 menit sehari',
        expression: 'pointing',
      },
      {
        id: 10,
        sceneIndex: 3,
        text: 'Begitu jatah jajan lewat batas, alarm OVER BUDGET langsung nyala merah!',
        highlight: 'OVER BUDGET',
        expression: 'warning',
      },
      {
        id: 11,
        sceneIndex: 4,
        text: 'Total ada 7 tab otomatis plus 7 grafik visual dalam satu file rapi.',
        spokenText: 'Total ada tujuh tab otomatis plus tujuh grafik visual dalam satu file rapi.',
        highlight: '7 tab otomatis',
        expression: 'pointing',
      },
      {
        id: 12,
        sceneIndex: 4,
        text: 'Mulai dari target Dana Darurat, hitung kapan bebas utang, sampai Kekayaan Bersih.',
        highlight: 'bebas utang',
        expression: 'excited',
      },
      {
        id: 13,
        sceneIndex: 4,
        text: 'Bisa dipakai di Excel laptop maupun Google Sheets di HP — tanpa jago rumus!',
        highlight: 'Excel & Google Sheets',
        expression: 'explaining',
      },
      {
        id: 14,
        sceneIndex: 5,
        text: 'Mumpung promo peluncuran, cuma 49 ribu aja — sekali bayar pakai selamanya!',
        spokenText:
          'Mumpung promo peluncuran, cuma empat puluh sembilan ribu aja, sekali bayar pakai selamanya!',
        highlight: 'cuma 49 ribu',
        expression: 'excited',
      },
      {
        id: 15,
        sceneIndex: 5,
        text: 'Mau coba yang versi GRATIS nol rupiah dulu? Ada juga di paling atas etalase!',
        highlight: 'GRATIS nol rupiah',
        expression: 'pointing',
      },
      {
        id: 16,
        sceneIndex: 5,
        text: 'Langsung klik link di bio @kaladigital.id sekarang sebelum harga normal!',
        spokenText: 'Langsung klik link di bio Kala Digital sekarang sebelum harga normal!',
        highlight: '@kaladigital.id',
        expression: 'excited',
      },
    ],
  },
  video2: {
    outputMp3: 'vo_video2_ready.mp3',
    cacheBase: 'vo_cached_video2',
    recordedBase: 'vo_video2',
    sceneLabels: [
      '01 • Masalah Cicilan',
      '02 • Rumus Fleksibel',
      '03 • Simulasi 50/20/15/15',
      '04 • Debt Snowball',
      '05 • Tetap Bisa Nabung',
      '06 • Promo Lynk.id',
    ],
    promptStyle:
      'Bacakan seluruh naskah video TikTok ini dalam Bahasa Indonesia yang sangat natural, enerjik, ramah, dan tidak kaku seperti konten kreator finansial muda Indonesia. Mulai dengan nada penasaran & relatable soal cicilan, tegas saat melarang rumus 50-30-20 yang kaku, antusias saat menjelaskan simulasi dan BEBAS UTANG, lalu persuasif di penutup',
    lines: [
      {
        id: 1,
        sceneIndex: 0,
        text: 'Masih punya cicilan motor atau PayLater, tapi pengen tetap bisa nabung?',
        spokenText: 'Masih punya cicilan motor atau paylater, tapi pengen tetap bisa nabung?',
        highlight: 'cicilan motor atau PayLater',
        expression: 'shocked',
      },
      {
        id: 2,
        sceneIndex: 0,
        text: 'Baru gajian... eh langsung habis kepotong tagihan tiap bulan!',
        highlight: 'kepotong tagihan',
        expression: 'shocked',
      },
      {
        id: 3,
        sceneIndex: 1,
        text: 'Stop pakai rumus 50-30-20 yang kaku kalau kamu lagi ada cicilan!',
        spokenText:
          'Stop pakai rumus lima puluh, tiga puluh, dua puluh yang kaku kalau kamu lagi ada cicilan!',
        highlight: '50-30-20 yang kaku',
        expression: 'warning',
      },
      {
        id: 4,
        sceneIndex: 1,
        text: 'Porsi gaya hidupnya harus digeser dulu biar utang cepat lunas tanpa bikin stres.',
        highlight: 'utang cepat lunas',
        expression: 'explaining',
      },
      {
        id: 5,
        sceneIndex: 2,
        text: 'Di template KalaDigital, kamu bebas geser persentase gaji sesuai kondisimu.',
        spokenText: 'Di template Kala Digital, kamu bebas geser persentase gaji sesuai kondisimu.',
        highlight: 'geser persentase gaji',
        expression: 'pointing',
      },
      {
        id: 6,
        sceneIndex: 2,
        text: 'Misal gaji 6 juta: 50% kebutuhan, 20% cicilan, 15% tabungan, dan 15% jajan.',
        spokenText:
          'Misal gaji enam juta: lima puluh persen kebutuhan, dua puluh persen cicilan, lima belas persen tabungan, dan lima belas persen jajan.',
        highlight: '50% • 20% • 15% • 15%',
        expression: 'pointing',
      },
      {
        id: 7,
        sceneIndex: 2,
        text: 'Tinggal ketik di kotak kuning, semua jatah dan grafiknya langsung kebagi otomatis!',
        highlight: 'langsung kebagi otomatis',
        expression: 'excited',
      },
      {
        id: 8,
        sceneIndex: 3,
        text: 'Lalu buka tab Cicilan & Utang buat pantau semua tagihanmu di satu tempat.',
        highlight: 'tab Cicilan & Utang',
        expression: 'pointing',
      },
      {
        id: 9,
        sceneIndex: 3,
        text: 'Pakai metode Debt Snowball — lunasi dari yang terkecil dulu biar makin semangat!',
        spokenText: 'Pakai metode Debt Snowball, lunasi dari yang terkecil dulu biar makin semangat!',
        highlight: 'Debt Snowball',
        expression: 'explaining',
      },
      {
        id: 10,
        sceneIndex: 3,
        text: 'Sisa pokok dan sisa bulannya terhitung otomatis sampai muncul status BEBAS UTANG!',
        highlight: 'BEBAS UTANG',
        expression: 'excited',
      },
      {
        id: 11,
        sceneIndex: 4,
        text: 'Enaknya lagi: cicilan beres, tabunganmu tetap jalan Rp 900 ribu tiap bulan!',
        spokenText: 'Enaknya lagi, cicilan beres, tabunganmu tetap jalan sembilan ratus ribu tiap bulan!',
        highlight: 'Rp 900 ribu tiap bulan',
        expression: 'excited',
      },
      {
        id: 12,
        sceneIndex: 4,
        text: 'Setahun bisa kumpul 10,8 juta! Semua terpantau di 7 tab otomatis Excel & Google Sheets.',
        spokenText:
          'Setahun bisa kumpul sepuluh koma delapan juta! Semua terpantau di tujuh tab otomatis Excel dan Google Sheets.',
        highlight: '10,8 juta',
        expression: 'pointing',
      },
      {
        id: 13,
        sceneIndex: 5,
        text: 'Cuma 49 ribu sekali bayar untuk selamanya — tanpa biaya langganan bulanan!',
        spokenText:
          'Cuma empat puluh sembilan ribu sekali bayar untuk selamanya, tanpa biaya langganan bulanan!',
        highlight: 'Cuma 49 ribu',
        expression: 'excited',
      },
      {
        id: 14,
        sceneIndex: 5,
        text: 'Ada versi GRATIS nol rupiah juga! Klik link di bio @kaladigital.id sekarang ya!',
        spokenText: 'Ada versi gratis nol rupiah juga! Klik link di bio Kala Digital sekarang ya!',
        highlight: '@kaladigital.id',
        expression: 'excited',
      },
    ],
  },
};

const activeVideo = VIDEOS[VIDEO_ID];
if (!activeVideo) {
  throw new Error(`Unknown video id "${VIDEO_ID}". Supported: ${Object.keys(VIDEOS).join(', ')}`);
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function getAudioDurationSec(filePath) {
  const out = execFileSync(
    'ffprobe',
    [
      '-v',
      'error',
      '-show_entries',
      'format=duration',
      '-of',
      'default=noprint_wrappers=1:nokey=1',
      filePath,
    ],
    {encoding: 'utf8'}
  ).trim();
  return parseFloat(out);
}

function createSilenceWav(outPath, durationSec) {
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-f',
      'lavfi',
      '-i',
      `anullsrc=r=${SAMPLE_RATE}:cl=stereo`,
      '-t',
      durationSec.toFixed(3),
      '-c:a',
      'pcm_s16le',
      outPath,
    ],
    {stdio: 'ignore'}
  );
}

async function buildGeminiSingleCallVoiceover(apiKey, voiceName) {
  fs.rmSync(TMP_TTS_DIR, {recursive: true, force: true});
  fs.mkdirSync(TMP_TTS_DIR, {recursive: true});

  const INTRO_GAP = 0.25;
  const OUTRO_GAP = 1.2;

  const fullSpokenScript = activeVideo.lines.map((l) => l.spokenText || l.text).join(' ');
  const fullPrompt = `${activeVideo.promptStyle}: "${fullSpokenScript}"`;

  const voiceWav = path.join(TMP_TTS_DIR, 'full_voice.wav');
  console.log(`[Gemini TTS] Generating ${VIDEO_ID} in 1 single API call (voice: ${voiceName})...`);

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${encodeURIComponent(apiKey)}`;

  let lastErr;
  let success = false;
  for (let attempt = 1; attempt <= 3; attempt++) {
    const res = await fetch(url, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        contents: [{parts: [{text: fullPrompt}]}],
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
      if (errText.includes('PerDay') || errText.includes('daily')) {
        throw lastErr;
      }
      const waitMs = attempt * 20000;
      console.log(`[Gemini TTS] Temporary 429/5xx. Waiting ${waitMs / 1000}s before retry ${attempt}/3...`);
      await sleep(waitMs);
      continue;
    }

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Gemini TTS API error (${res.status}): ${errText}`);
    }

    const json = await res.json();
    const inlineData = json?.candidates?.[0]?.content?.parts?.find((p) => p.inlineData)?.inlineData;
    if (!inlineData?.data) {
      throw new Error('Gemini TTS returned no audio data.');
    }

    const mime = inlineData.mimeType || 'audio/L16;codec=pcm;rate=24000';
    const rateMatch = mime.match(/rate=(\d+)/);
    const inputRate = rateMatch ? rateMatch[1] : '24000';
    const rawBuf = Buffer.from(inlineData.data, 'base64');

    const rawPath = path.join(TMP_TTS_DIR, 'full_voice.pcm');
    fs.writeFileSync(rawPath, rawBuf);

    const inputArgs =
      mime.includes('L16') || mime.includes('pcm')
        ? ['-f', 's16le', '-ar', inputRate, '-ac', '1', '-i', rawPath]
        : ['-i', rawPath];

    execFileSync(
      'ffmpeg',
      [
        '-y',
        ...inputArgs,
        '-ar',
        String(SAMPLE_RATE),
        '-ac',
        '2',
        '-af',
        'silenceremove=start_periods=1:start_silence=0.05:start_threshold=-45dB',
        '-c:a',
        'pcm_s16le',
        voiceWav,
      ],
      {stdio: 'ignore'}
    );

    fs.unlinkSync(rawPath);
    success = true;
    break;
  }

  if (!success) {
    throw lastErr || new Error('Gemini TTS failed.');
  }

  return finalizeSingleAudioTrack(`Gemini TTS (${VIDEO_ID})`, voiceWav, INTRO_GAP, OUTRO_GAP);
}

function finalizeSingleAudioTrack(label, voiceWavPath, introGap, outroGap) {
  fs.mkdirSync(TMP_TTS_DIR, {recursive: true});
  const introSil = path.join(TMP_TTS_DIR, 'sil_intro.wav');
  const outroSil = path.join(TMP_TTS_DIR, 'sil_outro.wav');
  createSilenceWav(introSil, introGap);
  createSilenceWav(outroSil, outroGap);

  const voiceDur = getAudioDurationSec(voiceWavPath);
  const totalSec = introGap + voiceDur + outroGap;

  const listFile = path.join(TMP_TTS_DIR, 'concat_single.txt');
  fs.writeFileSync(
    listFile,
    [introSil, voiceWavPath, outroSil].map((p) => `file '${p.replace(/\\/g, '/')}'`).join('\n')
  );

  const voOut = path.join(AUDIO_DIR, activeVideo.outputMp3);
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-f',
      'concat',
      '-safe',
      '0',
      '-i',
      listFile,
      '-af',
      'loudnorm=I=-16:TP=-1.5:LRA=11',
      '-codec:a',
      'libmp3lame',
      '-q:a',
      '2',
      voOut,
    ],
    {stdio: 'inherit'}
  );

  fs.rmSync(TMP_TTS_DIR, {recursive: true, force: true});

  const totalWeight = activeVideo.lines.reduce(
    (sum, l) => sum + (l.spokenText || l.text).length + 6,
    0
  );
  const cues = [];
  const sceneBounds = new Map();
  let cursor = introGap;

  for (const line of activeVideo.lines) {
    const weight = ((line.spokenText || line.text).length + 6) / totalWeight;
    const dur = voiceDur * weight;
    const startSec = Number(cursor.toFixed(2));
    const endSec = Number((cursor + dur - 0.05).toFixed(2));

    cues.push({
      id: line.id,
      sceneIndex: line.sceneIndex,
      startSec,
      endSec,
      text: line.text,
      highlight: line.highlight,
      expression: line.expression,
    });

    if (!sceneBounds.has(line.sceneIndex)) {
      sceneBounds.set(line.sceneIndex, {startSec, endSec});
    } else {
      sceneBounds.get(line.sceneIndex).endSec = endSec;
    }

    cursor += dur;
  }

  const totalFrames = Math.max(1560, Math.ceil(totalSec * FPS));
  const scenes = [];
  for (let s = 0; s < activeVideo.sceneLabels.length; s++) {
    const fromFrame =
      s === 0 ? 0 : Math.max(0, Math.round((sceneBounds.get(s).startSec - 0.1) * FPS));
    scenes.push({from: fromFrame, duration: 0, label: activeVideo.sceneLabels[s]});
  }
  for (let s = 0; s < scenes.length; s++) {
    const nextFrom = s + 1 < scenes.length ? scenes[s + 1].from : totalFrames;
    scenes[s].duration = Math.max(30, nextFrom - scenes[s].from);
  }

  const sfx = {
    hookAlert: 55,
    salaryChime: scenes[2].from + Math.round(scenes[2].duration * 0.35),
    overBudgetAlert: scenes[3].from + Math.round(scenes[3].duration * 0.65),
    offerChime: scenes[5].from + 35,
    transitions: scenes.slice(1).map((sc) => Math.max(0, sc.from - 2)),
  };

  console.log(`[${label}] Sync complete! Duration: ${totalSec.toFixed(2)}s (${totalFrames} frames)`);
  return {totalFrames, cues, scenes, sfx};
}

function writeStereoWav(filePath, left, right) {
  const numFrames = left.length;
  const bytesPerSample = 2;
  const numChannels = 2;
  const dataSize = numFrames * numChannels * bytesPerSample;
  const buffer = Buffer.alloc(44 + dataSize);

  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(SAMPLE_RATE, 24);
  buffer.writeUInt32LE(SAMPLE_RATE * numChannels * bytesPerSample, 28);
  buffer.writeUInt16LE(numChannels * bytesPerSample, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(dataSize, 40);

  let offset = 44;
  for (let i = 0; i < numFrames; i++) {
    const l = Math.max(-1, Math.min(1, left[i]));
    const r = Math.max(-1, Math.min(1, right[i]));
    buffer.writeInt16LE(Math.round(l * 32767), offset);
    buffer.writeInt16LE(Math.round(r * 32767), offset + 2);
    offset += 4;
  }

  fs.writeFileSync(filePath, buffer);
}

function wavToMp3(wavPath, mp3Path) {
  execFileSync('ffmpeg', ['-y', '-i', wavPath, '-codec:a', 'libmp3lame', '-q:a', '3', mp3Path], {
    stdio: 'ignore',
  });
  fs.unlinkSync(wavPath);
}

/**
 * UPGRADED CATCHY BGM (112 BPM Modern Upbeat Pop / Chill-Hop Groove):
 * - Warm electric Rhodes chords (Fmaj7 -> G6 -> Em7 -> Am7)
 * - Catchy kalimba/marimba-style pentatonic melody hook
 * - Punchy kick + crisp snare/clap on beats 2 & 4 + 16th-note bouncy hi-hat + groovy syncopated bass
 */
function generateUpbeatGrooveBgm(outMp3, durationSec = 85) {
  const totalSamples = SAMPLE_RATE * durationSec;
  const left = new Float32Array(totalSamples);
  const right = new Float32Array(totalSamples);

  const bpm = 112;
  const beatDur = 60 / bpm;
  const stepDur = beatDur / 4; // 16th note
  const barDur = beatDur * 4;

  // Uplifting progression: Fmaj7 -> G6 -> Em7 -> Am7
  const chords = [
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [196.0, 246.94, 293.66, 329.63], // G6
    [164.81, 196.0, 246.94, 293.66], // Em7
    [220.0, 261.63, 329.63, 392.0],  // Am7
  ];
  const bassRoots = [87.31, 98.0, 82.41, 110.0];

  // Catchy 16-step melody pattern (Hz, 0 = rest)
  const melodyBar = [
    523.25, 0, 659.25, 0, 587.33, 0, 523.25, 440.0,
    0, 523.25, 659.25, 0, 783.99, 0, 659.25, 0,
  ];
  // Syncopated kick & bass groove pattern (16 steps)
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

  for (let i = 0; i < totalSamples; i++) {
    const t = i / SAMPLE_RATE;
    const barIndex = Math.floor(t / barDur);
    const chordIdx = barIndex % chords.length;
    const barTime = t % barDur;
    const stepIndex = Math.floor(barTime / stepDur) % 16;
    const stepTime = barTime % stepDur;

    const chord = chords[chordIdx];
    const bassFreq = bassRoots[chordIdx];

    // 1. Warm Rhodes Electric Piano Chords (syncopated swell on beat 1 and 2.5)
    const chordEnv =
      Math.min(1, barTime / 0.04) * Math.exp(-barTime * 1.1) * 0.65 +
      (barTime > beatDur * 2.5
        ? Math.exp(-(barTime - beatDur * 2.5) * 2.2) * 0.35
        : 0);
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

    // 2. Catchy Kalimba / Marimba Pluck Lead
    let leadL = 0;
    let leadR = 0;
    const mFreq = melodyBar[stepIndex];
    if (mFreq > 0) {
      const mEnv = Math.exp(-stepTime * 14);
      const mTone =
        Math.sin(2 * Math.PI * mFreq * t) * 0.8 +
        Math.sin(2 * Math.PI * mFreq * 3 * t) * 0.12 * Math.exp(-stepTime * 28);
      const val = mTone * mEnv * 0.16;
      leadL = val * (stepIndex % 4 < 2 ? 0.7 : 0.3);
      leadR = val * (stepIndex % 4 < 2 ? 0.3 : 0.7);
    }

    // 3. Groovy Bassline
    const bassGate = kickPattern[stepIndex] ? 1.0 : stepIndex % 4 === 2 ? 0.55 : 0.2;
    const bassEnv = Math.exp(-stepTime * 6.5) * bassGate;
    const bass =
      (Math.sin(2 * Math.PI * bassFreq * t) * 0.8 +
        Math.sin(2 * Math.PI * bassFreq * 2 * t) * 0.2) *
      bassEnv *
      0.34;

    // 4. Punchy Tight Kick
    let kick = 0;
    if (kickPattern[stepIndex] && stepTime < 0.16) {
      const kFreq = 135 * Math.exp(-stepTime * 34) + 46;
      kick = Math.sin(2 * Math.PI * kFreq * stepTime) * Math.exp(-stepTime * 20) * 0.38;
    }

    // 5. Crisp Snare / Soft Clap on 2 & 4
    const white = nextRand();
    // Simple high-pass noise for crisp percussion
    const hp = 0.85 * (hpPrev + white - hpNoisePrev);
    hpPrev = hp;
    hpNoisePrev = white;

    let clap = 0;
    if (clapPattern[stepIndex] && stepTime < 0.12) {
      const snap = Math.sin(2 * Math.PI * 190 * stepTime) * Math.exp(-stepTime * 35) * 0.25;
      clap = (hp * Math.exp(-stepTime * 28) * 0.22 + snap) * 0.85;
    }

    // 6. Bouncy 16th-note Hi-Hat Groove
    const hatLevel = hatPattern[stepIndex];
    const hat = hp * Math.exp(-stepTime * 55) * hatLevel * 0.09;

    left[i] = Math.tanh((padL + leadL + bass + kick + clap * 0.95 + hat * 0.8) * 1.1);
    right[i] = Math.tanh((padR + leadR + bass + kick + clap * 1.05 + hat * 1.2) * 1.1);
  }

  const tmpWav = path.join(AUDIO_DIR, '_tmp_bgm.wav');
  writeStereoWav(tmpWav, left, right);
  wavToMp3(tmpWav, outMp3);
}

function generateSfx() {
  // 1. Bright Sparkle Chime
  {
    const dur = 0.9;
    const n = Math.floor(SAMPLE_RATE * dur);
    const l = new Float32Array(n);
    const r = new Float32Array(n);
    const notes = [
      {f: 1046.5, start: 0},
      {f: 1318.5, start: 0.07},
      {f: 1568.0, start: 0.14},
      {f: 2093.0, start: 0.21},
    ];
    for (let i = 0; i < n; i++) {
      const t = i / SAMPLE_RATE;
      let v = 0;
      for (const note of notes) {
        if (t >= note.start) {
          const dt = t - note.start;
          v += Math.sin(2 * Math.PI * note.f * dt) * Math.exp(-dt * 6.5) * 0.3;
        }
      }
      l[i] = v;
      r[i] = v;
    }
    const wav = path.join(AUDIO_DIR, '_tmp_chime.wav');
    writeStereoWav(wav, l, r);
    wavToMp3(wav, path.join(AUDIO_DIR, 'sfx_chime.mp3'));
  }

  // 2. Crisp Alert / Stamp Hit
  {
    const dur = 0.65;
    const n = Math.floor(SAMPLE_RATE * dur);
    const l = new Float32Array(n);
    const r = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const t = i / SAMPLE_RATE;
      const pulse1 = t < 0.18 ? Math.sin(2 * Math.PI * 660 * t) * Math.exp(-t * 9) : 0;
      const pulse2 =
        t >= 0.22 && t < 0.55
          ? Math.sin(2 * Math.PI * 520 * (t - 0.22)) * Math.exp(-(t - 0.22) * 8)
          : 0;
      const v = (pulse1 + pulse2) * 0.4;
      l[i] = v;
      r[i] = v;
    }
    const wav = path.join(AUDIO_DIR, '_tmp_alert.wav');
    writeStereoWav(wav, l, r);
    wavToMp3(wav, path.join(AUDIO_DIR, 'sfx_alert.mp3'));
  }

  // 3. Clean Transition Whoosh
  {
    const dur = 0.42;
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
      const v = prev * env * 0.52;
      l[i] = v;
      r[i] = v;
    }
    const wav = path.join(AUDIO_DIR, '_tmp_whoosh.wav');
    writeStereoWav(wav, l, r);
    wavToMp3(wav, path.join(AUDIO_DIR, 'sfx_whoosh.mp3'));
  }
}

function findFirstExisting(baseName, exts) {
  for (const ext of exts) {
    const candidate = path.join(AUDIO_DIR, `${baseName}.${ext}`);
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  return null;
}

async function main() {
  const geminiKey = (process.env.GEMINI_API_KEY || '').trim();
  const geminiVoice = (process.env.GEMINI_VOICE_NAME || 'Puck').trim();

  let hasVoiceover = false;
  let dynamicTimings = {};

  // PRIORITY 0: Zero-quota cached voiceover (vo_cached_video1.mp3 / vo_cached_video2.mp3)
  const cachedVo = findFirstExisting(activeVideo.cacheBase, ['mp3', 'wav', 'm4a']);
  if (cachedVo) {
    console.log(`Found cached voiceover (${cachedVo}) — 0 API calls used!`);
    fs.mkdirSync(TMP_TTS_DIR, {recursive: true});
    const tmpWav = path.join(TMP_TTS_DIR, 'cached.wav');
    execFileSync(
      'ffmpeg',
      ['-y', '-i', cachedVo, '-ar', String(SAMPLE_RATE), '-ac', '2', '-c:a', 'pcm_s16le', tmpWav],
      {stdio: 'ignore'}
    );
    dynamicTimings = finalizeSingleAudioTrack(`Cached (${VIDEO_ID})`, tmpWav, 0.2, 1.0);
    hasVoiceover = true;
  }

  // PRIORITY 1: Gemini TTS (1 single API call per video!)
  if (!hasVoiceover && geminiKey) {
    dynamicTimings = await buildGeminiSingleCallVoiceover(geminiKey, geminiVoice);
    hasVoiceover = true;
  }

  // PRIORITY 2: Recorded fallback
  if (!hasVoiceover) {
    const voSource = findFirstExisting(activeVideo.recordedBase, ['mp3', 'wav', 'm4a', 'ogg', 'aac']);
    if (voSource) {
      console.log(`Found recorded voiceover: ${voSource}`);
      const voOut = path.join(AUDIO_DIR, activeVideo.outputMp3);
      execFileSync(
        'ffmpeg',
        [
          '-y',
          '-i',
          voSource,
          '-af',
          'highpass=f=85,afftdn=nf=-25,loudnorm=I=-16:TP=-1.5:LRA=11',
          '-codec:a',
          'libmp3lame',
          '-q:a',
          '2',
          voOut,
        ],
        {stdio: 'inherit'}
      );
      hasVoiceover = true;
    }
  }

  const bgmSource = findFirstExisting('bgm', ['mp3', 'wav', 'm4a', 'ogg']);
  const bgmOut = path.join(AUDIO_DIR, 'bgm_ready.mp3');
  if (bgmSource) {
    execFileSync(
      'ffmpeg',
      ['-y', '-i', bgmSource, '-af', 'loudnorm=I=-18:TP=-2:LRA=11', '-codec:a', 'libmp3lame', '-q:a', '3', bgmOut],
      {stdio: 'ignore'}
    );
  } else {
    console.log('Generating upgraded catchy 112 BPM upbeat groove BGM...');
    generateUpbeatGrooveBgm(bgmOut, 85);
  }

  console.log('Generating studio SFX (chime, alert, whoosh)...');
  generateSfx();

  const props = {
    hasVoiceover,
    hasBgm: true,
    hasSfx: true,
    ...dynamicTimings,
  };
  fs.writeFileSync(PROPS_PATH, JSON.stringify(props, null, 2));
  fs.writeFileSync(LEGACY_PROPS_PATH, JSON.stringify(props, null, 2));
  console.log(`Audio preparation complete for ${VIDEO_ID}!`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

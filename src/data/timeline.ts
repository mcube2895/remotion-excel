import episodesJson from './episodes.json';
import {Cue, Episode, Line} from './types';
import {FPS} from '../theme';

export const EPISODES = episodesJson as unknown as Episode[];

export const getEpisode = (id: string): Episode => {
  const ep = EPISODES.find((e) => e.id === id);
  if (!ep) {
    throw new Error(`Episode "${id}" tidak ditemukan`);
  }
  return ep;
};

export type Timeline = {
  sceneFrames: number[];
  cues: Cue[];
  totalFrames: number;
};

export const spokenOf = (l: Line) => l.s ?? l.t;

/**
 * Bagi durasi suara ke tiap kalimat secara proporsional (jumlah huruf),
 * lalu hitung panjang tiap scene. Logika SAMA dengan scripts/prepare-audio.mjs.
 */
export function buildTimeline(
  ep: Episode,
  voiceDur: number,
  fps = FPS,
  intro = 0.3,
  outro = 1.0
): Timeline {
  const items: {scene: number; text: string; w: number}[] = [];
  ep.scenes.forEach((sc, si) =>
    sc.lines.forEach((l) => items.push({scene: si, text: l.t, w: spokenOf(l).length + 6}))
  );
  const totalW = items.reduce((a, b) => a + b.w, 0);

  let cur = intro;
  const cues: Cue[] = items.map((it) => {
    const d = (voiceDur * it.w) / totalW;
    const c: Cue = {start: cur, end: cur + d, text: it.text, scene: it.scene};
    cur += d;
    return c;
  });
  for (let i = 0; i < cues.length - 1; i++) {
    cues[i].end = cues[i + 1].start - 0.03;
  }

  const rawTotal = Math.ceil((intro + voiceDur + outro) * fps);
  const starts = ep.scenes.map((_, si) => {
    if (si === 0) return 0;
    const first = cues.find((c) => c.scene === si);
    return first ? Math.max(0, Math.round((first.start - 0.08) * fps)) : 0;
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

export const estimateTimeline = (ep: Episode): Timeline => {
  const chars = ep.scenes
    .flatMap((s) => s.lines)
    .reduce((a, l) => a + spokenOf(l).length + 6, 0);
  return buildTimeline(ep, chars / 15);
};

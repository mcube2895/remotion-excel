export type Line = {
  /** teks subtitle di layar */
  t: string;
  /** (opsional) cara baca untuk TTS kalau beda dari subtitle */
  s?: string;
};

export type SceneType =
  | 'hook'
  | 'list'
  | 'formula'
  | 'sheet'
  | 'compare'
  | 'keys'
  | 'dropdown'
  | 'flow'
  | 'outro';

export type SceneDef = {
  type: SceneType;
  lines: Line[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
};

export type Episode = {
  id: string;
  number: number;
  title: string;
  emoji: string;
  coverTitle: string;
  coverHighlight: string;
  coverSub: string;
  coverFormula: string;
  scenes: SceneDef[];
};

export type Cue = {
  start: number;
  end: number;
  text: string;
  scene: number;
};

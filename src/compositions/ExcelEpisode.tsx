import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {slide} from '@remotion/transitions/slide';
import {fade} from '@remotion/transitions/fade';
import {wipe} from '@remotion/transitions/wipe';
import {Background} from '../components/Background';
import {Header} from '../components/Header';
import {Expression, Narrator} from '../components/Narrator';
import {Subtitle} from '../components/Subtitle';
import {SceneRenderer} from '../scenes/SceneRenderer';
import {estimateTimeline, getEpisode} from '../data/timeline';
import {Cue, SceneDef} from '../data/types';
import {TRANSITION} from '../theme';

export type EpisodeProps = {
  episodeId: string;
  hasVoiceover: boolean;
  hasBgm: boolean;
  hasSfx: boolean;
  voiceFile?: string;
  sceneFrames?: number[];
  cues?: Cue[];
  totalFrames?: number;
};

const expressionFor = (sc: SceneDef): Expression => {
  if (sc.type === 'hook') return 'shocked';
  if (sc.type === 'list' && sc.bad) return 'warning';
  if (sc.type === 'outro') return 'excited';
  if (sc.type === 'formula' || sc.type === 'sheet' || sc.type === 'keys' || sc.type === 'dropdown') {
    return 'pointing';
  }
  return 'explaining';
};

export const ExcelEpisode: React.FC<EpisodeProps> = ({
  episodeId,
  hasVoiceover,
  hasBgm,
  hasSfx,
  voiceFile,
  sceneFrames,
  cues,
}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const ep = getEpisode(episodeId);

  const fallback = estimateTimeline(ep);
  const durations = sceneFrames && sceneFrames.length === ep.scenes.length ? sceneFrames : fallback.sceneFrames;
  const activeCues = cues && cues.length > 0 ? cues : fallback.cues;

  const sec = frame / fps;
  const currentCue = activeCues.find((c) => sec >= c.start && sec <= c.end);

  // Determine current scene index for narrator expression
  let acc = 0;
  let sceneIdx = ep.scenes.length - 1;
  const transitionFrames: number[] = [];
  for (let i = 0; i < durations.length; i++) {
    if (i > 0) transitionFrames.push(acc);
    if (frame >= acc && frame < acc + durations[i]) {
      sceneIdx = i;
    }
    acc += durations[i];
  }

  const expr = expressionFor(ep.scenes[sceneIdx]);
  const talking = Boolean(currentCue);

  // Smooth BGM with fade-in, auto-ducking during Gemini Puck narration, and fade-out
  const bgmVol = (f: number) => {
    const fadeIn = interpolate(f, [0, 24], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    const fadeOut = interpolate(f, [durationInFrames - 40, durationInFrames], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    return (hasVoiceover ? 0.15 : 0.34) * fadeIn * fadeOut;
  };

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <Background />
      <Header ep={ep} />

      {/* Smooth Transitions Between All Scenes */}
      <TransitionSeries>
        {ep.scenes.map((sc, idx) => {
          const isLast = idx === ep.scenes.length - 1;
          const seqDur = durations[idx] + (isLast ? 0 : TRANSITION);
          const timing = linearTiming({durationInFrames: TRANSITION});

          return (
            <React.Fragment key={idx}>
              <TransitionSeries.Sequence durationInFrames={seqDur}>
                <SceneRenderer scene={sc} />
              </TransitionSeries.Sequence>
              {!isLast && idx % 3 === 0 && (
                <TransitionSeries.Transition
                  presentation={slide({direction: 'from-right'})}
                  timing={timing}
                />
              )}
              {!isLast && idx % 3 === 1 && (
                <TransitionSeries.Transition
                  presentation={wipe({direction: 'from-bottom'})}
                  timing={timing}
                />
              )}
              {!isLast && idx % 3 === 2 && (
                <TransitionSeries.Transition presentation={fade()} timing={timing} />
              )}
            </React.Fragment>
          );
        })}
      </TransitionSeries>

      {/* Streetwear Colorful-Beanie Narrator ("Rafi") — TikTok-safe BOTTOM-LEFT */}
      <div
        style={{
          position: 'absolute',
          left: 20,
          bottom: 430,
          zIndex: 35,
          pointerEvents: 'none',
        }}
      >
        <Narrator expression={expr} talking={talking} scale={0.94} />
      </div>

      {/* Karaoke Subtitle */}
      <Subtitle cue={currentCue} />

      {/* AUDIO: Upbeat 112 BPM BGM */}
      {hasBgm && <Audio src={staticFile('audio/bgm_ready.mp3')} volume={bgmVol} loop />}

      {/* AUDIO: Gemini TTS (Puck) Voiceover */}
      {hasVoiceover && voiceFile && <Audio src={staticFile(`audio/${voiceFile}`)} volume={1} />}

      {/* AUDIO: Clean Transition Whoosh & Pop SFX */}
      {hasSfx &&
        transitionFrames.map((tf, idx) => (
          <Sequence key={idx} from={Math.max(0, tf - 4)} durationInFrames={24}>
            <Audio src={staticFile('audio/sfx_whoosh.mp3')} volume={0.24} />
          </Sequence>
        ))}
    </AbsoluteFill>
  );
};

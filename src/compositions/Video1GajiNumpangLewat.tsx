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
import {BrandChrome} from '../components/BrandChrome';
import {KalaNarrator} from '../components/KalaNarrator';
import {SubtitleBar} from '../components/SubtitleBar';
import {
  CaptionCue,
  DEFAULT_SCENE_TIMINGS,
  DEFAULT_SFX_TIMINGS,
  SceneTiming,
  SfxTimings,
  VIDEO1_CAPTIONS,
} from '../data/video1Script';
import {Scene1Hook} from '../scenes/Scene1Hook';
import {Scene2Pain} from '../scenes/Scene2Pain';
import {Scene3SetupDashboard} from '../scenes/Scene3SetupDashboard';
import {Scene4OverBudget} from '../scenes/Scene4OverBudget';
import {Scene5AllTabs} from '../scenes/Scene5AllTabs';
import {Scene6CTA} from '../scenes/Scene6CTA';

export type Video1Props = {
  hasVoiceover: boolean;
  hasBgm: boolean;
  hasSfx: boolean;
  totalFrames?: number;
  cues?: CaptionCue[];
  scenes?: SceneTiming[];
  sfx?: SfxTimings;
};

export const Video1GajiNumpangLewat: React.FC<Video1Props> = ({
  hasVoiceover,
  hasBgm,
  hasSfx,
  cues = VIDEO1_CAPTIONS,
  scenes = DEFAULT_SCENE_TIMINGS,
  sfx = DEFAULT_SFX_TIMINGS,
}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const currentSec = frame / fps;

  // Determine active caption cue and narrator expression
  const activeCue = cues.find(
    (c) => currentSec >= c.startSec && currentSec <= c.endSec
  );

  const activeSegment =
    scenes.find((s) => frame >= s.from && frame < s.from + s.duration) ??
    scenes[scenes.length - 1];

  const narratorExpression = activeCue ? activeCue.expression : 'explaining';
  const isNarratorTalking = Boolean(activeCue);

  // Smooth BGM volume with fade-in, auto-ducking during voiceover, and fade-out
  const bgmVolume = (f: number) => {
    const fadeIn = interpolate(f, [0, 30], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const fadeOut = interpolate(f, [durationInFrames - 45, durationInFrames], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const baseLevel = hasVoiceover ? 0.14 : 0.34;
    return baseLevel * fadeIn * fadeOut;
  };

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      {/* Background & Persistent KalaDigital Brand Chrome */}
      <BrandChrome sceneLabel={activeSegment.label} />

      {/* 6 Animated Marketing Scenes (Dynamically timed to exact voiceover!) */}
      <Sequence from={scenes[0].from} durationInFrames={scenes[0].duration}>
        <Scene1Hook />
      </Sequence>

      <Sequence from={scenes[1].from} durationInFrames={scenes[1].duration}>
        <Scene2Pain />
      </Sequence>

      <Sequence from={scenes[2].from} durationInFrames={scenes[2].duration}>
        <Scene3SetupDashboard />
      </Sequence>

      <Sequence from={scenes[3].from} durationInFrames={scenes[3].duration}>
        <Scene4OverBudget />
      </Sequence>

      <Sequence from={scenes[4].from} durationInFrames={scenes[4].duration}>
        <Scene5AllTabs />
      </Sequence>

      <Sequence from={scenes[5].from} durationInFrames={scenes[5].duration}>
        <Scene6CTA />
      </Sequence>

      {/* Cool Capped Male Narrator ("Raka") positioned in TikTok/Reels-safe BOTTOM-LEFT zone! */}
      <div
        style={{
          position: 'absolute',
          left: 24,
          bottom: 435,
          zIndex: 35,
          pointerEvents: 'none',
        }}
      >
        <KalaNarrator expression={narratorExpression} talking={isNarratorTalking} scale={0.94} />
      </div>

      {/* Synced Kinetic Subtitles (TikTok / IG Reels safe zone) */}
      <SubtitleBar cue={activeCue} />

      {/* AUDIO LAYER 1: Background Music */}
      {hasBgm && (
        <Audio src={staticFile('audio/bgm_ready.mp3')} volume={bgmVolume} loop />
      )}

      {/* AUDIO LAYER 2: Cloned Voiceover / Recorded Voiceover */}
      {hasVoiceover && (
        <Audio src={staticFile('audio/vo_video1_ready.mp3')} volume={1} />
      )}

      {/* AUDIO LAYER 3: Subtle Studio SFX at Key Visual Beats */}
      {hasSfx && (
        <>
          <Sequence from={sfx.hookAlert} durationInFrames={35}>
            <Audio src={staticFile('audio/sfx_alert.mp3')} volume={0.3} />
          </Sequence>
          {sfx.transitions.map((tFrame, idx) => (
            <Sequence key={idx} from={Math.max(0, tFrame)} durationInFrames={24}>
              <Audio src={staticFile('audio/sfx_whoosh.mp3')} volume={0.25} />
            </Sequence>
          ))}
          <Sequence from={sfx.salaryChime} durationInFrames={35}>
            <Audio src={staticFile('audio/sfx_chime.mp3')} volume={0.34} />
          </Sequence>
          <Sequence from={sfx.overBudgetAlert} durationInFrames={35}>
            <Audio src={staticFile('audio/sfx_alert.mp3')} volume={0.36} />
          </Sequence>
          <Sequence from={sfx.offerChime} durationInFrames={40}>
            <Audio src={staticFile('audio/sfx_chime.mp3')} volume={0.38} />
          </Sequence>
        </>
      )}
    </AbsoluteFill>
  );
};

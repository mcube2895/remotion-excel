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
  VIDEO2_CAPTIONS,
  VIDEO2_DEFAULT_SCENES,
  VIDEO2_DEFAULT_SFX,
} from '../data/video2Script';
import {Video1Props} from './Video1GajiNumpangLewat';
import {V2Scene1Hook} from '../scenes/video2/V2Scene1Hook';
import {V2Scene2MythBust} from '../scenes/video2/V2Scene2MythBust';
import {V2Scene3SlidersDonut} from '../scenes/video2/V2Scene3SlidersDonut';
import {V2Scene4DebtSnowball} from '../scenes/video2/V2Scene4DebtSnowball';
import {V2Scene5SavingsGrow} from '../scenes/video2/V2Scene5SavingsGrow';
import {V2Scene6CTA} from '../scenes/video2/V2Scene6CTA';

export const Video2GajiCicilan: React.FC<Video1Props> = ({
  hasVoiceover,
  hasBgm,
  hasSfx,
  cues = VIDEO2_CAPTIONS,
  scenes = VIDEO2_DEFAULT_SCENES,
  sfx = VIDEO2_DEFAULT_SFX,
}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const currentSec = frame / fps;

  const activeCue = cues.find(
    (c) => currentSec >= c.startSec && currentSec <= c.endSec
  );

  const activeSegment =
    scenes.find((s) => frame >= s.from && frame < s.from + s.duration) ??
    scenes[scenes.length - 1];

  const narratorExpression = activeCue ? activeCue.expression : 'explaining';
  const isNarratorTalking = Boolean(activeCue);

  // Smooth upbeat groove BGM with fade-in, auto-ducking during narration, and fade-out
  const bgmVolume = (f: number) => {
    const fadeIn = interpolate(f, [0, 25], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const fadeOut = interpolate(f, [durationInFrames - 45, durationInFrames], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const baseLevel = hasVoiceover ? 0.16 : 0.36;
    return baseLevel * fadeIn * fadeOut;
  };

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      {/* Bright KalaDigital Light Background & Header Chrome */}
      <BrandChrome sceneLabel={activeSegment.label} />

      {/* 6 High-Motion Animated Scenes */}
      <Sequence from={scenes[0].from} durationInFrames={scenes[0].duration}>
        <V2Scene1Hook />
      </Sequence>

      <Sequence from={scenes[1].from} durationInFrames={scenes[1].duration}>
        <V2Scene2MythBust />
      </Sequence>

      <Sequence from={scenes[2].from} durationInFrames={scenes[2].duration}>
        <V2Scene3SlidersDonut />
      </Sequence>

      <Sequence from={scenes[3].from} durationInFrames={scenes[3].duration}>
        <V2Scene4DebtSnowball />
      </Sequence>

      <Sequence from={scenes[4].from} durationInFrames={scenes[4].duration}>
        <V2Scene5SavingsGrow />
      </Sequence>

      <Sequence from={scenes[5].from} durationInFrames={scenes[5].duration}>
        <V2Scene6CTA />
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

      {/* Synced Kinetic Subtitles */}
      <SubtitleBar cue={activeCue} />

      {/* AUDIO LAYER 1: Upgraded 112 BPM Upbeat Groove BGM */}
      {hasBgm && (
        <Audio src={staticFile('audio/bgm_ready.mp3')} volume={bgmVolume} loop />
      )}

      {/* AUDIO LAYER 2: Gemini TTS / Cached Voiceover */}
      {hasVoiceover && (
        <Audio src={staticFile('audio/vo_video2_ready.mp3')} volume={1} />
      )}

      {/* AUDIO LAYER 3: Studio SFX */}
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
            <Audio src={staticFile('audio/sfx_chime.mp3')} volume={0.35} />
          </Sequence>
          <Sequence from={sfx.overBudgetAlert} durationInFrames={40}>
            <Audio src={staticFile('audio/sfx_chime.mp3')} volume={0.38} />
          </Sequence>
          <Sequence from={sfx.offerChime} durationInFrames={40}>
            <Audio src={staticFile('audio/sfx_chime.mp3')} volume={0.38} />
          </Sequence>
        </>
      )}
    </AbsoluteFill>
  );
};

import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONT_FAMILY} from '../theme';
import {CaptionCue} from '../data/video1Script';

interface SubtitleBarProps {
  cue: CaptionCue | undefined;
}

export const SubtitleBar: React.FC<SubtitleBarProps> = ({cue}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  if (!cue) {
    return null;
  }

  const cueStartFrame = Math.round(cue.startSec * fps);
  const localFrame = Math.max(0, frame - cueStartFrame);

  const pop = spring({
    frame: localFrame,
    fps,
    config: {damping: 16, stiffness: 220, mass: 0.7},
  });

  const renderHighlightedText = () => {
    if (!cue.highlight) {
      return cue.text;
    }
    const idx = cue.text.toLowerCase().indexOf(cue.highlight.toLowerCase());
    if (idx === -1) {
      return cue.text;
    }
    const before = cue.text.slice(0, idx);
    const match = cue.text.slice(idx, idx + cue.highlight.length);
    const after = cue.text.slice(idx + cue.highlight.length);
    return (
      <>
        {before}
        <span
          style={{
            color: COLORS.accentBright,
            textShadow: '0 2px 12px rgba(250, 204, 21, 0.35)',
          }}
        >
          {match}
        </span>
        {after}
      </>
    );
  };

  return (
    <div
      style={{
        position: 'absolute',
        // Positioned safely above TikTok & IG Reels bottom caption/button UI
        bottom: 295,
        left: 56,
        right: 56,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 40,
        transform: `translateY(${(1 - pop) * 18}px) scale(${0.94 + pop * 0.06})`,
        opacity: pop,
      }}
    >
      <div
        style={{
          background: 'rgba(4, 28, 35, 0.88)',
          border: '2px solid rgba(250, 204, 21, 0.45)',
          borderRadius: 24,
          padding: '22px 32px',
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.48)',
          maxWidth: 940,
          textAlign: 'center',
        }}
      >
        <span
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 38,
            fontWeight: 800,
            color: COLORS.white,
            lineHeight: 1.32,
            letterSpacing: '-0.01em',
          }}
        >
          {renderHighlightedText()}
        </span>
      </div>
    </div>
  );
};

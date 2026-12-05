import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT, SAFE} from '../theme';

export const pop = (frame: number, fps: number, at: number, damping = 12, stiffness = 180) =>
  spring({frame: Math.max(0, frame - at), fps, config: {damping, stiffness}});

export const card: React.CSSProperties = {
  background: C.white,
  borderRadius: 30,
  boxShadow: '0 22px 50px rgba(15,23,42,0.12)',
  border: '3px solid rgba(15,23,42,0.06)',
};

/** Area konten aman untuk semua scene */
export const SceneFrame: React.FC<{children: React.ReactNode; gap?: number}> = ({children, gap = 28}) => (
  <div
    style={{
      position: 'absolute',
      top: SAFE.top,
      left: SAFE.left,
      right: SAFE.right,
      bottom: SAFE.bottom,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap,
    }}
  >
    {children}
  </div>
);

/** Judul scene dengan animasi kata per kata */
export const SceneTitle: React.FC<{text: string; size?: number; color?: string}> = ({text, size = 58, color = C.ink}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const words = text.split(' ');
  return (
    <div
      style={{
        fontFamily: FONT,
        fontSize: size,
        fontWeight: 900,
        color,
        textAlign: 'center',
        lineHeight: 1.1,
        letterSpacing: '-0.02em',
      }}
    >
      {words.map((w, i) => {
        const s = pop(frame, fps, i * 3, 13, 210);
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              marginRight: '0.24em',
              transform: `translateY(${(1 - s) * 34}px) scale(${0.75 + 0.25 * s})`,
              opacity: s,
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};

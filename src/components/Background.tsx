import React from 'react';
import {useCurrentFrame} from 'remotion';

const SHAPES = [
  {x: 8, y: 14, s: 90, c: '#21A366', t: 'fx', sp: 0.012, r: -12},
  {x: 82, y: 10, s: 70, c: '#EC4899', t: 'Σ', sp: 0.015, r: 10},
  {x: 88, y: 46, s: 64, c: '#06B6D4', t: '=', sp: 0.01, r: -8},
  {x: 6, y: 52, s: 60, c: '#FACC15', t: '%', sp: 0.014, r: 14},
  {x: 74, y: 86, s: 80, c: '#8B5CF6', t: 'A1', sp: 0.011, r: -6},
  {x: 20, y: 90, s: 56, c: '#F97316', t: '#', sp: 0.016, r: 8},
];

/** Background cerah + grid Excel + ikon melayang */
export const Background: React.FC<{still?: boolean}> = ({still}) => {
  const currentFrame = useCurrentFrame();
  const f = still ? 0 : currentFrame;
  return (
    <>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(160deg, #F0FDF4 0%, #FFFFFF 45%, #FDF4FF 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at ${20 + Math.sin(f * 0.015) * 8}% 20%, rgba(33,163,102,0.18) 0%, transparent 42%), radial-gradient(circle at ${80 + Math.cos(f * 0.012) * 8}% 78%, rgba(236,72,153,0.14) 0%, transparent 45%)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.5,
          backgroundImage:
            'linear-gradient(to right, rgba(16,124,65,0.08) 2px, transparent 2px), linear-gradient(to bottom, rgba(16,124,65,0.08) 2px, transparent 2px)',
          backgroundSize: '120px 64px',
        }}
      />
      {SHAPES.map((s, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.s,
            height: s.s,
            borderRadius: 18,
            background: s.c,
            opacity: 0.13,
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'sans-serif',
            fontWeight: 900,
            fontSize: s.s * 0.42,
            transform: `translateY(${Math.sin(f * s.sp * 3 + i) * 18}px) rotate(${s.r + Math.sin(f * s.sp + i) * 8}deg)`,
          }}
        >
          {s.t}
        </div>
      ))}
    </>
  );
};

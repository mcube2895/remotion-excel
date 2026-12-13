import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT} from '../theme';
import {Cue} from '../data/types';

/**
 * Subtitle karaoke dengan bobot panjang kata & tanda baca:
 * Kata pendek ("di", "ke") lebih cepat lewat, kata panjang ("VLOOKUP", "Conditional")
 * mendapat durasi sorotan kuning yang proporsional dengan ucapan asli!
 */
export const Subtitle: React.FC<{cue?: Cue}> = ({cue}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (!cue) return null;

  const sec = frame / fps;
  const local = Math.max(0, frame - Math.round(cue.start * fps));
  const enter = spring({frame: local, fps, config: {damping: 15, stiffness: 230}});
  const prog = interpolate(sec, [cue.start, cue.end], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const words = cue.text.split(' ');
  const weights = words.map((w) => {
    const cleanLen = w.replace(/[^a-zA-Z0-9]/g, '').length;
    const pauseBonus = /[.!?]$/.test(w) ? 4 : /[,;:]$/.test(w) ? 2.5 : 0;
    return Math.max(2.2, cleanLen + pauseBonus);
  });
  const totalW = weights.reduce((a, b) => a + b, 0);

  let active = words.length - 1;
  let acc = 0;
  for (let i = 0; i < words.length; i++) {
    acc += weights[i] / totalW;
    if (prog <= acc) {
      active = i;
      break;
    }
  }

  return (
    <div
      style={{
        position: 'absolute',
        left: 40,
        right: 120,
        bottom: 290,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 40,
        transform: `translateY(${(1 - enter) * 20}px) scale(${0.94 + 0.06 * enter})`,
        opacity: enter,
      }}
    >
      <div
        style={{
          background: 'rgba(15,23,42,0.9)',
          borderRadius: 26,
          padding: '20px 30px',
          border: '3px solid #21A366',
          boxShadow: '0 16px 40px rgba(0,0,0,0.35)',
          textAlign: 'center',
          fontFamily: FONT,
          fontSize: 38,
          fontWeight: 800,
          lineHeight: 1.32,
          color: C.white,
        }}
      >
        {words.map((w, i) => (
          <span
            key={i}
            style={{
              color: i === active ? C.yellow : i < active ? C.white : 'rgba(255,255,255,0.7)',
              display: 'inline-block',
              transform: i === active ? 'scale(1.08)' : 'scale(1)',
              marginRight: '0.26em',
            }}
          >
            {w}
          </span>
        ))}
      </div>
    </div>
  );
};

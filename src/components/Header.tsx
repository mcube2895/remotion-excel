import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND, C, FONT} from '../theme';
import {Episode} from '../data/types';

export const Header: React.FC<{ep: Episode}> = ({ep}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const progress = interpolate(frame, [0, durationInFrames], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <>
      <div
        style={{
          position: 'absolute',
          top: 64,
          left: 56,
          right: 56,
          height: 8,
          borderRadius: 999,
          background: 'rgba(15,23,42,0.1)',
          overflow: 'hidden',
          zIndex: 30,
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: '100%',
            borderRadius: 999,
            background: 'linear-gradient(90deg, #21A366, #FACC15, #EC4899)',
          }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          top: 96,
          left: 56,
          right: 56,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 30,
          fontFamily: FONT,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            background: C.green,
            color: C.white,
            padding: '12px 24px',
            borderRadius: 999,
            fontSize: 24,
            fontWeight: 900,
            boxShadow: '0 10px 24px rgba(16,124,65,0.3)',
          }}
        >
          <span
            style={{
              background: C.white,
              color: C.green,
              borderRadius: 8,
              width: 34,
              height: 34,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 900,
            }}
          >
            X
          </span>
          {ep.number > 0 ? `${BRAND.series} #${String(ep.number).padStart(2, '0')}` : '💬 BALAS KOMEN'}
        </div>
        <div
          style={{
            background: C.white,
            color: C.ink,
            padding: '12px 22px',
            borderRadius: 999,
            fontSize: 22,
            fontWeight: 800,
            border: '2px solid rgba(15,23,42,0.08)',
          }}
        >
          {BRAND.handle}
        </div>
      </div>
    </>
  );
};

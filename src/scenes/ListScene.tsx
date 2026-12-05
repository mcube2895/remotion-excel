import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT} from '../theme';
import {SceneFrame, SceneTitle, card, pop} from '../components/ui';

type Props = {
  title: string;
  bad?: boolean;
  items: {icon: string; text: string}[];
  stamp?: string;
};

export const ListScene: React.FC<Props> = ({title, bad, items, stamp}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const accent = bad ? C.red : C.greenBright;

  const stampPop = pop(frame, fps, 16 + items.length * 10, 9, 230);

  return (
    <SceneFrame gap={24}>
      <SceneTitle text={title} size={54} color={bad ? C.redDark : C.ink} />

      <div style={{width: '100%', display: 'flex', flexDirection: 'column', gap: 18}}>
        {items.map((item, idx) => {
          const anim = pop(frame, fps, 8 + idx * 10, 12, 190);
          const dir = idx % 2 === 0 ? -70 : 70;
          return (
            <div
              key={idx}
              style={{
                ...card,
                padding: '24px 30px',
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                borderLeft: `10px solid ${accent}`,
                transform: `translateX(${(1 - anim) * dir}px) scale(${0.92 + 0.08 * anim})`,
                opacity: anim,
              }}
            >
              <span style={{fontSize: 44, flexShrink: 0}}>{item.icon}</span>
              <span
                style={{
                  fontFamily: FONT,
                  fontSize: 32,
                  fontWeight: 800,
                  color: C.ink,
                  lineHeight: 1.25,
                }}
              >
                {item.text}
              </span>
            </div>
          );
        })}
      </div>

      {stamp && (
        <div
          style={{
            marginTop: 8,
            background: bad ? C.red : C.green,
            color: C.white,
            fontFamily: FONT,
            fontSize: 30,
            fontWeight: 900,
            padding: '14px 34px',
            borderRadius: 18,
            boxShadow: bad ? '0 14px 30px rgba(239,68,68,0.35)' : '0 14px 30px rgba(16,124,65,0.35)',
            transform: `rotate(-2deg) scale(${stampPop})`,
            opacity: stampPop,
          }}
        >
          {bad ? '✗ ' : '✓ '}
          {stamp}
        </div>
      )}
    </SceneFrame>
  );
};

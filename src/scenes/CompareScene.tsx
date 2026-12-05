import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT, MONO} from '../theme';
import {SceneFrame, SceneTitle, card, pop} from '../components/ui';

type Props = {
  title: string;
  style?: 'bad' | 'code' | 'neutral';
  markDup?: boolean;
  leftLabel: string;
  rightLabel: string;
  left: string[];
  right: string[];
};

export const CompareScene: React.FC<Props> = ({
  title,
  style = 'bad',
  markDup,
  leftLabel,
  rightLabel,
  left,
  right,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const leftPop = pop(frame, fps, 6, 12, 180);
  const rightPop = pop(frame, fps, 18, 11, 190);
  const isCode = style === 'code';
  const leftHeadBg = style === 'neutral' ? C.blue : C.red;

  const seen = new Set<string>();

  return (
    <SceneFrame gap={24}>
      <SceneTitle text={title} size={52} />

      <div style={{width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20}}>
        {/* LEFT COLUMN */}
        <div
          style={{
            ...card,
            overflow: 'hidden',
            border: `3px solid ${leftHeadBg}`,
            transform: `translateX(${(1 - leftPop) * -60}px)`,
            opacity: leftPop,
          }}
        >
          <div
            style={{
              background: leftHeadBg,
              color: C.white,
              fontFamily: FONT,
              fontSize: 26,
              fontWeight: 900,
              padding: '16px 20px',
              textAlign: 'center',
            }}
          >
            {leftLabel}
          </div>
          <div style={{padding: 20, display: 'flex', flexDirection: 'column', gap: 12}}>
            {left.map((item, idx) => {
              const dup = markDup && seen.has(item);
              seen.add(item);
              return (
                <div
                  key={idx}
                  style={{
                    fontFamily: isCode ? MONO : FONT,
                    fontSize: isCode ? 21 : 24,
                    fontWeight: 800,
                    color: dup ? C.redDark : C.ink,
                    background: dup ? C.redSoft : '#F8FAFC',
                    padding: '12px 14px',
                    borderRadius: 14,
                    textDecoration: dup ? 'line-through' : 'none',
                  }}
                >
                  {style === 'bad' ? '✗ ' : ''}
                  {item}
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div
          style={{
            ...card,
            overflow: 'hidden',
            border: `3.5px solid ${C.green}`,
            transform: `translateX(${(1 - rightPop) * 60}px)`,
            opacity: rightPop,
          }}
        >
          <div
            style={{
              background: C.green,
              color: C.white,
              fontFamily: FONT,
              fontSize: 26,
              fontWeight: 900,
              padding: '16px 20px',
              textAlign: 'center',
            }}
          >
            {rightLabel}
          </div>
          <div style={{padding: 20, display: 'flex', flexDirection: 'column', gap: 12}}>
            {right.map((item, idx) => (
              <div
                key={idx}
                style={{
                  fontFamily: isCode ? MONO : FONT,
                  fontSize: isCode ? 21 : 24,
                  fontWeight: 800,
                  color: C.green,
                  background: C.greenSoft,
                  padding: '12px 14px',
                  borderRadius: 14,
                }}
              >
                {style === 'bad' ? '✓ ' : ''}
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </SceneFrame>
  );
};

import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT} from '../theme';
import {SceneFrame, SceneTitle, card, pop} from '../components/ui';
import {ExcelCursor} from '../components/MotionFX';

type Props = {
  title: string;
  label: string;
  placeholder: string;
  options: string[];
  selected: number;
};

export const DropdownScene: React.FC<Props> = ({title, label, placeholder, options, selected}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const boxPop = pop(frame, fps, 6, 13, 180);
  const menuPop = pop(frame, fps, 22, 12, 200);
  const picked = frame >= 52;

  return (
    <SceneFrame gap={24}>
      <SceneTitle text={title} size={54} />

      <div
        style={{
          ...card,
          width: '100%',
          padding: 36,
          border: `3.5px solid ${C.green}`,
          transform: `scale(${0.92 + 0.08 * boxPop})`,
          opacity: boxPop,
        }}
      >
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.muted, marginBottom: 12}}>
          Kolom {label} (Data Validation)
        </div>

        {/* Input Box */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: picked ? C.greenSoft : '#F8FAFC',
            border: `3.5px solid ${picked ? C.green : C.blue}`,
            borderRadius: 20,
            padding: '22px 28px',
            fontFamily: FONT,
            fontSize: 34,
            fontWeight: 900,
            color: picked ? C.green : C.muted,
          }}
        >
          <span>{picked ? `✓ ${options[selected]}` : placeholder}</span>
          <span
            style={{
              background: C.green,
              color: C.white,
              width: 48,
              height: 48,
              borderRadius: 12,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 24,
            }}
          >
            ▼
          </span>
        </div>

        {/* Animated Dropdown Menu */}
        <div
          style={{
            marginTop: 14,
            background: C.white,
            borderRadius: 22,
            border: `2.5px solid ${C.line}`,
            boxShadow: '0 18px 36px rgba(15,23,42,0.14)',
            overflow: 'hidden',
            transformOrigin: 'top center',
            transform: `scaleY(${menuPop})`,
            opacity: menuPop,
          }}
        >
          {options.map((opt, idx) => {
            const isSel = idx === selected && frame >= 38;
            return (
              <div
                key={idx}
                style={{
                  padding: '20px 28px',
                  fontFamily: FONT,
                  fontSize: 30,
                  fontWeight: isSel ? 900 : 700,
                  background: isSel ? C.greenSoft : C.white,
                  color: isSel ? C.green : C.ink,
                  borderBottom: idx < options.length - 1 ? `1.5px solid ${C.line}` : 'none',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span>{opt}</span>
                {isSel && <span>✅</span>}
              </div>
            );
          })}
        </div>
      </div>
      <ExcelCursor fromX={260} fromY={540} toX={760} toY={300} moveStart={6} moveEnd={20} clickFrame={21} hideAt={32} />
      <ExcelCursor fromX={760} fromY={300} toX={380} toY={410} moveStart={32} moveEnd={48} clickFrame={50} />
    </SceneFrame>
  );
};

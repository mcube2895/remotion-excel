import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND, C, FONT} from '../theme';
import {SceneFrame, SceneTitle, card, pop} from '../components/ui';
import {AnimatedArrow, ExcelCursor} from '../components/MotionFX';

type Props = {
  title: string;
  question?: string;
};

export const OutroScene: React.FC<Props> = ({title, question}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const b1 = pop(frame, fps, 8, 11, 200);
  const b2 = pop(frame, fps, 18, 11, 200);
  const pulse = 1 + Math.sin(frame * 0.24) * 0.04;

  return (
    <SceneFrame gap={26}>
      <SceneTitle text={title} size={58} />

      {question && (
        <div
          style={{
            background: C.yellowSoft,
            border: `3px solid ${C.yellow}`,
            color: '#854D0E',
            fontFamily: FONT,
            fontSize: 32,
            fontWeight: 900,
            padding: '16px 34px',
            borderRadius: 22,
          }}
        >
          💬 {question}
        </div>
      )}

      <div style={{position: 'relative', width: '100%', display: 'flex', flexDirection: 'column', gap: 18}}>
        <AnimatedArrow
          startFrame={16}
          color={C.pink}
          style={{position: 'absolute', right: 20, top: -64, zIndex: 20}}
        />
        <div
          style={{
            ...card,
            padding: '26px 34px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            border: `3.5px solid ${C.pink}`,
            transform: `scale(${b1})`,
            opacity: b1,
          }}
        >
          <span style={{fontFamily: FONT, fontSize: 34, fontWeight: 900, color: C.ink}}>
            🔖 SAVE Video Ini
          </span>
          <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.pink}}>
            Biar nggak lupa!
          </span>
        </div>

        <div
          style={{
            background: `linear-gradient(135deg, ${C.green}, ${C.greenBright})`,
            color: C.white,
            borderRadius: 28,
            padding: '28px 36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 20px 44px rgba(16,124,65,0.34)',
            transform: `scale(${b2 * pulse})`,
            opacity: b2,
          }}
        >
          <div>
            <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, opacity: 0.9}}>
              FOLLOW BUAT TRIK EXCEL TIAP HARI
            </div>
            <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 900, color: C.yellow}}>
              {BRAND.handle}
            </div>
          </div>
          <span style={{fontSize: 48}}>➕</span>
        </div>
      </div>
      <ExcelCursor fromX={240} fromY={620} toX={640} toY={460} moveStart={14} moveEnd={30} clickFrame={32} />
    </SceneFrame>
  );
};

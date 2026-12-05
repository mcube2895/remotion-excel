import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT} from '../theme';
import {SceneFrame, SceneTitle, card, pop} from '../components/ui';

type Props = {
  title: string;
  example: string;
  condition: string;
  yes: string;
  no: string;
  exampleBranch: 'yes' | 'no';
};

export const FlowScene: React.FC<Props> = ({title, example, condition, yes, no, exampleBranch}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const exPop = pop(frame, fps, 6, 12, 190);
  const condPop = pop(frame, fps, 18, 12, 190);
  const branchPop = pop(frame, fps, 34, 11, 200);

  return (
    <SceneFrame gap={22}>
      <SceneTitle text={title} size={54} />

      <div
        style={{
          background: C.yellowSoft,
          border: `3px solid ${C.yellow}`,
          color: '#854D0E',
          fontFamily: FONT,
          fontSize: 30,
          fontWeight: 900,
          padding: '12px 32px',
          borderRadius: 999,
          transform: `scale(${exPop})`,
          opacity: exPop,
        }}
      >
        Contoh: {example}
      </div>

      {/* Condition Diamond / Box */}
      <div
        style={{
          ...card,
          background: C.blue,
          color: C.white,
          padding: '28px 54px',
          fontFamily: FONT,
          fontSize: 44,
          fontWeight: 900,
          boxShadow: '0 18px 36px rgba(59,130,246,0.32)',
          transform: `scale(${condPop})`,
          opacity: condPop,
        }}
      >
        {condition}
      </div>

      {/* Arrows */}
      <div
        style={{
          display: 'flex',
          width: '72%',
          justifyContent: 'space-between',
          fontFamily: FONT,
          fontSize: 30,
          fontWeight: 900,
          opacity: branchPop,
        }}
      >
        <span style={{color: C.green}}>↙ BENAR (YA)</span>
        <span style={{color: C.red}}>SALAH (TIDAK) ↘</span>
      </div>

      {/* Two Outcomes */}
      <div style={{width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22}}>
        <div
          style={{
            ...card,
            background: C.greenSoft,
            border: `4px solid ${C.green}`,
            padding: '32px 24px',
            textAlign: 'center',
            transform: `scale(${branchPop * (exampleBranch === 'yes' ? 1.04 : 0.96)})`,
            opacity: branchPop,
          }}
        >
          <div style={{fontSize: 48, marginBottom: 8}}>✅</div>
          <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 900, color: C.green}}>{yes}</div>
        </div>

        <div
          style={{
            ...card,
            background: C.redSoft,
            border: `4px solid ${C.red}`,
            padding: '32px 24px',
            textAlign: 'center',
            transform: `scale(${branchPop * (exampleBranch === 'no' ? 1.04 : 0.96)})`,
            opacity: branchPop,
          }}
        >
          <div style={{fontSize: 48, marginBottom: 8}}>❌</div>
          <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 900, color: C.redDark}}>{no}</div>
        </div>
      </div>
    </SceneFrame>
  );
};

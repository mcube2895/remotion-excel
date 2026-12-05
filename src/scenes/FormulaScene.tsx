import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT, MONO, TONES} from '../theme';
import {SceneFrame, SceneTitle, card, pop} from '../components/ui';
import {AnimatedArrow, ExcelCursor} from '../components/MotionFX';

type ArgItem = {text: string; label: string; color: string};

type Props = {
  title: string;
  cell: string;
  formula: string;
  args: ArgItem[];
};

export const FormulaScene: React.FC<Props> = ({title, cell, formula, args}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const barPop = pop(frame, fps, 6, 13, 180);
  const typedCount = Math.round(
    interpolate(frame, [10, 52], [0, formula.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const visibleFormula = formula.slice(0, typedCount);
  const blink = Math.floor(frame / 8) % 2 === 0;

  return (
    <SceneFrame gap={24}>
      <SceneTitle text={title} size={54} />

      {/* Excel Formula Bar Mockup */}
      <div
        style={{
          ...card,
          width: '100%',
          overflow: 'hidden',
          border: `3.5px solid ${C.green}`,
          transform: `scale(${0.92 + 0.08 * barPop})`,
          opacity: barPop,
        }}
      >
        <div
          style={{
            background: C.green,
            color: C.white,
            padding: '12px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontFamily: FONT,
            fontSize: 21,
            fontWeight: 800,
          }}
        >
          <span>Formula Bar • Sel {cell}</span>
          <span style={{opacity: 0.9}}>Microsoft Excel</span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            padding: '24px 26px',
            background: '#F8FAFC',
          }}
        >
          <div
            style={{
              background: C.greenSoft,
              color: C.green,
              fontFamily: MONO,
              fontSize: 28,
              fontWeight: 900,
              padding: '8px 16px',
              borderRadius: 12,
              flexShrink: 0,
            }}
          >
            fx
          </div>
          <div
            style={{
              fontFamily: MONO,
              fontSize: formula.length > 34 ? 26 : 31,
              fontWeight: 800,
              color: C.ink,
              wordBreak: 'break-word',
              lineHeight: 1.35,
            }}
          >
            {visibleFormula}
            {typedCount < formula.length && blink ? '|' : ''}
          </div>
        </div>
      </div>

      {/* Color-Coded Argument Breakdown Pills */}
      <div style={{position: 'relative', width: '100%', display: 'flex', flexDirection: 'column', gap: 14}}>
        <AnimatedArrow
          startFrame={22}
          color={C.pink}
          style={{position: 'absolute', top: -42, right: 16, zIndex: 20}}
        />
        {args.map((arg, idx) => {
          const tone = TONES[arg.color] || TONES.blue;
          const aPop = pop(frame, fps, 28 + idx * 12, 12, 190);
          return (
            <div
              key={idx}
              style={{
                ...card,
                padding: '18px 24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 16,
                borderLeft: `9px solid ${tone.solid}`,
                transform: `translateY(${(1 - aPop) * 30}px)`,
                opacity: aPop,
              }}
            >
              <span
                style={{
                  background: tone.bg,
                  color: tone.fg,
                  fontFamily: MONO,
                  fontSize: 26,
                  fontWeight: 900,
                  padding: '8px 18px',
                  borderRadius: 12,
                  flexShrink: 0,
                }}
              >
                {arg.text}
              </span>
              <span
                style={{
                  fontFamily: FONT,
                  fontSize: 27,
                  fontWeight: 800,
                  color: C.ink,
                  textAlign: 'right',
                }}
              >
                {arg.label}
              </span>
            </div>
          );
        })}
      </div>
      <ExcelCursor fromX={680} fromY={480} toX={280} toY={240} moveStart={2} moveEnd={14} clickFrame={14} />
    </SceneFrame>
  );
};

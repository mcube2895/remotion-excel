import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT, MONO} from '../theme';
import {SceneFrame, SceneTitle, card, pop} from '../components/ui';
import {AnimatedArrow, ExcelCursor} from '../components/MotionFX';

type Props = {
  title: string;
  bar?: string;
  columns: string[];
  rows: string[][];
  highlightRows?: number[];
  fillCol?: number;
  fillFrom?: number;
  colorize?: Record<string, 'green' | 'red'>;
  dataBarCol?: number;
  removeRows?: number[];
  result?: {label: string; value: string};
};

export const SheetScene: React.FC<Props> = ({
  title,
  bar,
  columns,
  rows,
  highlightRows = [],
  fillCol,
  fillFrom = 0,
  colorize,
  dataBarCol,
  removeRows = [],
  result,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const sheetPop = pop(frame, fps, 4, 13, 175);
  const resPop = pop(frame, fps, 36, 10, 210);

  return (
    <SceneFrame gap={20}>
      <SceneTitle text={title} size={50} />

      <div
        style={{
          ...card,
          width: '100%',
          overflow: 'hidden',
          border: `3.5px solid ${C.green}`,
          transform: `translateY(${(1 - sheetPop) * 30}px) scale(${0.94 + 0.06 * sheetPop})`,
          opacity: sheetPop,
        }}
      >
        {bar && (
          <div
            style={{
              background: '#F1F5F9',
              padding: '12px 20px',
              borderBottom: `2px solid ${C.line}`,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <span
              style={{
                background: C.green,
                color: C.white,
                fontFamily: MONO,
                fontSize: 18,
                fontWeight: 900,
                padding: '4px 10px',
                borderRadius: 8,
              }}
            >
              fx
            </span>
            <span style={{fontFamily: MONO, fontSize: 20, fontWeight: 800, color: C.ink}}>
              {bar}
            </span>
          </div>
        )}

        {/* Column Headers */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${columns.length}, 1fr)`,
            background: C.green,
            color: C.white,
            fontFamily: FONT,
            fontSize: 22,
            fontWeight: 900,
          }}
        >
          {columns.map((col, ci) => (
            <div key={ci} style={{padding: '14px 16px', borderRight: '1px solid rgba(255,255,255,0.2)'}}>
              {col}
            </div>
          ))}
        </div>

        {/* Rows */}
        {rows.map((row, ri) => {
          const isHL = highlightRows.includes(ri);
          const isRemoved = removeRows.includes(ri);
          const removeProgress = isRemoved
            ? interpolate(frame, [28, 48], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
            : 0;
          const hlAnim = isHL ? pop(frame, fps, 16 + ri * 4, 12, 180) : 0;

          return (
            <div
              key={ri}
              style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${columns.length}, 1fr)`,
                background: isRemoved && frame > 16
                  ? C.redSoft
                  : isHL && hlAnim > 0.3
                    ? C.yellowSoft
                    : ri % 2 === 0
                      ? C.white
                      : '#F8FAFC',
                borderBottom: `1.5px solid ${C.line}`,
                fontFamily: FONT,
                fontSize: 23,
                fontWeight: isHL ? 900 : 700,
                color: C.ink,
                opacity: 1 - removeProgress * 0.82,
                textDecoration: isRemoved && removeProgress > 0.4 ? 'line-through' : 'none',
                transform: isRemoved ? `translateX(${removeProgress * 40}px)` : 'none',
              }}
            >
              {row.map((cell, ci) => {
                const isFillCell = fillCol === ci && ri >= fillFrom;
                const fillAnim = isFillCell ? pop(frame, fps, 14 + (ri - fillFrom) * 6, 11, 220) : 1;
                const cTone = colorize?.[cell];
                const barWidth = dataBarCol === ci ? Math.min(95, 25 + ((ri * 29) % 70)) : 0;

                return (
                  <div
                    key={ci}
                    style={{
                      position: 'relative',
                      padding: '13px 16px',
                      borderRight: `1px solid ${C.line}`,
                      overflow: 'hidden',
                    }}
                  >
                    {dataBarCol === ci && (
                      <div
                        style={{
                          position: 'absolute',
                          left: 4,
                          top: 6,
                          bottom: 6,
                          width: `${barWidth * pop(frame, fps, 18 + ri * 4)}%`,
                          background: 'rgba(33,163,102,0.2)',
                          borderRadius: 8,
                        }}
                      />
                    )}
                    <span
                      style={{
                        position: 'relative',
                        display: 'inline-block',
                        opacity: fillAnim,
                        transform: isFillCell ? `scale(${0.7 + 0.3 * fillAnim})` : 'none',
                        background:
                          cTone === 'green'
                            ? C.greenSoft
                            : cTone === 'red'
                              ? C.redSoft
                              : 'transparent',
                        color:
                          cTone === 'green'
                            ? C.green
                            : cTone === 'red'
                              ? C.redDark
                              : isFillCell
                                ? C.green
                                : C.ink,
                        padding: cTone ? '3px 12px' : 0,
                        borderRadius: 999,
                        fontWeight: cTone || isFillCell ? 900 : undefined,
                      }}
                    >
                      {cell}
                    </span>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {result && (
        <div style={{position: 'relative'}}>
          <AnimatedArrow
            startFrame={32}
            color={C.orange}
            flip
            style={{position: 'absolute', left: -95, top: -30}}
          />
          <div
            style={{
              background: `linear-gradient(135deg, ${C.green}, ${C.greenBright})`,
              color: C.white,
              borderRadius: 24,
              padding: '18px 34px',
              display: 'flex',
              alignItems: 'center',
              gap: 20,
              boxShadow: '0 16px 36px rgba(16,124,65,0.32)',
              transform: `scale(${resPop})`,
              opacity: resPop,
            }}
          >
            <span style={{fontFamily: FONT, fontSize: 25, fontWeight: 700, opacity: 0.92}}>
              {result.label}:
            </span>
            <span style={{fontFamily: FONT, fontSize: 36, fontWeight: 900, color: C.yellow}}>
              {result.value}
            </span>
          </div>
        </div>
      )}
      <ExcelCursor fromX={700} fromY={560} toX={440} toY={360} moveStart={8} moveEnd={22} clickFrame={24} />
    </SceneFrame>
  );
};

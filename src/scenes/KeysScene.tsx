import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT, MONO} from '../theme';
import {SceneFrame, SceneTitle, card, pop} from '../components/ui';

type Combo = {
  keys: string[];
  desc: string;
  effect: string;
};

type Props = {
  title: string;
  combos: Combo[];
};

export const KeysScene: React.FC<Props> = ({title, combos}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <SceneFrame gap={28}>
      <SceneTitle text={title} size={54} />

      <div style={{width: '100%', display: 'flex', flexDirection: 'column', gap: 24}}>
        {combos.map((combo, ci) => {
          const effectPop = pop(frame, fps, 24 + ci * 14, 11, 190);
          return (
            <div
              key={ci}
              style={{
                ...card,
                padding: '34px 30px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 24,
                border: `3.5px solid ${C.green}`,
              }}
            >
              {/* 3D Tactile Keyboard Keys */}
              <div style={{display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap', justifyContent: 'center'}}>
                {combo.keys.map((k, ki) => {
                  const kPop = pop(frame, fps, 6 + ki * 7, 10, 230);
                  const pressCycle = Math.sin(frame * 0.25 - ki * 0.6) > 0.7 ? 5 : 0;
                  return (
                    <React.Fragment key={ki}>
                      <div
                        style={{
                          background: `linear-gradient(180deg, #FFFFFF 0%, #F1F5F9 100%)`,
                          color: C.ink,
                          fontFamily: MONO,
                          fontSize: combo.keys.length > 3 ? 40 : 52,
                          fontWeight: 900,
                          padding: combo.keys.length > 3 ? '18px 26px' : '22px 36px',
                          borderRadius: 22,
                          border: `3.5px solid ${C.ink}`,
                          boxShadow: `0 ${10 - pressCycle}px 0 ${C.ink}, 0 18px 28px rgba(15,23,42,0.18)`,
                          transform: `translateY(${pressCycle}px) scale(${kPop})`,
                        }}
                      >
                        {k}
                      </div>
                      {ki < combo.keys.length - 1 && (
                        <span style={{fontFamily: FONT, fontSize: 42, fontWeight: 900, color: C.green}}>+</span>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              <div
                style={{
                  fontFamily: FONT,
                  fontSize: 34,
                  fontWeight: 900,
                  color: C.green,
                  textAlign: 'center',
                }}
              >
                {combo.desc}
              </div>

              <div
                style={{
                  background: C.greenSoft,
                  border: `2.5px solid ${C.greenBright}`,
                  color: C.ink,
                  fontFamily: FONT,
                  fontSize: 28,
                  fontWeight: 800,
                  padding: '14px 28px',
                  borderRadius: 18,
                  textAlign: 'center',
                  transform: `scale(${effectPop})`,
                  opacity: effectPop,
                }}
              >
                ⚡ {combo.effect}
              </div>
            </div>
          );
        })}
      </div>
    </SceneFrame>
  );
};

import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT} from '../theme';
import {SceneFrame, SceneTitle, card, pop} from '../components/ui';
import {AnimatedUnderline} from '../components/MotionFX';

type Props = {
  emoji: string;
  title: string;
  highlight: string;
  sub: string;
};

export const HookScene: React.FC<Props> = ({emoji, title, highlight, sub}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const iconPop = pop(frame, fps, 0, 10, 210);
  const hlPop = pop(frame, fps, 14, 11, 200);
  const subPop = pop(frame, fps, 24, 13, 180);
  const floatY = Math.sin(frame * 0.14) * 6;

  return (
    <SceneFrame gap={26}>
      <div
        style={{
          ...card,
          width: 170,
          height: 170,
          borderRadius: 42,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 92,
          border: `4px solid ${C.greenBright}`,
          transform: `translateY(${floatY}px) scale(${iconPop}) rotate(${(1 - iconPop) * -18}deg)`,
        }}
      >
        {emoji}
      </div>

      <SceneTitle text={title} size={64} />

      <div
        style={{
          background: `linear-gradient(135deg, ${C.green}, ${C.greenBright})`,
          color: C.white,
          fontFamily: FONT,
          fontSize: 56,
          fontWeight: 900,
          padding: '20px 44px',
          borderRadius: 28,
          boxShadow: '0 18px 40px rgba(16, 124, 65, 0.32)',
          transform: `scale(${hlPop}) rotate(-1.5deg)`,
          opacity: hlPop,
          textAlign: 'center',
        }}
      >
        {highlight}
      </div>
      <AnimatedUnderline startFrame={20} width={380} color={C.yellow} />

      <div
        style={{
          background: C.yellowSoft,
          border: `3px solid ${C.yellow}`,
          color: '#854D0E',
          fontFamily: FONT,
          fontSize: 30,
          fontWeight: 800,
          padding: '12px 30px',
          borderRadius: 999,
          transform: `translateY(${(1 - subPop) * 24}px)`,
          opacity: subPop,
        }}
      >
        ✨ {sub}
      </div>
    </SceneFrame>
  );
};

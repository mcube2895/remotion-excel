import React from 'react';
import {evolvePath} from '@remotion/paths';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C} from '../theme';

/**
 * Subtle After-Effects-style cinematic camera micro-zoom & spring punch-in
 */
export const CameraPunch: React.FC<{children: React.ReactNode}> = ({children}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const punch = spring({frame, fps, config: {damping: 16, stiffness: 150}});
  const slowDrift = interpolate(frame, [0, 180], [1, 1.025], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scale = (0.96 + 0.04 * punch) * slowDrift;

  return (
    <div style={{position: 'absolute', inset: 0, transform: `scale(${scale})`, transformOrigin: 'center center'}}>
      {children}
    </div>
  );
};

/**
 * Hand-drawn animated curved arrow using @remotion/paths evolvePath()
 */
export const AnimatedArrow: React.FC<{
  startFrame?: number;
  duration?: number;
  color?: string;
  flip?: boolean;
  style?: React.CSSProperties;
}> = ({startFrame = 18, duration = 22, color = C.pink, flip = false, style}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [startFrame, startFrame + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  if (progress <= 0) return null;

  const curvePath = 'M 14 14 Q 65 8, 86 64';
  const headPath = 'M 70 54 L 87 68 L 98 48';
  const curveEvo = evolvePath(Math.min(1, progress * 1.25), curvePath);
  const headProgress = interpolate(progress, [0.72, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const headEvo = evolvePath(headProgress, headPath);

  return (
    <svg
      width="110"
      height="82"
      viewBox="0 0 110 82"
      fill="none"
      style={{
        transform: flip ? 'scaleX(-1)' : undefined,
        filter: 'drop-shadow(0 6px 10px rgba(15,23,42,0.16))',
        ...style,
      }}
    >
      <path
        d={curvePath}
        stroke={color}
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray={curveEvo.strokeDasharray}
        strokeDashoffset={curveEvo.strokeDashoffset}
      />
      {headProgress > 0 && (
        <path
          d={headPath}
          stroke={color}
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={headEvo.strokeDasharray}
          strokeDashoffset={headEvo.strokeDashoffset}
        />
      )}
    </svg>
  );
};

/**
 * Hand-drawn animated marker underline using @remotion/paths evolvePath()
 */
export const AnimatedUnderline: React.FC<{
  startFrame?: number;
  width?: number;
  color?: string;
}> = ({startFrame = 18, width = 340, color = C.yellow}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [startFrame, startFrame + 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const d = `M 8 16 Q ${width * 0.5} 4, ${width - 8} 14`;
  const evo = evolvePath(progress, d);

  return (
    <svg width={width} height="24" viewBox={`0 0 ${width} 24`} fill="none" style={{marginTop: -6}}>
      <path
        d={d}
        stroke={color}
        strokeWidth="9"
        strokeLinecap="round"
        strokeDasharray={evo.strokeDasharray}
        strokeDashoffset={evo.strokeDashoffset}
      />
    </svg>
  );
};

/**
 * Realistic Animated Mouse Pointer + Tactile Click Ripple Ring
 */
export const ExcelCursor: React.FC<{
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  moveStart?: number;
  moveEnd?: number;
  clickFrame?: number;
  hideAt?: number;
}> = ({fromX, fromY, toX, toY, moveStart = 6, moveEnd = 24, clickFrame = 26, hideAt}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const move = spring({
    frame: Math.max(0, frame - moveStart),
    fps,
    durationInFrames: Math.max(8, moveEnd - moveStart),
    config: {damping: 16, stiffness: 120},
  });

  const x = interpolate(move, [0, 1], [fromX, toX]);
  const y = interpolate(move, [0, 1], [fromY, toY]);

  const isClicking = frame >= clickFrame && frame <= clickFrame + 8;
  const clickScale = isClicking ? 0.84 : 1;

  const rippleT = interpolate(frame, [clickFrame, clickFrame + 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const appear = interpolate(frame, [moveStart - 2, moveStart + 4], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  if (appear <= 0 || (hideAt !== undefined && frame >= hideAt)) return null;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        zIndex: 60,
        pointerEvents: 'none',
        opacity: appear,
      }}
    >
      {/* Expanding Click Ripple */}
      {rippleT > 0 && rippleT < 1 && (
        <div
          style={{
            position: 'absolute',
            left: -26,
            top: -26,
            width: 52,
            height: 52,
            borderRadius: '50%',
            border: `5px solid ${C.greenBright}`,
            transform: `scale(${0.4 + rippleT * 1.8})`,
            opacity: 1 - rippleT,
          }}
        />
      )}

      {/* Sleek Pointer Arrow SVG */}
      <svg
        width="54"
        height="54"
        viewBox="0 0 48 48"
        fill="none"
        style={{
          transform: `scale(${clickScale})`,
          transformOrigin: '4px 4px',
          filter: 'drop-shadow(0 8px 12px rgba(15,23,42,0.32))',
        }}
      >
        <path
          d="M6 4 L6 38 L15 29 L22 43 L28 40 L21 26 L34 26 Z"
          fill="#FFFFFF"
          stroke="#0F172A"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

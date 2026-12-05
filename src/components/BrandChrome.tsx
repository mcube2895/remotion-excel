import React from 'react';
import {Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONT_FAMILY} from '../theme';

interface BrandChromeProps {
  sceneLabel: string;
}

/**
 * Background CERAH & FRESH (Modern Bright Fintech Aesthetic):
 * Putih bersih bergradasi mint-sky lembut & cahaya emas hangat,
 * agar video terlihat terang, profesional, ramah mata, dan standout di feed TikTok/Reels!
 */
export const BrandChrome: React.FC<BrandChromeProps> = ({sceneLabel}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  const progress = interpolate(frame, [0, durationInFrames], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const orb1X = 18 + Math.sin(frame * 0.018) * 10;
  const orb2X = 82 + Math.cos(frame * 0.015) * 10;

  return (
    <>
      {/* Bright, Airy Modern Light Gradient Background */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(165deg, #FFFFFF 0%, #F0FDFA 42%, #FEFCE8 100%)',
        }}
      />

      {/* Soft Floating Warm Gold & Teal Ambient Orbs */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at ${orb1X}% 18%, rgba(20, 184, 166, 0.16) 0%, transparent 45%), radial-gradient(circle at ${orb2X}% 75%, rgba(234, 179, 8, 0.2) 0%, transparent 48%)`,
        }}
      />

      {/* Clean Subtle Light Architectural Grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.35,
          backgroundImage:
            'linear-gradient(to right, rgba(15, 76, 92, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 76, 92, 0.08) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      {/* Top Safe Header Bar (below TikTok/IG top icons) */}
      <div
        style={{
          position: 'absolute',
          top: 96,
          left: 56,
          right: 56,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 30,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            background: 'rgba(255, 255, 255, 0.94)',
            border: '2px solid rgba(15, 76, 92, 0.14)',
            borderRadius: 999,
            padding: '10px 24px 10px 12px',
            boxShadow: '0 10px 26px rgba(15, 76, 92, 0.1)',
          }}
        >
          <Img
            src={staticFile('assets/logo_kaladigital.jpg')}
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              objectFit: 'cover',
              border: `2px solid ${COLORS.accent}`,
            }}
          />
          <div style={{display: 'flex', flexDirection: 'column'}}>
            <span
              style={{
                fontFamily: FONT_FAMILY,
                color: COLORS.primaryDark,
                fontSize: 22,
                fontWeight: 900,
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
              }}
            >
              KalaDigital
            </span>
            <span
              style={{
                fontFamily: FONT_FAMILY,
                color: '#B45309',
                fontSize: 16,
                fontWeight: 700,
                lineHeight: 1.2,
              }}
            >
              @kaladigital.id
            </span>
          </div>
        </div>

        <div
          style={{
            background: COLORS.primary,
            borderRadius: 999,
            padding: '11px 22px',
            fontFamily: FONT_FAMILY,
            color: COLORS.white,
            fontSize: 19,
            fontWeight: 800,
            letterSpacing: '0.03em',
            textTransform: 'uppercase',
            boxShadow: '0 8px 20px rgba(15, 76, 92, 0.22)',
          }}
        >
          {sceneLabel}
        </div>
      </div>

      {/* Sleek Top Progress Bar */}
      <div
        style={{
          position: 'absolute',
          top: 66,
          left: 56,
          right: 56,
          height: 7,
          borderRadius: 999,
          background: 'rgba(15, 76, 92, 0.14)',
          overflow: 'hidden',
          zIndex: 30,
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: '100%',
            borderRadius: 999,
            background: `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.accent})`,
          }}
        />
      </div>
    </>
  );
};

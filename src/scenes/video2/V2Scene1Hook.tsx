import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONT_FAMILY} from '../../theme';

const BILLS = [
  {icon: '🏍️', label: 'Cicilan Motor', amount: '-Rp 950.000', delay: 18, tilt: -2.5},
  {icon: '📱', label: 'Tagihan PayLater', amount: '-Rp 550.000', delay: 42, tilt: 2.0},
  {icon: '💳', label: 'Cicilan HP / Gadget', amount: '-Rp 450.000', delay: 66, tilt: -1.5},
];

/**
 * Video 2 — Scene 1 (Hook):
 * Kartu-kartu tagihan (Motor, PayLater, HP) jatuh menumpuk dengan animasi spring
 * sambil menggerus bar gaji secara dramatis!
 */
export const V2Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const titlePop = spring({frame, fps, config: {damping: 12, stiffness: 180}});

  // Salary remaining bar drops with each bill arrival
  const remainingPct = interpolate(frame, [15, 38, 62, 86], [100, 74, 52, 24], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const remainingRp = Math.round(
    interpolate(frame, [15, 86], [6000000, 1450000], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  // Subtle impact shake when each bill lands
  const shake1 = frame >= 24 && frame <= 32 ? Math.sin(frame * 2.2) * 5 : 0;
  const shake2 = frame >= 48 && frame <= 56 ? Math.sin(frame * 2.2) * 6 : 0;
  const shake3 = frame >= 72 && frame <= 82 ? Math.sin(frame * 2.2) * 8 : 0;
  const totalShake = shake1 + shake2 + shake3;

  const badgePop = spring({
    frame: Math.max(0, frame - 92),
    fps,
    config: {damping: 10, stiffness: 220},
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: 210,
        paddingLeft: 52,
        paddingRight: 52,
      }}
    >
      {/* Dynamic Kinetic Headline */}
      <div
        style={{
          fontFamily: FONT_FAMILY,
          fontSize: 58,
          fontWeight: 900,
          color: COLORS.primaryDark,
          textAlign: 'center',
          lineHeight: 1.08,
          letterSpacing: '-0.03em',
          marginBottom: 28,
          transform: `scale(${0.86 + titlePop * 0.14})`,
          opacity: titlePop,
        }}
      >
        PUNYA CICILAN MOTOR
        <br />
        <span style={{color: '#D97706'}}>& PAYLATER?</span>
      </div>

      {/* Animated Salary Bar getting crushed by bills */}
      <div
        style={{
          width: '100%',
          maxWidth: 940,
          background: COLORS.white,
          borderRadius: 30,
          padding: '26px 32px',
          boxShadow: '0 20px 44px rgba(15, 76, 92, 0.14)',
          border: `3.5px solid ${remainingPct < 35 ? COLORS.danger : COLORS.primary}`,
          marginBottom: 24,
          transform: `translateX(${totalShake}px)`,
        }}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12}}>
          <span style={{fontFamily: FONT_FAMILY, fontSize: 22, fontWeight: 800, color: COLORS.neutralMuted}}>
            SISA GAJI BULAN INI
          </span>
          <span
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 40,
              fontWeight: 900,
              color: remainingPct < 35 ? COLORS.danger : COLORS.primary,
            }}
          >
            Rp {remainingRp.toLocaleString('id-ID')}
          </span>
        </div>
        <div style={{height: 22, borderRadius: 999, background: '#E2E8F0', overflow: 'hidden'}}>
          <div
            style={{
              width: `${remainingPct}%`,
              height: '100%',
              borderRadius: 999,
              background:
                remainingPct < 35
                  ? `linear-gradient(90deg, ${COLORS.danger}, #F97316)`
                  : `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.emerald})`,
            }}
          />
        </div>
      </div>

      {/* Dropping Bill Cards */}
      <div style={{width: '100%', maxWidth: 940, display: 'flex', flexDirection: 'column', gap: 16}}>
        {BILLS.map((bill) => {
          const drop = spring({
            frame: Math.max(0, frame - bill.delay),
            fps,
            config: {damping: 11, stiffness: 190},
          });
          return (
            <div
              key={bill.label}
              style={{
                background: COLORS.white,
                borderRadius: 24,
                padding: '22px 30px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderLeft: `10px solid ${COLORS.danger}`,
                boxShadow: '0 14px 30px rgba(239, 68, 68, 0.16)',
                transform: `translateY(${(1 - drop) * -90}px) rotate(${bill.tilt * drop}deg) scale(${0.92 + drop * 0.08})`,
                opacity: drop,
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
                <span style={{fontSize: 42}}>{bill.icon}</span>
                <div>
                  <div style={{fontFamily: FONT_FAMILY, fontSize: 30, fontWeight: 900, color: COLORS.neutralDark}}>
                    {bill.label}
                  </div>
                  <div style={{fontFamily: FONT_FAMILY, fontSize: 19, fontWeight: 700, color: COLORS.danger}}>
                    Autodebet Jatuh Tempo!
                  </div>
                </div>
              </div>
              <div style={{fontFamily: FONT_FAMILY, fontSize: 36, fontWeight: 900, color: COLORS.danger}}>
                {bill.amount}
              </div>
            </div>
          );
        })}
      </div>

      {/* Pop Stamp */}
      <div
        style={{
          marginTop: 26,
          background: COLORS.primaryDark,
          color: COLORS.accentBright,
          fontFamily: FONT_FAMILY,
          fontSize: 30,
          fontWeight: 900,
          padding: '15px 36px',
          borderRadius: 999,
          boxShadow: '0 14px 30px rgba(7, 42, 51, 0.25)',
          transform: `scale(${badgePop})`,
          opacity: badgePop,
        }}
      >
        BISA TETAP NABUNG NGGAK SIH?! 🤔
      </div>
    </div>
  );
};

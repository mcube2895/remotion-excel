import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONT_FAMILY} from '../theme';

const LEAKS = [
  {icon: '☕', title: 'Kopi & Nongkrong', amount: '-Rp 680.000', tag: 'Bocor Halus', delay: 20, tilt: -1.8},
  {icon: '🛒', title: 'Checkout Impulsif', amount: '-Rp 1.250.000', tag: 'Tanpa Batas', delay: 46, tilt: 1.5},
  {icon: '💳', title: 'Cicilan & PayLater', amount: '-Rp 1.450.000', tag: 'Numpuk Tiap Bulan', delay: 72, tilt: -1.2},
];

/**
 * Scene 2 (Pain & Insight — High-Motion Upgrade):
 * 3 kartu kebocoran halus jatuh miring dinamis + total kebocoran counter berjalan ke -Rp 3.380.000!
 */
export const Scene2Pain: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const titleIn = spring({frame, fps, config: {damping: 13, stiffness: 170}});

  const totalLeak = Math.round(
    interpolate(frame, [20, 105], [0, 3380000], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  const insightPop = spring({
    frame: Math.max(0, frame - 115),
    fps,
    config: {damping: 11, stiffness: 200},
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: 205,
        paddingLeft: 52,
        paddingRight: 52,
      }}
    >
      <div
        style={{
          fontFamily: FONT_FAMILY,
          fontSize: 54,
          fontWeight: 900,
          color: COLORS.primaryDark,
          textAlign: 'center',
          lineHeight: 1.12,
          marginBottom: 24,
          opacity: titleIn,
          transform: `translateY(${(1 - titleIn) * 24}px)`,
        }}
      >
        Bukan Gajinya Kurang...
        <br />
        <span style={{color: '#D97706'}}>Tapi Belum Dibagi Posnya!</span>
      </div>

      {/* Total Leak Counter Bar */}
      <div
        style={{
          width: '100%',
          maxWidth: 940,
          background: '#FEF2F2',
          border: `3px solid ${COLORS.danger}`,
          borderRadius: 24,
          padding: '18px 30px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 22,
          boxShadow: '0 12px 26px rgba(239, 68, 68, 0.14)',
        }}
      >
        <span style={{fontFamily: FONT_FAMILY, fontSize: 23, fontWeight: 900, color: '#991B1B'}}>
          🔥 TOTAL KEBOCORAN BULAN INI
        </span>
        <span style={{fontFamily: FONT_FAMILY, fontSize: 40, fontWeight: 900, color: COLORS.danger}}>
          -Rp {totalLeak.toLocaleString('id-ID')}
        </span>
      </div>

      {/* 3 Tilted Animated Money Leak Cards */}
      <div style={{width: '100%', maxWidth: 940, display: 'flex', flexDirection: 'column', gap: 18}}>
        {LEAKS.map((leak, idx) => {
          const anim = spring({
            frame: Math.max(0, frame - leak.delay),
            fps,
            config: {damping: 11, stiffness: 190},
          });
          return (
            <div
              key={leak.title}
              style={{
                background: COLORS.white,
                borderRadius: 26,
                padding: '22px 30px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxShadow: '0 16px 34px rgba(15, 76, 92, 0.12)',
                borderLeft: `10px solid ${COLORS.danger}`,
                transform: `translateX(${(1 - anim) * (idx % 2 === 0 ? -95 : 95)}px) rotate(${leak.tilt * anim}deg)`,
                opacity: anim,
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
                <span style={{fontSize: 42}}>{leak.icon}</span>
                <div>
                  <div style={{fontFamily: FONT_FAMILY, fontSize: 30, fontWeight: 900, color: COLORS.neutralDark}}>
                    {leak.title}
                  </div>
                  <div
                    style={{
                      display: 'inline-block',
                      marginTop: 5,
                      background: COLORS.dangerSoft,
                      color: COLORS.danger,
                      fontFamily: FONT_FAMILY,
                      fontSize: 19,
                      fontWeight: 800,
                      padding: '4px 14px',
                      borderRadius: 999,
                    }}
                  >
                    {leak.tag}
                  </div>
                </div>
              </div>
              <div style={{fontFamily: FONT_FAMILY, fontSize: 36, fontWeight: 900, color: COLORS.danger}}>
                {leak.amount}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Insight Pill */}
      <div
        style={{
          marginTop: 26,
          background: '#FEF3C7',
          border: `2.5px solid ${COLORS.accent}`,
          borderRadius: 24,
          padding: '18px 32px',
          fontFamily: FONT_FAMILY,
          fontSize: 28,
          fontWeight: 900,
          color: '#92400E',
          textAlign: 'center',
          boxShadow: '0 12px 26px rgba(217, 119, 6, 0.16)',
          transform: `scale(${insightPop})`,
          opacity: insightPop,
        }}
      >
        Tanpa sistem pos gaji ➔ Uang habis tanpa jejak!
      </div>
    </div>
  );
};

import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONT_FAMILY} from '../theme';

const CONFETTI = Array.from({length: 14}, (_, i) => ({
  id: i,
  angle: (i / 14) * Math.PI * 2,
  dist: 75 + (i % 3) * 35,
  color: i % 3 === 0 ? COLORS.accentBright : i % 3 === 1 ? COLORS.emerald : COLORS.primary,
}));

/**
 * Scene 5 (7 Tab Otomatis + 7 Grafik — High-Motion Upgrade):
 * Dana Darurat mengisi bar -> Cicilan hitung mundur ke BEBAS UTANG + confetti ->
 * Net Worth melesat naik -> Badge Excel & Google Sheets HP!
 */
export const Scene5AllTabs: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const headerIn = spring({frame, fps, config: {damping: 14, stiffness: 165}});
  const card1 = spring({frame: Math.max(0, frame - 16), fps, config: {damping: 12, stiffness: 180}});
  const card2 = spring({frame: Math.max(0, frame - 60), fps, config: {damping: 12, stiffness: 180}});
  const card3 = spring({frame: Math.max(0, frame - 108), fps, config: {damping: 12, stiffness: 180}});
  const devicePop = spring({frame: Math.max(0, frame - 160), fps, config: {damping: 11, stiffness: 200}});

  const goalProgress = interpolate(frame, [26, 95], [18, 78], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const debtMonths = Math.max(
    0,
    Math.round(
      interpolate(frame, [72, 138], [14, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    )
  );
  const confettiT = interpolate(frame, [138, 185], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const netWorth = Math.round(
    interpolate(frame, [118, 195], [18500000, 64250000], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: 200,
        paddingLeft: 50,
        paddingRight: 50,
      }}
    >
      <div
        style={{
          fontFamily: FONT_FAMILY,
          fontSize: 48,
          fontWeight: 900,
          color: COLORS.primaryDark,
          textAlign: 'center',
          lineHeight: 1.12,
          marginBottom: 24,
          opacity: headerIn,
        }}
      >
        7 Tab Otomatis + 7 Grafik
        <br />
        <span style={{color: '#D97706'}}>Dalam 1 File Rapi!</span>
      </div>

      <div style={{width: '100%', maxWidth: 960, display: 'flex', flexDirection: 'column', gap: 18}}>
        {/* Tab 05: Dana Darurat */}
        <div
          style={{
            background: COLORS.white,
            borderRadius: 26,
            padding: '22px 28px',
            boxShadow: '0 18px 36px rgba(15, 76, 92, 0.14)',
            borderLeft: `10px solid ${COLORS.emerald}`,
            transform: `translateX(${(1 - card1) * -70}px)`,
            opacity: card1,
          }}
        >
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10}}>
            <div>
              <div style={{fontFamily: FONT_FAMILY, fontSize: 17, fontWeight: 900, color: COLORS.emerald}}>
                TAB 05 • DANA DARURAT & GOALS
              </div>
              <div style={{fontFamily: FONT_FAMILY, fontSize: 28, fontWeight: 900, color: COLORS.neutralDark}}>
                Target Rp 30.000.000
              </div>
            </div>
            <div style={{textAlign: 'right'}}>
              <div style={{fontFamily: FONT_FAMILY, fontSize: 17, fontWeight: 700, color: COLORS.neutralMuted}}>
                Wajib Nabung / Bln
              </div>
              <div style={{fontFamily: FONT_FAMILY, fontSize: 26, fontWeight: 900, color: COLORS.primary}}>
                Rp 1.250.000
              </div>
            </div>
          </div>
          <div style={{height: 16, borderRadius: 999, background: '#E2E8F0', overflow: 'hidden'}}>
            <div
              style={{
                width: `${goalProgress}%`,
                height: '100%',
                background: `linear-gradient(90deg, ${COLORS.emerald}, #34D399)`,
                borderRadius: 999,
              }}
            />
          </div>
        </div>

        {/* Tab 06: Debt Snowball + Mini Confetti */}
        <div
          style={{
            position: 'relative',
            background: COLORS.white,
            borderRadius: 26,
            padding: '22px 28px',
            boxShadow: '0 18px 36px rgba(15, 76, 92, 0.14)',
            borderLeft: `10px solid ${COLORS.accent}`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            transform: `translateX(${(1 - card2) * 70}px)`,
            opacity: card2,
          }}
        >
          <div>
            <div style={{fontFamily: FONT_FAMILY, fontSize: 17, fontWeight: 900, color: '#B45309'}}>
              TAB 06 • TRACKER CICILAN & UTANG
            </div>
            <div style={{fontFamily: FONT_FAMILY, fontSize: 28, fontWeight: 900, color: COLORS.neutralDark}}>
              Simulasi Pelunasan Otomatis
            </div>
          </div>
          <div style={{position: 'relative'}}>
            {debtMonths === 0 &&
              CONFETTI.map((c) => {
                const x = Math.cos(c.angle) * c.dist * confettiT;
                const y = Math.sin(c.angle) * c.dist * confettiT;
                const op = interpolate(confettiT, [0, 0.7, 1], [1, 1, 0]);
                return (
                  <div
                    key={c.id}
                    style={{
                      position: 'absolute',
                      left: '50%',
                      top: '50%',
                      width: 11,
                      height: 7,
                      borderRadius: 3,
                      background: c.color,
                      transform: `translate(${x}px, ${y}px) rotate(${confettiT * 300}deg)`,
                      opacity: op,
                    }}
                  />
                );
              })}
            <div
              style={{
                background: debtMonths === 0 ? COLORS.emerald : COLORS.primary,
                color: COLORS.white,
                fontFamily: FONT_FAMILY,
                fontSize: 24,
                fontWeight: 900,
                padding: '12px 22px',
                borderRadius: 18,
              }}
            >
              {debtMonths === 0 ? '🎉 BEBAS UTANG!' : `${debtMonths} Bln Lagi`}
            </div>
          </div>
        </div>

        {/* Tab 07: Personal Net Worth */}
        <div
          style={{
            background: COLORS.white,
            borderRadius: 26,
            padding: '22px 28px',
            boxShadow: '0 18px 36px rgba(15, 76, 92, 0.14)',
            borderLeft: `10px solid ${COLORS.primary}`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            transform: `translateX(${(1 - card3) * -70}px)`,
            opacity: card3,
          }}
        >
          <div>
            <div style={{fontFamily: FONT_FAMILY, fontSize: 17, fontWeight: 900, color: COLORS.primary}}>
              TAB 07 • KEKAYAAN BERSIH (NET WORTH)
            </div>
            <div style={{fontFamily: FONT_FAMILY, fontSize: 23, fontWeight: 700, color: COLORS.neutralMuted}}>
              Kas + Emas + Reksadana − Utang
            </div>
          </div>
          <div style={{fontFamily: FONT_FAMILY, fontSize: 34, fontWeight: 900, color: COLORS.primaryDark}}>
            Rp {netWorth.toLocaleString('id-ID')}
          </div>
        </div>
      </div>

      {/* Compatibility Pills */}
      <div
        style={{
          marginTop: 26,
          display: 'flex',
          gap: 18,
          transform: `scale(${devicePop})`,
          opacity: devicePop,
        }}
      >
        <div
          style={{
            background: '#ECFDF5',
            border: `2.5px solid ${COLORS.emerald}`,
            color: '#065F46',
            fontFamily: FONT_FAMILY,
            fontSize: 24,
            fontWeight: 900,
            padding: '14px 26px',
            borderRadius: 999,
            boxShadow: '0 8px 20px rgba(16, 185, 129, 0.14)',
          }}
        >
          💻 Microsoft Excel
        </div>
        <div
          style={{
            background: '#FEFCE8',
            border: `2.5px solid ${COLORS.accent}`,
            color: '#854D0E',
            fontFamily: FONT_FAMILY,
            fontSize: 24,
            fontWeight: 900,
            padding: '14px 26px',
            borderRadius: 999,
            boxShadow: '0 8px 20px rgba(227, 160, 8, 0.16)',
          }}
        >
          📱 Google Sheets (HP)
        </div>
      </div>
    </div>
  );
};

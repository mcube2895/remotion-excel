import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONT_FAMILY} from '../../theme';

const CONFETTI = Array.from({length: 18}, (_, i) => ({
  id: i,
  angle: (i / 18) * Math.PI * 2,
  dist: 120 + (i % 4) * 55,
  color: i % 3 === 0 ? COLORS.accentBright : i % 3 === 1 ? COLORS.emerald : COLORS.primary,
  size: 12 + (i % 3) * 5,
}));

/**
 * Video 2 — Scene 4 (Live Demo 06_CICILAN_UTANG):
 * Animasi metode Debt Snowball: PayLater LUNAS -> Cicilan HP LUNAS -> Cicilan Motor
 * menghitung mundur 12 Bln -> 0 Bln -> LEDAKAN CONFETTI + BADGE "🎉 BEBAS UTANG!"
 */
export const V2Scene4DebtSnowball: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cardIn = spring({frame, fps, config: {damping: 14, stiffness: 165}});

  const debt1Paid = frame >= 75;
  const debt2Paid = frame >= 140;
  const motorMonths = Math.max(
    0,
    Math.round(
      interpolate(frame, [150, 235], [12, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    )
  );
  const allPaid = frame >= 235;

  const bebasPop = spring({
    frame: Math.max(0, frame - 235),
    fps,
    config: {damping: 9, stiffness: 220},
  });

  const confettiT = interpolate(frame, [235, 295], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const debts = [
    {
      name: '1. PayLater (Terkecil)',
      total: 'Rp 1.800.000',
      pct: interpolate(frame, [25, 75], [35, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
      status: debt1Paid ? '✓ LUNAS!' : 'Prioritas #1',
      paid: debt1Paid,
    },
    {
      name: '2. Cicilan HP',
      total: 'Rp 3.200.000',
      pct: interpolate(frame, [80, 140], [20, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
      status: debt2Paid ? '✓ LUNAS!' : 'Prioritas #2',
      paid: debt2Paid,
    },
    {
      name: '3. Cicilan Motor',
      total: 'Rp 11.400.000',
      pct: interpolate(frame, [150, 235], [25, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
      status: allPaid ? '✓ LUNAS!' : `${motorMonths} Bln Lagi`,
      paid: allPaid,
    },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: 205,
        paddingLeft: 50,
        paddingRight: 50,
      }}
    >
      <div
        style={{
          fontFamily: FONT_FAMILY,
          fontSize: 50,
          fontWeight: 900,
          color: COLORS.primaryDark,
          textAlign: 'center',
          lineHeight: 1.12,
          marginBottom: 24,
          opacity: cardIn,
        }}
      >
        Metode Debt Snowball
        <br />
        <span style={{color: '#D97706'}}>Lunasi dari yang Terkecil!</span>
      </div>

      {/* Main Debt Tracker Card */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 960,
          background: COLORS.white,
          borderRadius: 34,
          padding: 34,
          boxShadow: '0 24px 54px rgba(15, 76, 92, 0.16)',
          border: `4px solid ${allPaid ? COLORS.emerald : COLORS.primary}`,
          transform: `translateY(${(1 - cardIn) * 35}px)`,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 22,
          }}
        >
          <span
            style={{
              background: '#EEF2FF',
              color: '#4338CA',
              fontFamily: FONT_FAMILY,
              fontSize: 21,
              fontWeight: 900,
              padding: '8px 20px',
              borderRadius: 999,
            }}
          >
            06_CICILAN_UTANG • Tracker Pelunasan
          </span>
          <span style={{fontFamily: FONT_FAMILY, fontSize: 21, fontWeight: 800, color: COLORS.neutralMuted}}>
            Otomatis Hitung Sisa Bulan
          </span>
        </div>

        <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
          {debts.map((d) => (
            <div
              key={d.name}
              style={{
                background: d.paid ? '#ECFDF5' : COLORS.neutralLight,
                borderRadius: 22,
                padding: '20px 24px',
                border: `2px solid ${d.paid ? COLORS.emerald : '#E2E8F0'}`,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 10,
                }}
              >
                <div>
                  <div style={{fontFamily: FONT_FAMILY, fontSize: 27, fontWeight: 900, color: COLORS.neutralDark}}>
                    {d.name}
                  </div>
                  <div style={{fontFamily: FONT_FAMILY, fontSize: 20, fontWeight: 700, color: COLORS.neutralMuted}}>
                    Total Awal: {d.total}
                  </div>
                </div>
                <div
                  style={{
                    background: d.paid ? COLORS.emerald : COLORS.primary,
                    color: COLORS.white,
                    fontFamily: FONT_FAMILY,
                    fontSize: 23,
                    fontWeight: 900,
                    padding: '10px 22px',
                    borderRadius: 999,
                  }}
                >
                  {d.status}
                </div>
              </div>
              <div style={{height: 16, borderRadius: 999, background: '#E2E8F0', overflow: 'hidden'}}>
                <div
                  style={{
                    width: `${d.pct}%`,
                    height: '100%',
                    borderRadius: 999,
                    background: d.paid
                      ? `linear-gradient(90deg, ${COLORS.emerald}, #34D399)`
                      : `linear-gradient(90deg, #6366F1, ${COLORS.primary})`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Confetti Explosion + Giant BEBAS UTANG Badge */}
        {allPaid && (
          <div
            style={{
              position: 'relative',
              marginTop: 26,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            {CONFETTI.map((c) => {
              const x = Math.cos(c.angle) * c.dist * confettiT;
              const y = Math.sin(c.angle) * c.dist * confettiT - 20 * confettiT;
              const op = interpolate(confettiT, [0, 0.7, 1], [1, 1, 0]);
              return (
                <div
                  key={c.id}
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: '50%',
                    width: c.size,
                    height: c.size * 0.65,
                    borderRadius: 4,
                    background: c.color,
                    transform: `translate(${x}px, ${y}px) rotate(${confettiT * 360}deg)`,
                    opacity: op,
                  }}
                />
              );
            })}
            <div
              style={{
                background: `linear-gradient(135deg, ${COLORS.emerald}, #059669)`,
                color: COLORS.white,
                fontFamily: FONT_FAMILY,
                fontSize: 38,
                fontWeight: 900,
                padding: '16px 46px',
                borderRadius: 999,
                boxShadow: '0 16px 36px rgba(16, 185, 129, 0.45)',
                transform: `scale(${bebasPop})`,
              }}
            >
              🎉 STATUS: BEBAS UTANG!
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONT_FAMILY} from '../../theme';

/**
 * Video 2 — Scene 2 (Myth-Busting):
 * Kartu rumus kaku 50/30/20 dicoret dengan stempel merah animatif,
 * lalu muncul kartu rumus fleksibel 50/20/15/15 yang melompat masuk!
 */
export const V2Scene2MythBust: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const oldCardIn = spring({frame, fps, config: {damping: 14, stiffness: 170}});
  const slashProgress = interpolate(frame, [28, 48], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const stampPop = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: {damping: 10, stiffness: 240},
  });

  const newCardIn = spring({
    frame: Math.max(0, frame - 92),
    fps,
    config: {damping: 12, stiffness: 180},
  });

  const badges = [
    {pct: '50%', label: 'Needs', bg: COLORS.primary},
    {pct: '20%', label: 'Cicilan', bg: '#6366F1'},
    {pct: '15%', label: 'Tabungan', bg: COLORS.emerald},
    {pct: '15%', label: 'Jajan', bg: COLORS.accent},
  ];

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: 215,
        paddingLeft: 52,
        paddingRight: 52,
      }}
    >
      <div
        style={{
          fontFamily: FONT_FAMILY,
          fontSize: 52,
          fontWeight: 900,
          color: COLORS.primaryDark,
          textAlign: 'center',
          lineHeight: 1.12,
          marginBottom: 30,
          opacity: oldCardIn,
        }}
      >
        STOP Pakai Rumus Kaku
        <br />
        <span style={{color: COLORS.danger}}>Kalau Masih Ada Cicilan!</span>
      </div>

      {/* OLD RIGID 50/30/20 CARD WITH ANIMATED RED SLASH */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 920,
          background: '#F8FAFC',
          borderRadius: 30,
          padding: '30px 36px',
          border: '3px solid #CBD5E1',
          boxShadow: '0 14px 30px rgba(15, 76, 92, 0.1)',
          opacity: oldCardIn * (frame > 92 ? 0.55 : 1),
          transform: `scale(${frame > 92 ? 0.94 : 1})`,
          marginBottom: 28,
        }}
      >
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 22,
            fontWeight: 800,
            color: COLORS.neutralMuted,
            textAlign: 'center',
            marginBottom: 12,
          }}
        >
          RUMUS LAMA (TANPA POS CICILAN)
        </div>
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 72,
            fontWeight: 900,
            color: '#64748B',
            textAlign: 'center',
            letterSpacing: '0.06em',
          }}
        >
          50 / 30 / 20
        </div>

        {/* Animated Diagonal Red Cross-Out Line */}
        <svg
          style={{position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none'}}
          viewBox="0 0 920 180"
        >
          <line
            x1="120"
            y1="150"
            x2={120 + 680 * slashProgress}
            y2={150 - 120 * slashProgress}
            stroke={COLORS.danger}
            strokeWidth="14"
            strokeLinecap="round"
          />
        </svg>

        {/* Slamming Stamp */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: `translate(-50%, -50%) rotate(-6deg) scale(${stampPop})`,
            background: COLORS.danger,
            color: COLORS.white,
            fontFamily: FONT_FAMILY,
            fontSize: 28,
            fontWeight: 900,
            padding: '10px 28px',
            borderRadius: 14,
            boxShadow: '0 10px 24px rgba(239, 68, 68, 0.45)',
            opacity: stampPop,
          }}
        >
          ✗ BIKIN STRES & GAGAL NABUNG!
        </div>
      </div>

      {/* NEW FLEXIBLE 50 / 20 / 15 / 15 FORMULA CARD */}
      <div
        style={{
          width: '100%',
          maxWidth: 920,
          background: COLORS.white,
          borderRadius: 34,
          padding: '32px 34px',
          border: `4px solid ${COLORS.primary}`,
          boxShadow: '0 24px 52px rgba(15, 76, 92, 0.2)',
          transform: `translateY(${(1 - newCardIn) * 60}px) scale(${0.92 + newCardIn * 0.08})`,
          opacity: newCardIn,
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
              background: COLORS.emeraldSoft,
              color: '#047857',
              fontFamily: FONT_FAMILY,
              fontSize: 21,
              fontWeight: 900,
              padding: '8px 20px',
              borderRadius: 999,
            }}
          >
            ✓ SOLUSI FLEKSIBEL KALADIGITAL
          </span>
          <span style={{fontFamily: FONT_FAMILY, fontSize: 22, fontWeight: 800, color: COLORS.primary}}>
            Geser Porsi Sesuai Kondisi!
          </span>
        </div>

        <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16}}>
          {badges.map((b, idx) => {
            const bPop = spring({
              frame: Math.max(0, frame - (105 + idx * 10)),
              fps,
              config: {damping: 10, stiffness: 220},
            });
            return (
              <div
                key={b.label}
                style={{
                  background: b.bg,
                  borderRadius: 22,
                  padding: '22px 12px',
                  textAlign: 'center',
                  color: COLORS.white,
                  boxShadow: '0 10px 22px rgba(0,0,0,0.14)',
                  transform: `scale(${bPop})`,
                }}
              >
                <div style={{fontFamily: FONT_FAMILY, fontSize: 44, fontWeight: 900, lineHeight: 1}}>
                  {b.pct}
                </div>
                <div style={{fontFamily: FONT_FAMILY, fontSize: 21, fontWeight: 800, marginTop: 8, opacity: 0.95}}>
                  {b.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

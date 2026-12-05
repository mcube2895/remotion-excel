import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONT_FAMILY} from '../theme';

const MINI_ALERTS = [
  {icon: '☕', text: 'Kopi & Jajan', amt: '-Rp 85.000', delay: 22},
  {icon: '🛍️', text: 'Checkout Flash Sale', amt: '-Rp 420.000', delay: 38},
  {icon: '💳', text: 'Autodebet Cicilan', amt: '-Rp 950.000', delay: 54},
];

/**
 * Scene 1 (Hook — High-Motion Upgrade):
 * Kalender melompat Tgl 1 -> Tgl 15, saldo anjlok Rp 5.000.000 -> Rp 127.400
 * sambil 3 notifikasi pengeluaran jatuh menggerus saldo + efek guncangan & stempel!
 */
export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cardIn = spring({frame, fps, config: {damping: 12, stiffness: 175}});

  const currentDay = Math.round(
    interpolate(frame, [15, 72], [1, 15], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  const balance = Math.round(
    interpolate(frame, [18, 80], [5000000, 127400], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  const isLow = frame >= 62;
  const shakeX = isLow && frame < 110 ? Math.sin(frame * 1.7) * 8 : 0;

  const hookBadgePop = spring({
    frame: Math.max(0, frame - 84),
    fps,
    config: {damping: 10, stiffness: 230},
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
      {/* Big Kinetic Hook Headline */}
      <div
        style={{
          fontFamily: FONT_FAMILY,
          fontSize: 64,
          fontWeight: 900,
          color: COLORS.primaryDark,
          textAlign: 'center',
          lineHeight: 1.06,
          letterSpacing: '-0.03em',
          marginBottom: 26,
          transform: `scale(${0.86 + cardIn * 0.14})`,
          opacity: cardIn,
        }}
      >
        GAJI SELALU HABIS
        <br />
        <span style={{color: '#D97706'}}>SEBELUM TGL 20?</span>
      </div>

      {/* Bank App & Calendar Card */}
      <div
        style={{
          width: '100%',
          maxWidth: 940,
          background: COLORS.white,
          borderRadius: 34,
          padding: 34,
          boxShadow: '0 24px 52px rgba(15, 76, 92, 0.16)',
          border: `4px solid ${isLow ? COLORS.danger : COLORS.primary}`,
          transform: `translateX(${shakeX}px) translateY(${(1 - cardIn) * 40}px)`,
        }}
      >
        {/* Top Row: Flipping Calendar + Status Pill */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 24,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              background: COLORS.neutralLight,
              borderRadius: 20,
              padding: '12px 22px',
              border: '2px solid #E2E8F0',
            }}
          >
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 16,
                background: isLow ? COLORS.danger : COLORS.primary,
                color: COLORS.white,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONT_FAMILY,
              }}
            >
              <span style={{fontSize: 13, fontWeight: 700, opacity: 0.9}}>TGL</span>
              <span style={{fontSize: 30, fontWeight: 900, lineHeight: 1}}>{currentDay}</span>
            </div>
            <div>
              <div style={{fontFamily: FONT_FAMILY, fontSize: 19, color: COLORS.neutralMuted, fontWeight: 700}}>
                Kalender Bulanan
              </div>
              <div style={{fontFamily: FONT_FAMILY, fontSize: 27, color: COLORS.neutralDark, fontWeight: 900}}>
                {currentDay <= 3 ? 'Baru Gajian!' : 'Pertengahan Bulan'}
              </div>
            </div>
          </div>

          <div
            style={{
              background: isLow ? COLORS.danger : COLORS.emeraldSoft,
              color: isLow ? COLORS.white : '#047857',
              padding: '12px 24px',
              borderRadius: 999,
              fontFamily: FONT_FAMILY,
              fontSize: 22,
              fontWeight: 900,
              boxShadow: isLow ? '0 8px 20px rgba(239,68,68,0.35)' : 'none',
            }}
          >
            {isLow ? '🚨 SALDO KRITIS!' : '✓ GAJI MASUK'}
          </div>
        </div>

        {/* Saldo Rekening Display */}
        <div
          style={{
            background: isLow ? '#FFF5F5' : '#F0FDF4',
            borderRadius: 22,
            padding: '26px 32px',
            border: `2.5px dashed ${isLow ? '#FCA5A5' : '#86EFAC'}`,
          }}
        >
          <div style={{fontFamily: FONT_FAMILY, fontSize: 22, fontWeight: 700, color: COLORS.neutralMuted}}>
            Sisa Saldo Rekening Utama
          </div>
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 70,
              fontWeight: 900,
              color: isLow ? COLORS.danger : COLORS.primary,
              letterSpacing: '-0.03em',
            }}
          >
            Rp {balance.toLocaleString('id-ID')}
          </div>
          <div style={{marginTop: 16, height: 18, borderRadius: 999, background: '#E2E8F0', overflow: 'hidden'}}>
            <div
              style={{
                width: `${Math.max(3, (balance / 5000000) * 100)}%`,
                height: '100%',
                borderRadius: 999,
                background: isLow ? COLORS.danger : COLORS.emerald,
              }}
            />
          </div>
        </div>

        {/* Mini Dropping Expense Alerts */}
        <div style={{marginTop: 20, display: 'flex', gap: 12}}>
          {MINI_ALERTS.map((a) => {
            const pop = spring({
              frame: Math.max(0, frame - a.delay),
              fps,
              config: {damping: 11, stiffness: 210},
            });
            return (
              <div
                key={a.text}
                style={{
                  flex: 1,
                  background: '#FEF2F2',
                  border: '2px solid #FECACA',
                  borderRadius: 16,
                  padding: '12px 14px',
                  transform: `translateY(${(1 - pop) * -28}px) scale(${0.9 + pop * 0.1})`,
                  opacity: pop,
                }}
              >
                <div style={{fontFamily: FONT_FAMILY, fontSize: 18, fontWeight: 800, color: COLORS.neutralDark}}>
                  {a.icon} {a.text}
                </div>
                <div style={{fontFamily: FONT_FAMILY, fontSize: 22, fontWeight: 900, color: COLORS.danger, marginTop: 2}}>
                  {a.amt}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Punchy Slamming Stamp */}
      <div
        style={{
          marginTop: 26,
          background: COLORS.danger,
          color: COLORS.white,
          fontFamily: FONT_FAMILY,
          fontSize: 32,
          fontWeight: 900,
          padding: '15px 38px',
          borderRadius: 18,
          boxShadow: '0 14px 32px rgba(239, 68, 68, 0.4)',
          transform: `rotate(-2deg) scale(${hookBadgePop})`,
          opacity: hookBadgePop,
        }}
      >
        GAJI CUMA NUMPANG LEWAT!
      </div>
    </div>
  );
};

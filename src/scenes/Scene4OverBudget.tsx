import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONT_FAMILY} from '../theme';

/**
 * Scene 4 (Rem Otomatis & Alarm Over Budget — High-Motion Upgrade):
 * Transaksi Flash Sale masuk meluncur dari kanan -> progress bar meledak ke 122% ->
 * kartu bergetar + banner alarm merah OVER BUDGET berdenyut!
 */
export const Scene4OverBudget: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cardIn = spring({frame, fps, config: {damping: 13, stiffness: 170}});

  const txAdded = frame >= 85;
  const txPop = spring({
    frame: Math.max(0, frame - 85),
    fps,
    config: {damping: 10, stiffness: 220},
  });

  const spendPct = interpolate(frame, [95, 155], [62, 122], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const spendRp = Math.round(
    interpolate(frame, [95, 155], [372000, 735000], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  const isOver = frame >= 145;
  const alarmShake = isOver && frame < 185 ? Math.sin(frame * 2.1) * 7 : 0;
  const alarmPulse = isOver ? 1 + Math.sin(frame * 0.42) * 0.07 : 1;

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
          fontSize: 52,
          fontWeight: 900,
          color: COLORS.primaryDark,
          textAlign: 'center',
          lineHeight: 1.12,
          marginBottom: 24,
          opacity: cardIn,
        }}
      >
        Rem Otomatis Anti
        <br />
        <span style={{color: '#D97706'}}>Checkout Impulsif!</span>
      </div>

      {/* Main Budget Control Card */}
      <div
        style={{
          width: '100%',
          maxWidth: 960,
          background: COLORS.white,
          borderRadius: 34,
          padding: 34,
          boxShadow: isOver
            ? '0 24px 56px rgba(239, 68, 68, 0.25)'
            : '0 24px 52px rgba(15, 76, 92, 0.14)',
          border: `4px solid ${isOver ? COLORS.danger : COLORS.primary}`,
          transform: `translateX(${alarmShake}px) translateY(${(1 - cardIn) * 35}px)`,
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
              fontFamily: FONT_FAMILY,
              fontSize: 21,
              fontWeight: 900,
              color: COLORS.primary,
              background: '#E0F2FE',
              padding: '8px 18px',
              borderRadius: 999,
            }}
          >
            03_ALOKASI_GAJI • Kontrol Sub-Kategori
          </span>
          <span style={{fontFamily: FONT_FAMILY, fontSize: 21, fontWeight: 800, color: COLORS.neutralMuted}}>
            Jatah: Rp 600.000
          </span>
        </div>

        {/* Category Row 1: Aman */}
        <div
          style={{
            background: COLORS.neutralLight,
            borderRadius: 20,
            padding: '18px 24px',
            marginBottom: 18,
          }}
        >
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10}}>
            <span style={{fontFamily: FONT_FAMILY, fontSize: 26, fontWeight: 900, color: COLORS.neutralDark}}>
              🥗 Makan & Groceries
            </span>
            <span
              style={{
                background: COLORS.emeraldSoft,
                color: '#047857',
                fontFamily: FONT_FAMILY,
                fontSize: 20,
                fontWeight: 900,
                padding: '6px 16px',
                borderRadius: 999,
              }}
            >
              ✓ AMAN (68%)
            </span>
          </div>
          <div style={{height: 15, borderRadius: 999, background: '#E2E8F0', overflow: 'hidden'}}>
            <div style={{width: '68%', height: '100%', background: COLORS.emerald, borderRadius: 999}} />
          </div>
        </div>

        {/* Category Row 2: Belanja Online & Kopi (Triggers OVER BUDGET) */}
        <div
          style={{
            background: isOver ? '#FFF1F2' : COLORS.neutralLight,
            borderRadius: 22,
            padding: '22px 26px',
            border: `3px solid ${isOver ? COLORS.danger : '#CBD5E1'}`,
            marginBottom: 22,
          }}
        >
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12}}>
            <div>
              <div style={{fontFamily: FONT_FAMILY, fontSize: 28, fontWeight: 900, color: COLORS.neutralDark}}>
                🛍️ Belanja Online & Kopi
              </div>
              <div style={{fontFamily: FONT_FAMILY, fontSize: 22, fontWeight: 800, color: isOver ? COLORS.danger : COLORS.neutralMuted}}>
                Terpakai: Rp {spendRp.toLocaleString('id-ID')} / Rp 600.000
              </div>
            </div>
            <div
              style={{
                background: isOver ? COLORS.danger : COLORS.accentSoft,
                color: isOver ? COLORS.white : '#92400E',
                fontFamily: FONT_FAMILY,
                fontSize: 24,
                fontWeight: 900,
                padding: '11px 24px',
                borderRadius: 999,
                transform: `scale(${alarmPulse})`,
                boxShadow: isOver ? '0 10px 26px rgba(239, 68, 68, 0.5)' : 'none',
              }}
            >
              {isOver ? '🚨 OVER BUDGET!' : 'HAMPIR HABIS'}
            </div>
          </div>

          <div style={{height: 20, borderRadius: 999, background: '#E2E8F0', overflow: 'hidden'}}>
            <div
              style={{
                width: `${Math.min(100, spendPct)}%`,
                height: '100%',
                background: isOver
                  ? `linear-gradient(90deg, ${COLORS.danger}, #B91C1C)`
                  : `linear-gradient(90deg, ${COLORS.accent}, #F59E0B)`,
                borderRadius: 999,
              }}
            />
          </div>
        </div>

        {/* Sliding Incoming Transaction Toast */}
        <div
          style={{
            background: '#0F172A',
            borderRadius: 22,
            padding: '20px 26px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            opacity: txAdded ? txPop : 0.2,
            transform: `translateX(${txAdded ? (1 - txPop) * 90 : 40}px)`,
          }}
        >
          <div>
            <div style={{fontFamily: FONT_FAMILY, fontSize: 18, fontWeight: 800, color: COLORS.accentBright}}>
              ⚡ INPUT BARU DI 04_TRANSAKSI (2 MENIT/HARI)
            </div>
            <div style={{fontFamily: FONT_FAMILY, fontSize: 25, fontWeight: 800, color: COLORS.white, marginTop: 2}}>
              Flash Sale Marketplace (E-Wallet)
            </div>
          </div>
          <div style={{fontFamily: FONT_FAMILY, fontSize: 34, fontWeight: 900, color: '#F87171'}}>
            -Rp 363.000
          </div>
        </div>
      </div>
    </div>
  );
};

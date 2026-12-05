import React from 'react';
import {Img, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONT_FAMILY} from '../../theme';

/**
 * Video 2 — Scene 6 (High-Converting Lynk.id CTA):
 * Floating 3D-tilted product showcase + price slash Rp129rb -> Rp49rb + Gratis Rp0 + pulsing CTA!
 */
export const V2Scene6CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cardPop = spring({frame, fps, config: {damping: 12, stiffness: 170}});
  const pricePop = spring({frame: Math.max(0, frame - 24), fps, config: {damping: 10, stiffness: 200}});
  const freePop = spring({frame: Math.max(0, frame - 95), fps, config: {damping: 13, stiffness: 180}});
  const ctaPop = spring({frame: Math.max(0, frame - 140), fps, config: {damping: 11, stiffness: 210}});

  const floatY = Math.sin(frame * 0.11) * 5;
  const ctaPulse = 1 + Math.sin(frame * 0.25) * 0.04;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: 195,
        paddingLeft: 50,
        paddingRight: 50,
      }}
    >
      {/* Floating Product Card */}
      <div
        style={{
          width: '100%',
          maxWidth: 940,
          background: COLORS.white,
          borderRadius: 34,
          padding: 28,
          boxShadow: '0 26px 56px rgba(15, 76, 92, 0.2)',
          border: `4px solid ${COLORS.accent}`,
          display: 'flex',
          gap: 28,
          alignItems: 'center',
          transform: `translateY(${floatY}px) scale(${0.92 + cardPop * 0.08})`,
          opacity: cardPop,
        }}
      >
        <Img
          src={staticFile('assets/thumbnail_personal_finance_pro.jpg')}
          style={{
            width: 310,
            height: 310,
            borderRadius: 24,
            objectFit: 'cover',
            border: '2px solid #E2E8F0',
            flexShrink: 0,
          }}
        />
        <div style={{flex: 1}}>
          <div
            style={{
              display: 'inline-block',
              background: COLORS.accentSoft,
              color: '#92400E',
              fontFamily: FONT_FAMILY,
              fontSize: 19,
              fontWeight: 900,
              padding: '6px 16px',
              borderRadius: 999,
              marginBottom: 12,
            }}
          >
            ⭐ SOLUSI BEBAS CICILAN & NABUNG
          </div>
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 34,
              fontWeight: 900,
              color: COLORS.primaryDark,
              lineHeight: 1.15,
              marginBottom: 14,
            }}
          >
            Kala Personal Finance & Budgeting Pro
          </div>

          <div style={{transform: `scale(${pricePop})`, transformOrigin: 'left center'}}>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: 26,
                fontWeight: 700,
                color: COLORS.neutralMuted,
                textDecoration: 'line-through',
              }}
            >
              Harga Normal Rp 129.000
            </div>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: 60,
                fontWeight: 900,
                color: COLORS.primary,
                lineHeight: 1.05,
              }}
            >
              Rp 49.000
            </div>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: 21,
                fontWeight: 800,
                color: COLORS.emerald,
                marginTop: 6,
              }}
            >
              ✓ Sekali Bayar • Tanpa Langganan Bulanan
            </div>
          </div>
        </div>
      </div>

      {/* Free Lead Magnet Pill */}
      <div
        style={{
          marginTop: 24,
          width: '100%',
          maxWidth: 940,
          background: '#ECFDF5',
          border: `2.5px solid ${COLORS.emerald}`,
          borderRadius: 24,
          padding: '20px 30px',
          boxShadow: '0 10px 24px rgba(16, 185, 129, 0.15)',
          transform: `translateY(${(1 - freePop) * 28}px)`,
          opacity: freePop,
        }}
      >
        <div style={{fontFamily: FONT_FAMILY, fontSize: 26, fontWeight: 900, color: COLORS.primaryDark}}>
          🎁 Ada versi <span style={{color: '#047857'}}>GRATIS (Rp0)</span> juga di paling atas etalase!
        </div>
      </div>

      {/* Pulsing CTA Button */}
      <div
        style={{
          marginTop: 26,
          background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.primaryDark})`,
          color: COLORS.white,
          borderRadius: 999,
          padding: '24px 54px',
          boxShadow: '0 20px 44px rgba(15, 76, 92, 0.35)',
          textAlign: 'center',
          transform: `scale(${ctaPop * ctaPulse})`,
          opacity: ctaPop,
        }}
      >
        <div style={{fontFamily: FONT_FAMILY, fontSize: 22, fontWeight: 800, color: COLORS.accentBright}}>
          KLIK LINK DI BIO @KALADIGITAL.ID
        </div>
        <div style={{fontFamily: FONT_FAMILY, fontSize: 40, fontWeight: 900, marginTop: 4}}>
          lynk.id/kaladigital.id 👇
        </div>
      </div>
    </div>
  );
};

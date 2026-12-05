import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {KalaNarrator} from '../components/KalaNarrator';
import {COLORS, FONT_FAMILY} from '../theme';

/**
 * Sampul / Cover TikTok & Instagram Reels (1080x1920) — VERSI CERAH & MODERN
 * 1:1 Center Safe Zone (y: 410..1500) agar tidak terpotong di Grid Profil Instagram!
 */
export const CoverVideo1: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(165deg, #FFFFFF 0%, #ECFEFF 45%, #FEF9C3 100%)',
        overflow: 'hidden',
        fontFamily: FONT_FAMILY,
      }}
    >
      {/* Soft warm bokeh accents */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 18% 22%, rgba(20, 184, 166, 0.2) 0%, transparent 44%), radial-gradient(circle at 86% 74%, rgba(234, 179, 8, 0.26) 0%, transparent 48%)',
        }}
      />

      {/* Crisp light grid */}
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

      {/* Top Brand Strip */}
      <div
        style={{
          position: 'absolute',
          top: 150,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            background: 'rgba(255, 255, 255, 0.96)',
            border: `2.5px solid ${COLORS.primary}`,
            borderRadius: 999,
            padding: '12px 30px 12px 14px',
            boxShadow: '0 14px 30px rgba(15, 76, 92, 0.14)',
          }}
        >
          <Img
            src={staticFile('assets/logo_kaladigital.jpg')}
            style={{
              width: 52,
              height: 52,
              borderRadius: '50%',
              objectFit: 'cover',
              border: `2px solid ${COLORS.accent}`,
            }}
          />
          <span style={{color: COLORS.primaryDark, fontSize: 28, fontWeight: 900}}>
            KalaDigital <span style={{color: '#B45309'}}>• @kaladigital.id</span>
          </span>
        </div>
      </div>

      {/* ================= 1:1 INSTAGRAM PROFILE GRID SAFE ZONE ================= */}
      <div
        style={{
          position: 'absolute',
          top: 410,
          left: 52,
          right: 52,
          height: 1090,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Top Alert Pill */}
        <div
          style={{
            background: COLORS.danger,
            color: COLORS.white,
            fontSize: 32,
            fontWeight: 900,
            padding: '14px 36px',
            borderRadius: 999,
            letterSpacing: '0.04em',
            boxShadow: '0 14px 30px rgba(239, 68, 68, 0.3)',
          }}
        >
          🚨 STOP HABIS SEBELUM TGL 20!
        </div>

        {/* Giant High-Contrast Headline */}
        <div
          style={{
            textAlign: 'center',
            lineHeight: 1.04,
            letterSpacing: '-0.03em',
          }}
        >
          <div style={{fontSize: 108, fontWeight: 900, color: COLORS.primaryDark}}>GAJI CUMA</div>
          <div
            style={{
              fontSize: 108,
              fontWeight: 900,
              color: '#D97706',
              textShadow: '0 6px 20px rgba(217, 119, 6, 0.18)',
            }}
          >
            NUMPANG LEWAT?
          </div>
          <div
            style={{
              marginTop: 18,
              fontSize: 35,
              fontWeight: 800,
              color: '#334155',
            }}
          >
            Cara Bagi Gaji Otomatis 50/20/20/10 Tanpa Ribet Rumus!
          </div>
        </div>

        {/* Center Visual: Product Card + Handsome Smart-Casual Narrator */}
        <div
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            position: 'relative',
            marginTop: 10,
          }}
        >
          {/* Product Thumbnail Mockup */}
          <div
            style={{
              width: 585,
              background: COLORS.white,
              borderRadius: 32,
              padding: 18,
              border: `4px solid ${COLORS.primary}`,
              boxShadow: '0 24px 48px rgba(15, 76, 92, 0.18)',
              transform: 'rotate(-2deg)',
            }}
          >
            <Img
              src={staticFile('assets/thumbnail_personal_finance_pro.jpg')}
              style={{
                width: '100%',
                height: 410,
                objectFit: 'cover',
                borderRadius: 20,
              }}
            />
            <div
              style={{
                marginTop: 14,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0 8px',
              }}
            >
              <span style={{fontSize: 24, fontWeight: 900, color: COLORS.primaryDark}}>
                7 Tab + 7 Grafik Otomatis
              </span>
              <span
                style={{
                  background: COLORS.emeraldSoft,
                  color: '#047857',
                  fontSize: 22,
                  fontWeight: 900,
                  padding: '6px 16px',
                  borderRadius: 999,
                }}
              >
                Excel & Sheets
              </span>
            </div>
          </div>

          {/* Charismatic Smart-Casual Male Narrator */}
          <div style={{marginRight: -16, marginBottom: -10}}>
            <KalaNarrator expression="pointing" talking={false} scale={1.16} />
          </div>
        </div>

        {/* Bottom Safe-Zone Offer Strip */}
        <div
          style={{
            width: '100%',
            background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.primaryDark})`,
            color: COLORS.white,
            borderRadius: 26,
            padding: '22px 34px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: '0 18px 36px rgba(15, 76, 92, 0.28)',
          }}
        >
          <div style={{fontSize: 34, fontWeight: 900}}>
            PROMO <span style={{color: COLORS.accentBright}}>Rp49RB</span>{' '}
            <span style={{fontSize: 25, fontWeight: 700, opacity: 0.92}}>(Ada Versi GRATIS!)</span>
          </div>
          <div
            style={{
              background: COLORS.accentBright,
              color: COLORS.primaryDeep,
              fontSize: 26,
              fontWeight: 900,
              padding: '10px 24px',
              borderRadius: 999,
            }}
          >
            LINK DI BIO 👇
          </div>
        </div>
      </div>

      {/* Bottom 9:16 Footer */}
      <div
        style={{
          position: 'absolute',
          bottom: 165,
          left: 0,
          right: 0,
          textAlign: 'center',
          color: COLORS.primary,
          fontSize: 28,
          fontWeight: 800,
        }}
      >
        lynk.id/kaladigital.id • Sekali Beli, Pakai Selamanya
      </div>
    </AbsoluteFill>
  );
};

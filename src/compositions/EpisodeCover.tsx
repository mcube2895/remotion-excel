import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../components/Background';
import {Narrator} from '../components/Narrator';
import {getEpisode} from '../data/timeline';
import {BRAND, C, FONT, MONO} from '../theme';

export type CoverProps = {
  episodeId: string;
};

/**
 * Sampul TikTok & IG Reels (1080x1920)
 * Semua elemen penting berada di 1:1 Center Safe Zone (y: 410..1500)
 * agar tidak terpotong di Grid Profil Instagram!
 */
export const EpisodeCover: React.FC<CoverProps> = ({episodeId}) => {
  const ep = getEpisode(episodeId);

  return (
    <AbsoluteFill style={{overflow: 'hidden', fontFamily: FONT}}>
      <Background still />

      {/* Top Series Pill */}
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
            background: C.green,
            color: C.white,
            padding: '14px 34px',
            borderRadius: 999,
            fontSize: 30,
            fontWeight: 900,
            boxShadow: '0 14px 32px rgba(16,124,65,0.32)',
          }}
        >
          {ep.number > 0
            ? `${BRAND.series} #${String(ep.number).padStart(2, '0')}`
            : '💬 BALAS KOMEN'}{' '}
          • {BRAND.handle}
        </div>
      </div>

      {/* ================= 1:1 INSTAGRAM PROFILE GRID SAFE ZONE ================= */}
      <div
        style={{
          position: 'absolute',
          top: 410,
          left: 56,
          right: 56,
          height: 1090,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Emoji + Title */}
        <div style={{textAlign: 'center'}}>
          <div style={{fontSize: 96, marginBottom: 8}}>{ep.emoji}</div>
          <div
            style={{
              fontSize: 82,
              fontWeight: 900,
              color: C.ink,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
            }}
          >
            {ep.coverTitle}
          </div>
          <div
            style={{
              display: 'inline-block',
              marginTop: 18,
              background: `linear-gradient(135deg, ${C.green}, ${C.greenBright})`,
              color: C.white,
              fontSize: 72,
              fontWeight: 900,
              padding: '16px 44px',
              borderRadius: 28,
              boxShadow: '0 18px 40px rgba(16,124,65,0.3)',
              transform: 'rotate(-1.5deg)',
            }}
          >
            {ep.coverHighlight}
          </div>
          <div
            style={{
              marginTop: 22,
              fontSize: 36,
              fontWeight: 800,
              color: C.inkSoft,
            }}
          >
            {ep.coverSub}
          </div>
        </div>

        {/* Formula Preview Card + Colorful-Beanie Narrator */}
        <div
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
          }}
        >
          <div style={{marginLeft: -18, marginBottom: -12}}>
            <Narrator expression="pointing" talking={false} scale={1.18} />
          </div>

          <div
            style={{
              flex: 1,
              marginLeft: 14,
              background: C.white,
              borderRadius: 28,
              padding: '28px 26px',
              border: `4px solid ${C.green}`,
              boxShadow: '0 22px 48px rgba(15,23,42,0.16)',
            }}
          >
            <div style={{fontSize: 21, fontWeight: 800, color: C.green, marginBottom: 10}}>
              CONTOH RUMUS / TRIK:
            </div>
            <div
              style={{
                background: '#F8FAFC',
                borderRadius: 16,
                padding: '18px 16px',
                fontFamily: MONO,
                fontSize: 28,
                fontWeight: 900,
                color: C.ink,
                wordBreak: 'break-word',
              }}
            >
              {ep.coverFormula}
            </div>
            <div
              style={{
                marginTop: 16,
                display: 'inline-block',
                background: C.yellowSoft,
                color: '#854D0E',
                fontSize: 22,
                fontWeight: 900,
                padding: '8px 18px',
                borderRadius: 999,
              }}
            >
              🔖 SAVE & FOLLOW!
            </div>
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
          fontSize: 28,
          fontWeight: 800,
          color: C.green,
        }}
      >
        Belajar Excel Santai 1 Menit • {BRAND.handle}
      </div>
    </AbsoluteFill>
  );
};

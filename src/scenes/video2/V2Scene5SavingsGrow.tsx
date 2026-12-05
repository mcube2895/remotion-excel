import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONT_FAMILY} from '../../theme';

const MONTHS = [
  {m: 'Bln 2', val: 18},
  {m: 'Bln 4', val: 36},
  {m: 'Bln 6', val: 54},
  {m: 'Bln 8', val: 72},
  {m: 'Bln 10', val: 90},
  {m: 'Bln 12', val: 108},
];

/**
 * Video 2 — Scene 5 (Tetap Bisa Nabung Rp 900rb/Bln = Rp 10,8 Juta/Tahun):
 * Grafik batang tabungan menanjak tinggi + counter uang berjalan naik!
 */
export const V2Scene5SavingsGrow: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cardIn = spring({frame, fps, config: {damping: 14, stiffness: 165}});

  const totalSaved = Math.round(
    interpolate(frame, [20, 145], [900000, 10800000], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  const badgePop = spring({
    frame: Math.max(0, frame - 135),
    fps,
    config: {damping: 12, stiffness: 200},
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
        Cicilan Jalan Terus...
        <br />
        <span style={{color: COLORS.emerald}}>Tabungan Ikut Naik!</span>
      </div>

      {/* Animated Savings Growth Card */}
      <div
        style={{
          width: '100%',
          maxWidth: 960,
          background: COLORS.white,
          borderRadius: 34,
          padding: 36,
          boxShadow: '0 24px 54px rgba(15, 76, 92, 0.16)',
          border: `3.5px solid ${COLORS.emerald}`,
          transform: `translateY(${(1 - cardIn) * 35}px)`,
        }}
      >
        {/* Top Dual KPI */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: '#ECFDF5',
            borderRadius: 24,
            padding: '24px 30px',
            marginBottom: 28,
          }}
        >
          <div>
            <div style={{fontFamily: FONT_FAMILY, fontSize: 20, fontWeight: 800, color: '#047857'}}>
              PROYEKSI TABUNGAN 12 BULAN
            </div>
            <div style={{fontFamily: FONT_FAMILY, fontSize: 58, fontWeight: 900, color: COLORS.primaryDark}}>
              Rp {totalSaved.toLocaleString('id-ID')}
            </div>
          </div>
          <div
            style={{
              background: COLORS.emerald,
              color: COLORS.white,
              fontFamily: FONT_FAMILY,
              fontSize: 24,
              fontWeight: 900,
              padding: '12px 22px',
              borderRadius: 18,
              textAlign: 'center',
            }}
          >
            +Rp 900rb
            <div style={{fontSize: 16, fontWeight: 700, opacity: 0.92}}>tiap bulan</div>
          </div>
        </div>

        {/* Rising Animated Bar Chart */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-around',
            height: 245,
            padding: '20px 12px 8px',
            background: '#F8FAFC',
            borderRadius: 22,
          }}
        >
          {MONTHS.map((item, idx) => {
            const barAnim = spring({
              frame: Math.max(0, frame - (20 + idx * 18)),
              fps,
              config: {damping: 12, stiffness: 150},
            });
            const barH = Math.max(16, (item.val / 108) * 185 * barAnim);
            return (
              <div
                key={item.m}
                style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}
              >
                <span
                  style={{
                    fontFamily: FONT_FAMILY,
                    fontSize: 18,
                    fontWeight: 900,
                    color: idx === 5 ? '#047857' : COLORS.primary,
                    opacity: barAnim,
                  }}
                >
                  {(item.val / 10).toFixed(1)}jt
                </span>
                <div
                  style={{
                    width: 68,
                    height: barH,
                    borderRadius: '16px 16px 6px 6px',
                    background:
                      idx === 5
                        ? `linear-gradient(180deg, ${COLORS.accentBright}, ${COLORS.accent})`
                        : `linear-gradient(180deg, ${COLORS.emerald}, ${COLORS.primary})`,
                    boxShadow: '0 8px 18px rgba(15, 76, 92, 0.16)',
                  }}
                />
                <span style={{fontFamily: FONT_FAMILY, fontSize: 19, fontWeight: 800, color: COLORS.neutralMuted}}>
                  {item.m}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Compatibility Badges */}
      <div
        style={{
          marginTop: 26,
          display: 'flex',
          gap: 18,
          transform: `scale(${badgePop})`,
          opacity: badgePop,
        }}
      >
        <div
          style={{
            background: '#ECFDF5',
            border: `2.5px solid ${COLORS.emerald}`,
            color: '#065F46',
            fontFamily: FONT_FAMILY,
            fontSize: 23,
            fontWeight: 900,
            padding: '13px 24px',
            borderRadius: 999,
          }}
        >
          📊 7 Tab + 7 Grafik Otomatis
        </div>
        <div
          style={{
            background: '#FEFCE8',
            border: `2.5px solid ${COLORS.accent}`,
            color: '#854D0E',
            fontFamily: FONT_FAMILY,
            fontSize: 23,
            fontWeight: 900,
            padding: '13px 24px',
            borderRadius: 999,
          }}
        >
          💻 Excel & 📱 Sheets HP
        </div>
      </div>
    </div>
  );
};

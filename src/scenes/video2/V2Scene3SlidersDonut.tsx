import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONT_FAMILY} from '../../theme';

/**
 * Video 2 — Scene 3 (Live Demo 01_SETUP_PANDUAN):
 * Animasi slider interaktif menggeser porsi (50% Needs, 20% Debt, 15% Savings, 15% Wants)
 * pada gaji Rp 6.000.000 + SVG Donut Chart yang menggambar arc secara real-time!
 */
export const V2Scene3SlidersDonut: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cardIn = spring({frame, fps, config: {damping: 14, stiffness: 160}});

  // Smoothly animate sliders gliding from old 50/0/20/30 to new 50/20/15/15
  const t = interpolate(frame, [45, 125], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const needsPct = 50;
  const debtPct = Math.round(interpolate(t, [0, 1], [0, 20]));
  const savingsPct = Math.round(interpolate(t, [0, 1], [20, 15]));
  const wantsPct = Math.round(interpolate(t, [0, 1], [30, 15]));

  const salary = 6000000;
  const items = [
    {label: 'Needs (Kebutuhan)', pct: needsPct, color: COLORS.primary},
    {label: 'Debt (Cicilan)', pct: debtPct, color: '#6366F1'},
    {label: 'Savings (Tabungan)', pct: savingsPct, color: COLORS.emerald},
    {label: 'Wants (Jajan)', pct: wantsPct, color: COLORS.accent},
  ];

  // Animated SVG Donut Chart math
  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  let cumulativePct = 0;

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
          display: 'flex',
          gap: 12,
          marginBottom: 20,
          opacity: cardIn,
        }}
      >
        <div
          style={{
            background: COLORS.accent,
            color: COLORS.primaryDeep,
            fontFamily: FONT_FAMILY,
            fontSize: 22,
            fontWeight: 900,
            padding: '10px 24px',
            borderRadius: 999,
          }}
        >
          01_SETUP_PANDUAN
        </div>
        <div
          style={{
            background: COLORS.primary,
            color: COLORS.white,
            fontFamily: FONT_FAMILY,
            fontSize: 22,
            fontWeight: 800,
            padding: '10px 24px',
            borderRadius: 999,
          }}
        >
          SIMULASI GAJI RP 6 JUTA
        </div>
      </div>

      {/* Main Interactive Card */}
      <div
        style={{
          width: '100%',
          maxWidth: 960,
          background: COLORS.white,
          borderRadius: 34,
          padding: 34,
          boxShadow: '0 24px 54px rgba(15, 76, 92, 0.16)',
          border: '3px solid rgba(15, 76, 92, 0.12)',
          transform: `translateY(${(1 - cardIn) * 35}px)`,
          opacity: cardIn,
        }}
      >
        {/* Yellow Input Cell */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: COLORS.yellowInput,
            border: `3px solid ${COLORS.yellowBorder}`,
            borderRadius: 20,
            padding: '18px 26px',
            marginBottom: 26,
          }}
        >
          <span style={{fontFamily: FONT_FAMILY, fontSize: 24, fontWeight: 900, color: '#854D0E'}}>
            ✏️ Kotak Kuning — Gaji Bersih
          </span>
          <span
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 40,
              fontWeight: 900,
              color: COLORS.primaryDark,
              background: COLORS.white,
              padding: '8px 22px',
              borderRadius: 14,
            }}
          >
            Rp 6.000.000
          </span>
        </div>

        {/* Side-by-Side: Animated Sliders + Live SVG Donut Chart */}
        <div style={{display: 'flex', gap: 28, alignItems: 'center'}}>
          {/* Left: 4 Animated Sliders */}
          <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 18}}>
            {items.map((item) => {
              const rp = Math.round((salary * item.pct) / 100);
              return (
                <div key={item.label}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: 8,
                      fontFamily: FONT_FAMILY,
                    }}
                  >
                    <span style={{fontSize: 21, fontWeight: 800, color: COLORS.neutralDark}}>
                      {item.label}
                    </span>
                    <span style={{fontSize: 22, fontWeight: 900, color: item.color}}>
                      {item.pct}% • Rp {(rp / 1000).toLocaleString('id-ID')}rb
                    </span>
                  </div>
                  {/* Slider Track + Gliding Thumb */}
                  <div
                    style={{
                      position: 'relative',
                      height: 16,
                      borderRadius: 999,
                      background: '#E2E8F0',
                    }}
                  >
                    <div
                      style={{
                        width: `${Math.min(100, item.pct * 1.6)}%`,
                        height: '100%',
                        borderRadius: 999,
                        background: item.color,
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        top: -6,
                        left: `calc(${Math.min(96, item.pct * 1.6)}% - 12px)`,
                        width: 28,
                        height: 28,
                        borderRadius: '50%',
                        background: COLORS.white,
                        border: `5px solid ${item.color}`,
                        boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Live Drawing SVG Donut Chart */}
          <div
            style={{
              width: 240,
              height: 240,
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <svg width="240" height="240" viewBox="0 0 220 220" style={{transform: 'rotate(-90deg)'}}>
              <circle cx="110" cy="110" r={radius} stroke="#E2E8F0" strokeWidth="28" fill="none" />
              {items.map((item) => {
                const dashLen = (item.pct / 100) * circumference;
                const dashOffset = -(cumulativePct / 100) * circumference;
                cumulativePct += item.pct;
                return (
                  <circle
                    key={item.label}
                    cx="110"
                    cy="110"
                    r={radius}
                    stroke={item.color}
                    strokeWidth="28"
                    strokeDasharray={`${Math.max(0, dashLen - 3)} ${circumference}`}
                    strokeDashoffset={dashOffset}
                    fill="none"
                  />
                );
              })}
            </svg>
            <div style={{position: 'absolute', textAlign: 'center', fontFamily: FONT_FAMILY}}>
              <div style={{fontSize: 17, fontWeight: 800, color: COLORS.neutralMuted}}>TOTAL</div>
              <div style={{fontSize: 34, fontWeight: 900, color: COLORS.primaryDark}}>100%</div>
              <div style={{fontSize: 16, fontWeight: 800, color: COLORS.emerald}}>OTOMATIS</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONT_FAMILY} from '../theme';

/**
 * Scene 3 (Setup & Dashboard — High-Motion Upgrade):
 * Ketik gaji di Kotak Kuning (Rp 5jt -> Rp 8jt) + Live SVG Donut Chart +
 * 4 pos otomatis + Executive Dashboard bar chart menanjak!
 */
export const Scene3SetupDashboard: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const panelIn = spring({frame, fps, config: {damping: 14, stiffness: 165}});

  const salary = Math.round(
    interpolate(frame, [95, 160], [5000000, 8000000], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  const isTyping = frame >= 85 && frame <= 170;
  const cursorBlink = Math.floor(frame / 8) % 2 === 0;

  const donutDraw = interpolate(frame, [20, 120], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const buckets = [
    {label: 'Needs', pct: 50, color: COLORS.primary},
    {label: 'Wants', pct: 20, color: COLORS.accent},
    {label: 'Savings', pct: 20, color: COLORS.emerald},
    {label: 'Debt', pct: 10, color: '#6366F1'},
  ];

  const months = [
    {m: 'Jan', h: 48},
    {m: 'Feb', h: 62},
    {m: 'Mar', h: 58},
    {m: 'Apr', h: 74},
    {m: 'Mei', h: 84},
    {m: 'Jun', h: 94},
  ];

  const radius = 64;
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
        paddingTop: 200,
        paddingLeft: 48,
        paddingRight: 48,
      }}
    >
      {/* Tab Pill Header */}
      <div style={{display: 'flex', gap: 12, marginBottom: 18, opacity: panelIn}}>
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
          02_DASHBOARD_UTAMA
        </div>
      </div>

      {/* Main Interactive Spreadsheet Card */}
      <div
        style={{
          width: '100%',
          maxWidth: 960,
          background: COLORS.white,
          borderRadius: 34,
          padding: 32,
          boxShadow: '0 24px 54px rgba(15, 76, 92, 0.16)',
          border: '3px solid rgba(15, 76, 92, 0.12)',
          transform: `translateY(${(1 - panelIn) * 35}px)`,
          opacity: panelIn,
        }}
      >
        {/* Yellow Input Cell Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: COLORS.yellowInput,
            border: `3.5px solid ${isTyping ? COLORS.accent : COLORS.yellowBorder}`,
            borderRadius: 22,
            padding: '20px 26px',
            marginBottom: 22,
            boxShadow: isTyping ? '0 0 0 7px rgba(234, 179, 8, 0.28)' : 'none',
          }}
        >
          <div>
            <div style={{fontFamily: FONT_FAMILY, fontSize: 20, fontWeight: 900, color: '#854D0E'}}>
              ✏️ KOTAK KUNING — INPUT GAJI
            </div>
            <div style={{fontFamily: FONT_FAMILY, fontSize: 19, fontWeight: 700, color: '#A16207'}}>
              Ketik sekali, semua grafik jalan otomatis!
            </div>
          </div>
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 42,
              fontWeight: 900,
              color: COLORS.primaryDark,
              background: COLORS.white,
              padding: '10px 22px',
              borderRadius: 16,
              border: '2px solid #FDE047',
            }}
          >
            Rp {salary.toLocaleString('id-ID')}
            {isTyping && cursorBlink ? '|' : ''}
          </div>
        </div>

        {/* Middle Row: 4 Buckets + Live SVG Donut Chart */}
        <div style={{display: 'flex', gap: 22, alignItems: 'center', marginBottom: 22}}>
          <div style={{flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14}}>
            {buckets.map((b) => {
              const val = Math.round((salary * b.pct) / 100);
              return (
                <div
                  key={b.label}
                  style={{
                    background: COLORS.neutralLight,
                    borderRadius: 18,
                    padding: '16px 18px',
                    borderLeft: `7px solid ${b.color}`,
                  }}
                >
                  <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 4}}>
                    <span style={{fontFamily: FONT_FAMILY, fontSize: 19, fontWeight: 800, color: COLORS.neutralMuted}}>
                      {b.label}
                    </span>
                    <span style={{fontFamily: FONT_FAMILY, fontSize: 19, fontWeight: 900, color: b.color}}>
                      {b.pct}%
                    </span>
                  </div>
                  <div style={{fontFamily: FONT_FAMILY, fontSize: 28, fontWeight: 900, color: COLORS.neutralDark}}>
                    Rp {val.toLocaleString('id-ID')}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Live SVG Donut Chart */}
          <div
            style={{
              width: 190,
              height: 190,
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <svg width="190" height="190" viewBox="0 0 180 180" style={{transform: 'rotate(-90deg)'}}>
              <circle cx="90" cy="90" r={radius} stroke="#E2E8F0" strokeWidth="24" fill="none" />
              {buckets.map((b) => {
                const dashLen = (b.pct / 100) * circumference * donutDraw;
                const dashOffset = -(cumulativePct / 100) * circumference * donutDraw;
                cumulativePct += b.pct;
                return (
                  <circle
                    key={b.label}
                    cx="90"
                    cy="90"
                    r={radius}
                    stroke={b.color}
                    strokeWidth="24"
                    strokeDasharray={`${Math.max(0, dashLen - 2)} ${circumference}`}
                    strokeDashoffset={dashOffset}
                    fill="none"
                  />
                );
              })}
            </svg>
            <div style={{position: 'absolute', textAlign: 'center', fontFamily: FONT_FAMILY}}>
              <div style={{fontSize: 26, fontWeight: 900, color: COLORS.primaryDark}}>100%</div>
              <div style={{fontSize: 14, fontWeight: 800, color: COLORS.emerald}}>AUTO</div>
            </div>
          </div>
        </div>

        {/* Bottom Executive Dashboard Rising Bars */}
        <div
          style={{
            background: '#08333E',
            borderRadius: 22,
            padding: '20px 26px',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
          }}
        >
          <div style={{width: 280}}>
            <div style={{fontFamily: FONT_FAMILY, fontSize: 17, fontWeight: 800, color: COLORS.accentBright}}>
              EXECUTIVE DASHBOARD
            </div>
            <div style={{fontFamily: FONT_FAMILY, fontSize: 26, fontWeight: 900, color: COLORS.white, marginTop: 4}}>
              Tren 12 Bulan:
            </div>
            <div
              style={{
                display: 'inline-block',
                marginTop: 10,
                background: COLORS.emerald,
                color: COLORS.white,
                fontFamily: FONT_FAMILY,
                fontSize: 20,
                fontWeight: 900,
                padding: '6px 16px',
                borderRadius: 999,
              }}
            >
              ● SEHAT & TERKONTROL
            </div>
          </div>

          <div style={{display: 'flex', alignItems: 'flex-end', gap: 16, height: 130}}>
            {months.map((item, idx) => {
              const bAnim = spring({
                frame: Math.max(0, frame - (130 + idx * 10)),
                fps,
                config: {damping: 12, stiffness: 150},
              });
              const barH = Math.max(12, item.h * 1.15 * bAnim);
              return (
                <div key={item.m} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
                  <div
                    style={{
                      width: 34,
                      height: barH,
                      borderRadius: '10px 10px 4px 4px',
                      background:
                        idx >= 4
                          ? `linear-gradient(180deg, ${COLORS.accentBright}, ${COLORS.accent})`
                          : `linear-gradient(180deg, #2DD4BF, ${COLORS.primaryLight})`,
                    }}
                  />
                  <span style={{fontFamily: FONT_FAMILY, fontSize: 16, fontWeight: 700, color: '#CBD5E1'}}>
                    {item.m}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

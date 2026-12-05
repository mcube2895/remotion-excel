import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {COLORS} from '../theme';
import {NarratorExpression} from '../data/video1Script';

interface KalaNarratorProps {
  expression?: NarratorExpression;
  talking?: boolean;
  scale?: number;
  flipX?: boolean;
}

/**
 * Karakter kartun laki-laki ("Raka" - Host KalaDigital) — Versi Cool & Berwibawa Pakai Topi:
 * - Topi baseball structured Deep Teal KalaDigital dengan visor melengkung + logo "K" emas
 * - Wajah maskulin tegas, alis tajam, mata ekspresif, senyum percaya diri (tanpa kacamata cupu)
 * - Outfit santai modern: jaket/hoodie casual Deep Teal terbuka + kaos crewneck putih
 * - Didesain menghadap sedikit ke kanan agar pas saat ditaruh di sisi KIRI (aman dari tombol TikTok/Reels!)
 */
export const KalaNarrator: React.FC<KalaNarratorProps> = ({
  expression = 'explaining',
  talking = true,
  scale = 1,
  flipX = false,
}) => {
  const frame = useCurrentFrame();

  const bobY = Math.sin(frame * 0.09) * 3.5;
  const headTilt =
    expression === 'shocked'
      ? Math.sin(frame * 0.32) * 2.8
      : expression === 'warning'
        ? Math.sin(frame * 0.22) * 2
        : Math.sin(frame * 0.08) * 1.5;

  // Natural eye blink
  const blinkCycle = frame % 96;
  const isBlinking = blinkCycle >= 91 && blinkCycle <= 94;
  const eyeScaleY = isBlinking ? 0.1 : 1;

  // Lip-sync mouth
  const talkPhase = Math.floor(frame / 4) % 4;
  const mouthOpen = talking
    ? talkPhase === 0
      ? 3
      : talkPhase === 1
        ? 9
        : talkPhase === 2
          ? 6
          : 11
    : 0;

  const gestureBob = interpolate(Math.sin(frame * 0.22), [-1, 1], [-5, 5]);

  // Confident eyebrow posture
  const leftBrowY =
    expression === 'shocked' ? -7 : expression === 'warning' ? 3 : expression === 'excited' ? -4 : -1;
  const rightBrowY =
    expression === 'shocked' ? -7 : expression === 'warning' ? 3 : expression === 'excited' ? -4 : -1;
  const leftBrowRotate = expression === 'warning' ? 10 : expression === 'shocked' ? -7 : 3;
  const rightBrowRotate = expression === 'warning' ? -10 : expression === 'shocked' ? 7 : -3;

  return (
    <div
      style={{
        width: 340,
        height: 365,
        transform: `translateY(${bobY}px) scale(${scale}) scaleX(${flipX ? -1 : 1})`,
        transformOrigin: 'bottom center',
        filter: 'drop-shadow(0 16px 26px rgba(15, 76, 92, 0.22))',
      }}
    >
      <svg viewBox="0 0 340 365" width="340" height="365" fill="none">
        <defs>
          <linearGradient id="capCrown" x1="170" y1="32" x2="170" y2="118" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#16697F" />
            <stop offset="100%" stopColor="#093642" />
          </linearGradient>
          <linearGradient id="capBrim" x1="110" y1="95" x2="255" y2="112" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#072A33" />
            <stop offset="100%" stopColor="#135C6F" />
          </linearGradient>
          <linearGradient id="jacketGrad" x1="170" y1="220" x2="170" y2="365" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="skinCool" x1="170" y1="88" x2="170" y2="225" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F4C5A0" />
            <stop offset="100%" stopColor="#E3A579" />
          </linearGradient>
        </defs>

        {/* Clean subtle circular stage badge */}
        <circle cx="170" cy="212" r="130" fill="#0F4C5C" fillOpacity="0.08" />
        <circle cx="170" cy="212" r="114" stroke={COLORS.accent} strokeOpacity="0.4" strokeWidth="2.5" />

        {/* RELAXED STREET-SMART OUTFIT: Charcoal Bomber/Hoodie Jacket + Crisp White Tee */}
        <g>
          {/* Broad shoulders jacket */}
          <path
            d="M52 360 C56 272, 94 230, 170 230 C246 230, 284 272, 288 360 Z"
            fill="url(#jacketGrad)"
            stroke="#020617"
            strokeWidth="3.5"
          />
          {/* Teal shoulder stripe accents */}
          <path d="M74 268 C88 248, 112 238, 132 234 L126 260 C108 264, 92 272, 82 288 Z" fill={COLORS.primary} />
          <path d="M266 268 C252 248, 228 238, 208 234 L214 260 C232 264, 248 272, 258 288 Z" fill={COLORS.primary} />

          {/* Crisp White Crewneck Tee */}
          <path d="M132 232 L208 232 L204 360 L136 360 Z" fill="#FFFFFF" />
          <path d="M140 236 Q170 264 200 236" stroke="#CBD5E1" strokeWidth="5.5" strokeLinecap="round" fill="none" />

          {/* Jacket Collar & Zipper Trim */}
          <path d="M132 232 L139 360 L122 360 L114 246 Z" fill="#0F4C5C" stroke="#020617" strokeWidth="2.2" />
          <path d="M208 232 L201 360 L218 360 L226 246 Z" fill="#0F4C5C" stroke="#020617" strokeWidth="2.2" />

          {/* Gold hoodie drawstring / zipper accent */}
          <line x1="146" y1="258" x2="146" y2="306" stroke={COLORS.accent} strokeWidth="3" strokeLinecap="round" />
          <line x1="194" y1="258" x2="194" y2="306" stroke={COLORS.accent} strokeWidth="3" strokeLinecap="round" />
          <circle cx="146" cy="308" r="4" fill={COLORS.accentBright} />
          <circle cx="194" cy="308" r="4" fill={COLORS.accentBright} />
        </g>

        {/* NECK */}
        <path d="M148 196 L192 196 L196 242 Q170 256 144 242 Z" fill="#DBA075" />
        <path d="M148 205 Q170 222 192 205 L192 217 Q170 232 148 217 Z" fill="#C18156" opacity="0.55" />

        {/* HEAD + BASEBALL CAP GROUP */}
        <g transform={`rotate(${headTilt} 170 148)`}>
          {/* Ears */}
          <path d="M114 140 C103 140, 102 162, 113 168" fill="#E6AA80" stroke="#B77950" strokeWidth="2.5" />
          <path d="M226 140 C237 140, 238 162, 227 168" fill="#E6AA80" stroke="#B77950" strokeWidth="2.5" />

          {/* Clean Short Tapered Side-Hair peeking neatly below cap */}
          <path d="M113 114 L118 144 L126 138 L124 114 Z" fill="#1E293B" />
          <path d="M227 114 L222 144 L214 138 L216 114 Z" fill="#1E293B" />

          {/* Sharp, Handsome Chiseled Jawline */}
          <path
            d="M117 112 L223 112 L222 158 C220 176, 208 194, 189 205 L170 214 L151 205 C132 194, 120 176, 118 158 Z"
            fill="url(#skinCool)"
            stroke="#B77950"
            strokeWidth="2.8"
          />

          {/* Subtle Cap Shadow across forehead (makes the cap look 3D and super crisp!) */}
          <path d="M118 112 Q170 128 222 112 L222 124 Q170 138 118 124 Z" fill="#9A5B36" opacity="0.22" />

          {/* Confident Strong Eyebrows */}
          <path
            d="M131 128 L158 131"
            stroke="#0F172A"
            strokeWidth="6"
            strokeLinecap="round"
            transform={`translate(0 ${leftBrowY}) rotate(${leftBrowRotate} 145 130)`}
          />
          <path
            d="M182 131 L209 128"
            stroke="#0F172A"
            strokeWidth="6"
            strokeLinecap="round"
            transform={`translate(0 ${rightBrowY}) rotate(${rightBrowRotate} 195 130)`}
          />

          {/* Sharp Charismatic Eyes */}
          <g transform={`translate(146 146) scale(1 ${eyeScaleY})`}>
            <path
              d={
                expression === 'shocked'
                  ? 'M-11 0 Q0 -12 11 0 Q0 11 -11 0 Z'
                  : 'M-12 1 Q0 -8 12 1 Q0 8 -12 1 Z'
              }
              fill="#FFFFFF"
            />
            <circle cx="2" cy="0.5" r={expression === 'shocked' ? 5.8 : 5.2} fill="#0F172A" />
            <circle cx="4" cy="-2" r="2" fill="#FFFFFF" />
            <path d="M-12 -1 Q0 -9 12 -1" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          </g>

          <g transform={`translate(196 146) scale(1 ${eyeScaleY})`}>
            <path
              d={
                expression === 'shocked'
                  ? 'M-11 0 Q0 -12 11 0 Q0 11 -11 0 Z'
                  : 'M-12 1 Q0 -8 12 1 Q0 8 -12 1 Z'
              }
              fill="#FFFFFF"
            />
            <circle cx="1.5" cy="0.5" r={expression === 'shocked' ? 5.8 : 5.2} fill="#0F172A" />
            <circle cx="3.5" cy="-2" r="2" fill="#FFFFFF" />
            <path d="M-12 -1 Q0 -9 12 -1" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          </g>

          {/* Clean Straight Nose */}
          <path d="M171 142 L175 163 L166 166" stroke="#AE6F46" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

          {/* Mouth (Confident Smirk / Lip-Sync) */}
          {expression === 'shocked' ? (
            <ellipse
              cx="171"
              cy="185"
              rx="10"
              ry={talking ? mouthOpen + 2 : 10}
              fill="#7F1D1D"
              stroke="#991B1B"
              strokeWidth="2.5"
            />
          ) : expression === 'warning' ? (
            <path
              d={`M154 187 Q171 ${181 - mouthOpen * 0.3} 188 186`}
              stroke="#7F1D1D"
              strokeWidth="4.6"
              strokeLinecap="round"
            />
          ) : talking && mouthOpen > 3 ? (
            <g>
              <path
                d={`M153 180 Q171 ${184 + mouthOpen * 1.2} 190 179 Q171 ${180 + mouthOpen * 0.3} 153 180 Z`}
                fill="#7F1D1D"
              />
              <path d="M155 180 Q171 184 188 179" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            </g>
          ) : (
            <path
              d="M155 183 Q173 191 192 179"
              stroke="#7F1D1D"
              strokeWidth="4.2"
              strokeLinecap="round"
              fill="none"
            />
          )}

          {/* ================= SLEEK STRUCTURED BASEBALL CAP ================= */}
          <g>
            {/* Top cap button */}
            <ellipse cx="170" cy="39" rx="9" ry="4.5" fill={COLORS.accent} stroke="#06232B" strokeWidth="2.2" />

            {/* Main structured cap dome */}
            <path
              d="M108 106 C106 64, 130 40, 170 40 C210 40, 234 64, 232 106 Z"
              fill="url(#capCrown)"
              stroke="#06232B"
              strokeWidth="3.2"
            />
            {/* Cap panel seam lines */}
            <path d="M170 42 C152 58, 146 80, 144 102" stroke="#08333E" strokeWidth="2" opacity="0.65" fill="none" />
            <path d="M170 42 C188 58, 194 80, 196 102" stroke="#08333E" strokeWidth="2" opacity="0.65" fill="none" />

            {/* Subtle Gold "K" Embroidered Emblem on Front Panel */}
            <text
              x="170"
              y="84"
              textAnchor="middle"
              fill={COLORS.accentBright}
              fontSize="28"
              fontWeight="900"
              fontFamily="sans-serif"
            >
              K
            </text>

            {/* Stylish Curved Visor Brim (angled slightly right for dynamic look!) */}
            <path
              d="M106 105 Q172 90 256 108 Q250 120 218 119 Q164 106 108 114 Z"
              fill="url(#capBrim)"
              stroke="#06232B"
              strokeWidth="3"
            />
            {/* Gold brim trim highlight */}
            <path
              d="M116 106 Q174 96 248 110"
              stroke={COLORS.accentBright}
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.75"
              fill="none"
            />
          </g>
        </g>

        {/* COOL RELAXED HAND GESTURES (pointing toward right/content) */}
        {expression === 'pointing' && (
          <g transform={`translate(248 ${246 + gestureBob})`}>
            <rect x="6" y="34" width="32" height="42" rx="14" fill="url(#skinCool)" stroke="#B77950" strokeWidth="2.5" />
            <rect x="14" y="4" width="12" height="38" rx="6" fill="url(#skinCool)" stroke="#B77950" strokeWidth="2.5" />
          </g>
        )}

        {expression === 'warning' && (
          <g transform={`translate(244 ${242 + gestureBob})`}>
            <rect x="6" y="26" width="38" height="42" rx="14" fill="url(#skinCool)" stroke="#B77950" strokeWidth="2.5" />
            <rect x="8" y="4" width="9" height="28" rx="4.5" fill="url(#skinCool)" stroke="#B77950" strokeWidth="2" />
            <rect x="19" y="0" width="9" height="32" rx="4.5" fill="url(#skinCool)" stroke="#B77950" strokeWidth="2" />
            <rect x="30" y="4" width="9" height="28" rx="4.5" fill="url(#skinCool)" stroke="#B77950" strokeWidth="2" />
          </g>
        )}

        {expression === 'excited' && (
          <g transform={`translate(246 ${244 - Math.abs(gestureBob) * 0.7})`}>
            <rect x="6" y="34" width="34" height="36" rx="12" fill="url(#skinCool)" stroke="#B77950" strokeWidth="2.5" />
            <rect x="12" y="6" width="13" height="34" rx="6.5" fill="url(#skinCool)" stroke="#B77950" strokeWidth="2.5" />
            <path d="M52 12 L55 20 L63 23 L55 26 L52 34 L49 26 L41 23 L49 20 Z" fill={COLORS.accent} />
          </g>
        )}
      </svg>
    </div>
  );
};

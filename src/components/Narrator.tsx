import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';

export type Expression = 'shocked' | 'explaining' | 'pointing' | 'warning' | 'excited';

type Props = {
  expression?: Expression;
  talking?: boolean;
  scale?: number;
};

/**
 * Karakter "Rafi" — cowok streetwear:
 * - Kupluk (beanie) belang warna-warni (pink, kuning, cyan, ungu, oranye) + pom-pom
 * - Jaket bomber biru elektrik + hoodie abu di dalam + resleting kuning
 * - Badge "X" hijau ala Excel di dada
 * Menghadap sedikit ke kanan (ditaruh di kiri bawah, aman dari tombol TikTok).
 */
export const Narrator: React.FC<Props> = ({expression = 'explaining', talking = true, scale = 1}) => {
  const frame = useCurrentFrame();

  const bobY = Math.sin(frame * 0.1) * 4;
  const tilt =
    expression === 'shocked'
      ? Math.sin(frame * 0.35) * 3
      : expression === 'excited'
        ? Math.sin(frame * 0.25) * 2.5
        : Math.sin(frame * 0.08) * 1.6;

  const blink = frame % 90 >= 85 && frame % 90 <= 88;
  const eyeY = blink ? 0.1 : 1;

  const phase = Math.floor(frame / 4) % 4;
  const mouth = talking ? [3, 10, 6, 12][phase] : 0;

  const g = interpolate(Math.sin(frame * 0.22), [-1, 1], [-6, 6]);
  const pomWiggle = Math.sin(frame * 0.3) * 4;

  const browY = expression === 'shocked' ? -7 : expression === 'warning' ? 3 : expression === 'excited' ? -4 : -1;
  const browRotL = expression === 'warning' ? 10 : expression === 'shocked' ? -8 : 3;
  const browRotR = -browRotL;

  const skin = 'url(#rf-skin)';

  return (
    <div
      style={{
        width: 340,
        height: 380,
        transform: `translateY(${bobY}px) scale(${scale})`,
        transformOrigin: 'bottom center',
        filter: 'drop-shadow(0 16px 24px rgba(15,23,42,0.25))',
      }}
    >
      <svg viewBox="0 0 340 380" width="340" height="380" fill="none">
        <defs>
          <linearGradient id="rf-skin" x1="170" y1="110" x2="170" y2="225" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F6C9A4" />
            <stop offset="100%" stopColor="#E3A67B" />
          </linearGradient>
          <linearGradient id="rf-jacket" x1="170" y1="240" x2="170" y2="380" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1E3A8A" />
          </linearGradient>
          <clipPath id="rf-dome">
            <path d="M104 122 C100 66, 132 36, 170 36 C208 36, 240 66, 236 122 Z" />
          </clipPath>
        </defs>

        {/* Lingkaran panggung */}
        <circle cx="170" cy="220" r="134" fill="#21A366" fillOpacity="0.12" />
        <circle cx="170" cy="220" r="118" stroke="#FACC15" strokeOpacity="0.6" strokeWidth="3" strokeDasharray="12 10" />

        {/* ===== BADAN: JAKET BOMBER ===== */}
        <g>
          {/* Hoodie di belakang leher */}
          <path d="M116 244 C126 218, 214 218, 224 244 L208 262 L132 262 Z" fill="#D1D5DB" stroke="#0F172A" strokeWidth="3" />
          {/* Jaket */}
          <path d="M48 378 C52 290, 92 244, 170 244 C248 244, 288 290, 292 378 Z" fill="url(#rf-jacket)" stroke="#0F172A" strokeWidth="3.5" />
          {/* Strip lengan oranye */}
          <path d="M66 300 C80 272, 102 258, 122 252" stroke="#F97316" strokeWidth="9" strokeLinecap="round" />
          <path d="M274 300 C260 272, 238 258, 218 252" stroke="#F97316" strokeWidth="9" strokeLinecap="round" />
          {/* Hoodie dalam */}
          <path d="M134 248 L206 248 L200 378 L140 378 Z" fill="#F3F4F6" />
          <path d="M140 252 Q170 278 200 252" stroke="#9CA3AF" strokeWidth="5" strokeLinecap="round" />
          {/* Tali hoodie */}
          <line x1="155" y1="268" x2="152" y2="318" stroke="#EC4899" strokeWidth="4" strokeLinecap="round" />
          <line x1="185" y1="268" x2="188" y2="318" stroke="#06B6D4" strokeWidth="4" strokeLinecap="round" />
          {/* Kerah jaket rib */}
          <path d="M134 248 L141 378 L124 378 L114 260 Z" fill="#1E40AF" stroke="#0F172A" strokeWidth="2.5" />
          <path d="M206 248 L199 378 L216 378 L226 260 Z" fill="#1E40AF" stroke="#0F172A" strokeWidth="2.5" />
          {/* Resleting kuning */}
          <line x1="138" y1="266" x2="142" y2="378" stroke="#FACC15" strokeWidth="3" />
          <line x1="202" y1="266" x2="198" y2="378" stroke="#FACC15" strokeWidth="3" />
          {/* Badge Excel */}
          <rect x="226" y="294" width="38" height="38" rx="9" fill="#21A366" stroke="#0F172A" strokeWidth="2.5" />
          <text x="245" y="321" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="900" fontFamily="sans-serif">
            X
          </text>
        </g>

        {/* Leher */}
        <path d="M150 202 L190 202 L194 252 Q170 264 146 252 Z" fill="#DDA176" />
        <path d="M150 212 Q170 228 190 212 L190 224 Q170 240 150 224 Z" fill="#C4855A" opacity="0.5" />

        {/* ===== KEPALA ===== */}
        <g transform={`rotate(${tilt} 170 160)`}>
          {/* Telinga */}
          <path d="M116 146 C104 146, 103 170, 115 175" fill="#E7AB80" stroke="#B77950" strokeWidth="2.5" />
          <path d="M224 146 C236 146, 237 170, 225 175" fill="#E7AB80" stroke="#B77950" strokeWidth="2.5" />

          {/* Wajah */}
          <path
            d="M117 118 L223 118 L222 162 C220 180, 207 198, 188 208 L170 217 L152 208 C133 198, 120 180, 118 162 Z"
            fill={skin}
            stroke="#B77950"
            strokeWidth="2.8"
          />
          {/* Rambut ngintip & cambang */}
          <path d="M118 128 L122 154 L130 146 L128 128 Z" fill="#111827" />
          <path d="M222 128 L218 154 L210 146 L212 128 Z" fill="#111827" />
          <path d="M132 128 L142 144 L150 128 Z" fill="#111827" />
          <path d="M150 128 L158 140 L166 128 Z" fill="#111827" />

          {/* Pipi */}
          <ellipse cx="134" cy="178" rx="11" ry="6" fill="#F87171" opacity="0.22" />
          <ellipse cx="206" cy="178" rx="11" ry="6" fill="#F87171" opacity="0.22" />

          {/* Alis */}
          <path d="M132 142 L158 145" stroke="#111827" strokeWidth="6" strokeLinecap="round" transform={`translate(0 ${browY}) rotate(${browRotL} 145 143)`} />
          <path d="M182 145 L208 142" stroke="#111827" strokeWidth="6" strokeLinecap="round" transform={`translate(0 ${browY}) rotate(${browRotR} 195 143)`} />

          {/* Mata */}
          <g transform={`translate(146 160) scale(1 ${eyeY})`}>
            <path d={expression === 'shocked' ? 'M-11 0 Q0 -13 11 0 Q0 12 -11 0 Z' : 'M-12 1 Q0 -9 12 1 Q0 9 -12 1 Z'} fill="#FFFFFF" />
            <circle cx="2" cy="0.5" r={expression === 'shocked' ? 6 : 5.4} fill="#0F172A" />
            <circle cx="4" cy="-2" r="2" fill="#FFFFFF" />
            <path d="M-12 -1 Q0 -10 12 -1" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          </g>
          <g transform={`translate(195 160) scale(1 ${eyeY})`}>
            <path d={expression === 'shocked' ? 'M-11 0 Q0 -13 11 0 Q0 12 -11 0 Z' : 'M-12 1 Q0 -9 12 1 Q0 9 -12 1 Z'} fill="#FFFFFF" />
            <circle cx="2" cy="0.5" r={expression === 'shocked' ? 6 : 5.4} fill="#0F172A" />
            <circle cx="4" cy="-2" r="2" fill="#FFFFFF" />
            <path d="M-12 -1 Q0 -10 12 -1" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          </g>

          {/* Hidung */}
          <path d="M171 158 L175 177 L166 180" stroke="#AE6F46" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

          {/* Mulut */}
          {expression === 'shocked' ? (
            <ellipse cx="171" cy="196" rx="10" ry={talking ? mouth + 3 : 10} fill="#7F1D1D" stroke="#991B1B" strokeWidth="2.5" />
          ) : expression === 'warning' ? (
            <path d={`M155 198 Q171 ${192 - mouth * 0.3} 188 197`} stroke="#7F1D1D" strokeWidth="4.6" strokeLinecap="round" />
          ) : talking && mouth > 3 ? (
            <g>
              <path d={`M153 191 Q171 ${195 + mouth * 1.2} 190 190 Q171 ${191 + mouth * 0.3} 153 191 Z`} fill="#7F1D1D" />
              <path d="M155 191 Q171 195 188 190" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            </g>
          ) : (
            <path d="M154 193 Q173 203 192 189" stroke="#7F1D1D" strokeWidth="4.2" strokeLinecap="round" fill="none" />
          )}

          {/* ===== KUPLUK WARNA-WARNI ===== */}
          <g>
            <g clipPath="url(#rf-dome)">
              <rect x="96" y="30" width="148" height="20" fill="#EC4899" />
              <rect x="96" y="50" width="148" height="18" fill="#FACC15" />
              <rect x="96" y="68" width="148" height="18" fill="#06B6D4" />
              <rect x="96" y="86" width="148" height="18" fill="#8B5CF6" />
              <rect x="96" y="104" width="148" height="20" fill="#F97316" />
            </g>
            <path d="M104 122 C100 66, 132 36, 170 36 C208 36, 240 66, 236 122 Z" stroke="#0F172A" strokeWidth="3.2" fill="none" />
            {/* Lipatan bawah (cuff) */}
            <rect x="98" y="108" width="144" height="30" rx="14" fill="#EC4899" stroke="#0F172A" strokeWidth="3" />
            {[112, 126, 140, 154, 168, 182, 196, 210, 224].map((x) => (
              <line key={x} x1={x} y1="113" x2={x} y2="133" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
            ))}
            {/* Pom-pom */}
            <g transform={`translate(${pomWiggle} 0)`}>
              <circle cx="170" cy="30" r="17" fill="#FACC15" stroke="#0F172A" strokeWidth="3" />
              <circle cx="160" cy="24" r="5" fill="#EC4899" />
              <circle cx="179" cy="26" r="5" fill="#06B6D4" />
              <circle cx="170" cy="38" r="4.5" fill="#8B5CF6" />
            </g>
          </g>
        </g>

        {/* ===== GESTUR TANGAN ===== */}
        {expression === 'pointing' && (
          <g transform={`translate(250 ${250 + g})`}>
            <rect x="6" y="34" width="32" height="42" rx="14" fill={skin} stroke="#B77950" strokeWidth="2.5" />
            <rect x="14" y="4" width="12" height="38" rx="6" fill={skin} stroke="#B77950" strokeWidth="2.5" />
          </g>
        )}
        {expression === 'warning' && (
          <g transform={`translate(246 ${246 + g})`}>
            <rect x="6" y="26" width="38" height="42" rx="14" fill={skin} stroke="#B77950" strokeWidth="2.5" />
            <rect x="8" y="4" width="9" height="28" rx="4.5" fill={skin} stroke="#B77950" strokeWidth="2" />
            <rect x="19" y="0" width="9" height="32" rx="4.5" fill={skin} stroke="#B77950" strokeWidth="2" />
            <rect x="30" y="4" width="9" height="28" rx="4.5" fill={skin} stroke="#B77950" strokeWidth="2" />
          </g>
        )}
        {expression === 'excited' && (
          <g transform={`translate(248 ${248 - Math.abs(g) * 0.8})`}>
            <rect x="6" y="34" width="34" height="36" rx="12" fill={skin} stroke="#B77950" strokeWidth="2.5" />
            <rect x="12" y="6" width="13" height="34" rx="6.5" fill={skin} stroke="#B77950" strokeWidth="2.5" />
            <path d="M54 12 L57 20 L65 23 L57 26 L54 34 L51 26 L43 23 L51 20 Z" fill="#FACC15" />
          </g>
        )}
        {expression === 'shocked' && (
          <g>
            <path d="M240 104 Q248 118 240 124 Q232 118 240 104 Z" fill="#38BDF8" />
            <line x1="76" y1="96" x2="94" y2="108" stroke="#FACC15" strokeWidth="5" strokeLinecap="round" />
            <line x1="70" y1="122" x2="90" y2="126" stroke="#FACC15" strokeWidth="5" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </div>
  );
};

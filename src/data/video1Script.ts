export type NarratorExpression =
  | 'shocked'
  | 'explaining'
  | 'pointing'
  | 'warning'
  | 'excited';

export interface CaptionCue {
  id: number;
  sceneIndex: number;
  startSec: number;
  endSec: number;
  text: string;
  /** Optional spoken override for TTS pronunciation if different from subtitle text */
  spokenText?: string;
  highlight?: string;
  expression: NarratorExpression;
}

export interface SceneTiming {
  from: number;
  duration: number;
  label: string;
}

export interface SfxTimings {
  hookAlert: number;
  salaryChime: number;
  overBudgetAlert: number;
  offerChime: number;
  transitions: number[];
}

export const SCENE_LABELS = [
  '01 • Masalah Gaji',
  '02 • Kebocoran Halus',
  '03 • Pembagi Otomatis',
  '04 • Alarm Over Budget',
  '05 • 7 Tab Lengkap',
  '06 • Promo Lynk.id',
] as const;

/**
 * Default timing fallback (dipakai kalau belum di-override oleh auto-sync TTS).
 * Saat GitHub Actions jalan dengan ElevenLabs Voice Cloning,
 * startSec & endSec dihitung otomatis dari durasi asli tiap kalimat!
 */
export const VIDEO1_CAPTIONS: CaptionCue[] = [
  // SCENE 1: HOOK
  {
    id: 1,
    sceneIndex: 0,
    startSec: 0.2,
    endSec: 3.4,
    text: 'Baru tanggal 15... tapi saldo rekening udah tinggal segini?!',
    spokenText: 'Baru tanggal lima belas, tapi saldo rekening udah tinggal segini?!',
    highlight: 'tanggal 15',
    expression: 'shocked',
  },
  {
    id: 2,
    sceneIndex: 0,
    startSec: 3.6,
    endSec: 6.8,
    text: 'Tiap bulan rasanya gaji cuma numpang lewat doang ya!',
    highlight: 'numpang lewat',
    expression: 'shocked',
  },

  // SCENE 2: PAIN & INSIGHT
  {
    id: 3,
    sceneIndex: 1,
    startSec: 7.2,
    endSec: 11.2,
    text: 'Aslinya, bukan karena gajimu kurang — tapi karena nggak langsung dibagi posnya.',
    highlight: 'nggak langsung dibagi',
    expression: 'explaining',
  },
  {
    id: 4,
    sceneIndex: 1,
    startSec: 11.4,
    endSec: 15.6,
    text: 'Akhirnya bocor halus ke kopi, checkout impulsif, sampai cicilan yang menumpuk!',
    highlight: 'bocor halus',
    expression: 'warning',
  },

  // SCENE 3: SETUP & DASHBOARD OTOMATIS
  {
    id: 5,
    sceneIndex: 2,
    startSec: 16.0,
    endSec: 20.0,
    text: 'Makanya, mulai gajian besok pakai sistem otomatis ini dari KalaDigital.',
    spokenText: 'Makanya, mulai gajian besok pakai sistem otomatis ini dari Kala Digital.',
    highlight: 'sistem otomatis',
    expression: 'pointing',
  },
  {
    id: 6,
    sceneIndex: 2,
    startSec: 20.2,
    endSec: 24.4,
    text: 'Kamu cukup ketik angka gajimu di kotak kuning — mau 5 juta atau 8 juta...',
    spokenText: 'Kamu cukup ketik angka gajimu di kotak kuning, mau lima juta atau delapan juta.',
    highlight: 'kotak kuning',
    expression: 'pointing',
  },
  {
    id: 7,
    sceneIndex: 2,
    startSec: 24.6,
    endSec: 29.2,
    text: 'Kebutuhan, jajan, tabungan, cicilan, dan grafik 12 bulan langsung kebagi otomatis!',
    spokenText: 'Kebutuhan, jajan, tabungan, cicilan, dan grafik dua belas bulan langsung kebagi otomatis!',
    highlight: 'langsung kebagi otomatis',
    expression: 'excited',
  },

  // SCENE 4: ALARM OVER BUDGET
  {
    id: 8,
    sceneIndex: 3,
    startSec: 29.6,
    endSec: 33.4,
    text: 'Yang paling ampuh: ada rem otomatis biar kamu nggak kalap belanja!',
    highlight: 'rem otomatis',
    expression: 'explaining',
  },
  {
    id: 9,
    sceneIndex: 3,
    startSec: 33.6,
    endSec: 37.4,
    text: 'Tinggal catat jajan di jurnal harian — butuh kurang dari 2 menit sehari kok!',
    spokenText: 'Tinggal catat jajan di jurnal harian, butuh kurang dari dua menit sehari kok!',
    highlight: '2 menit sehari',
    expression: 'pointing',
  },
  {
    id: 10,
    sceneIndex: 3,
    startSec: 37.6,
    endSec: 41.6,
    text: 'Begitu jatah jajan lewat batas, alarm OVER BUDGET langsung nyala merah!',
    highlight: 'OVER BUDGET',
    expression: 'warning',
  },

  // SCENE 5: 7 TAB LENGKAP
  {
    id: 11,
    sceneIndex: 4,
    startSec: 42.0,
    endSec: 46.0,
    text: 'Total ada 7 tab otomatis plus 7 grafik visual dalam satu file rapi.',
    spokenText: 'Total ada tujuh tab otomatis plus tujuh grafik visual dalam satu file rapi.',
    highlight: '7 tab otomatis',
    expression: 'pointing',
  },
  {
    id: 12,
    sceneIndex: 4,
    startSec: 46.2,
    endSec: 50.4,
    text: 'Mulai dari target Dana Darurat, hitung kapan bebas utang, sampai Kekayaan Bersih.',
    highlight: 'bebas utang',
    expression: 'excited',
  },
  {
    id: 13,
    sceneIndex: 4,
    startSec: 50.6,
    endSec: 54.6,
    text: 'Bisa dipakai di Excel laptop maupun Google Sheets di HP — tanpa jago rumus!',
    highlight: 'Excel & Google Sheets',
    expression: 'explaining',
  },

  // SCENE 6: OFFER & LYNK.ID CTA
  {
    id: 14,
    sceneIndex: 5,
    startSec: 55.0,
    endSec: 59.2,
    text: 'Mumpung promo peluncuran, cuma 49 ribu aja — sekali bayar pakai selamanya!',
    spokenText: 'Mumpung promo peluncuran, cuma empat puluh sembilan ribu aja, sekali bayar pakai selamanya!',
    highlight: 'cuma 49 ribu',
    expression: 'excited',
  },
  {
    id: 15,
    sceneIndex: 5,
    startSec: 59.4,
    endSec: 63.4,
    text: 'Mau coba yang versi GRATIS nol rupiah dulu? Ada juga di paling atas etalase!',
    highlight: 'GRATIS nol rupiah',
    expression: 'pointing',
  },
  {
    id: 16,
    sceneIndex: 5,
    startSec: 63.6,
    endSec: 67.6,
    text: 'Langsung klik link di bio @kaladigital.id sekarang sebelum harga normal!',
    spokenText: 'Langsung klik link di bio Kala Digital sekarang sebelum harga normal!',
    highlight: '@kaladigital.id',
    expression: 'excited',
  },
];

export const DEFAULT_SCENE_TIMINGS: SceneTiming[] = [
  {from: 0, duration: 210, label: SCENE_LABELS[0]},
  {from: 210, duration: 264, label: SCENE_LABELS[1]},
  {from: 474, duration: 408, label: SCENE_LABELS[2]},
  {from: 882, duration: 372, label: SCENE_LABELS[3]},
  {from: 1254, duration: 390, label: SCENE_LABELS[4]},
  {from: 1644, duration: 426, label: SCENE_LABELS[5]},
];

export const DEFAULT_SFX_TIMINGS: SfxTimings = {
  hookAlert: 60,
  salaryChime: 615,
  overBudgetAlert: 1135,
  offerChime: 1680,
  transitions: [208, 472, 880, 1252, 1642],
};

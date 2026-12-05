import {CaptionCue, SceneTiming, SfxTimings} from './video1Script';

export const VIDEO2_SCENE_LABELS = [
  '01 • Masalah Cicilan',
  '02 • Rumus Fleksibel',
  '03 • Simulasi 50/20/15/15',
  '04 • Debt Snowball',
  '05 • Tetap Bisa Nabung',
  '06 • Promo Lynk.id',
] as const;

export const VIDEO2_CAPTIONS: CaptionCue[] = [
  // SCENE 1: HOOK
  {
    id: 1,
    sceneIndex: 0,
    startSec: 0.2,
    endSec: 3.8,
    text: 'Masih punya cicilan motor atau PayLater, tapi pengen tetap bisa nabung?',
    spokenText: 'Masih punya cicilan motor atau paylater, tapi pengen tetap bisa nabung?',
    highlight: 'cicilan motor atau PayLater',
    expression: 'shocked',
  },
  {
    id: 2,
    sceneIndex: 0,
    startSec: 3.9,
    endSec: 7.4,
    text: 'Baru gajian... eh langsung habis kepotong tagihan tiap bulan!',
    highlight: 'kepotong tagihan',
    expression: 'shocked',
  },

  // SCENE 2: MYTH BUSTING (50/30/20 -> 50/20/15/15)
  {
    id: 3,
    sceneIndex: 1,
    startSec: 7.6,
    endSec: 11.6,
    text: 'Stop pakai rumus 50-30-20 yang kaku kalau kamu lagi ada cicilan!',
    spokenText: 'Stop pakai rumus lima puluh, tiga puluh, dua puluh yang kaku kalau kamu lagi ada cicilan!',
    highlight: '50-30-20 yang kaku',
    expression: 'warning',
  },
  {
    id: 4,
    sceneIndex: 1,
    startSec: 11.7,
    endSec: 16.0,
    text: 'Porsi gaya hidupnya harus digeser dulu biar utang cepat lunas tanpa bikin stres.',
    highlight: 'utang cepat lunas',
    expression: 'explaining',
  },

  // SCENE 3: LIVE DEMO 01_SETUP_PANDUAN (SLIDERS + DONUT CHART)
  {
    id: 5,
    sceneIndex: 2,
    startSec: 16.2,
    endSec: 20.4,
    text: 'Di template KalaDigital, kamu bebas geser persentase gaji sesuai kondisimu.',
    spokenText: 'Di template Kala Digital, kamu bebas geser persentase gaji sesuai kondisimu.',
    highlight: 'geser persentase gaji',
    expression: 'pointing',
  },
  {
    id: 6,
    sceneIndex: 2,
    startSec: 20.5,
    endSec: 25.0,
    text: 'Misal gaji 6 juta: 50% kebutuhan, 20% cicilan, 15% tabungan, dan 15% jajan.',
    spokenText:
      'Misal gaji enam juta: lima puluh persen kebutuhan, dua puluh persen cicilan, lima belas persen tabungan, dan lima belas persen jajan.',
    highlight: '50% • 20% • 15% • 15%',
    expression: 'pointing',
  },
  {
    id: 7,
    sceneIndex: 2,
    startSec: 25.1,
    endSec: 29.0,
    text: 'Tinggal ketik di kotak kuning, semua jatah dan grafiknya langsung kebagi otomatis!',
    highlight: 'langsung kebagi otomatis',
    expression: 'excited',
  },

  // SCENE 4: LIVE DEMO 06_CICILAN_UTANG (DEBT SNOWBALL -> BEBAS UTANG!)
  {
    id: 8,
    sceneIndex: 3,
    startSec: 29.2,
    endSec: 33.4,
    text: 'Lalu buka tab Cicilan & Utang buat pantau semua tagihanmu di satu tempat.',
    highlight: 'tab Cicilan & Utang',
    expression: 'pointing',
  },
  {
    id: 9,
    sceneIndex: 3,
    startSec: 33.5,
    endSec: 38.0,
    text: 'Pakai metode Debt Snowball — lunasi dari yang terkecil dulu biar makin semangat!',
    spokenText: 'Pakai metode Debt Snowball, lunasi dari yang terkecil dulu biar makin semangat!',
    highlight: 'Debt Snowball',
    expression: 'explaining',
  },
  {
    id: 10,
    sceneIndex: 3,
    startSec: 38.1,
    endSec: 42.2,
    text: 'Sisa pokok dan sisa bulannya terhitung otomatis sampai muncul status BEBAS UTANG!',
    highlight: 'BEBAS UTANG',
    expression: 'excited',
  },

  // SCENE 5: TETAP BISA NABUNG + 7 TAB LENGKAP
  {
    id: 11,
    sceneIndex: 4,
    startSec: 42.4,
    endSec: 46.6,
    text: 'Enaknya lagi: cicilan beres, tabunganmu tetap jalan Rp 900 ribu tiap bulan!',
    spokenText: 'Enaknya lagi, cicilan beres, tabunganmu tetap jalan sembilan ratus ribu tiap bulan!',
    highlight: 'Rp 900 ribu tiap bulan',
    expression: 'excited',
  },
  {
    id: 12,
    sceneIndex: 4,
    startSec: 46.7,
    endSec: 51.0,
    text: 'Setahun bisa kumpul 10,8 juta! Semua terpantau di 7 tab otomatis Excel & Google Sheets.',
    spokenText:
      'Setahun bisa kumpul sepuluh koma delapan juta! Semua terpantau di tujuh tab otomatis Excel dan Google Sheets.',
    highlight: '10,8 juta',
    expression: 'pointing',
  },

  // SCENE 6: OFFER & LYNK.ID CTA
  {
    id: 13,
    sceneIndex: 5,
    startSec: 51.2,
    endSec: 55.6,
    text: 'Cuma 49 ribu sekali bayar untuk selamanya — tanpa biaya langganan bulanan!',
    spokenText: 'Cuma empat puluh sembilan ribu sekali bayar untuk selamanya, tanpa biaya langganan bulanan!',
    highlight: 'Cuma 49 ribu',
    expression: 'excited',
  },
  {
    id: 14,
    sceneIndex: 5,
    startSec: 55.7,
    endSec: 60.0,
    text: 'Ada versi GRATIS nol rupiah juga! Klik link di bio @kaladigital.id sekarang ya!',
    spokenText: 'Ada versi gratis nol rupiah juga! Klik link di bio Kala Digital sekarang ya!',
    highlight: '@kaladigital.id',
    expression: 'excited',
  },
];

export const VIDEO2_DEFAULT_SCENES: SceneTiming[] = [
  {from: 0, duration: 228, label: VIDEO2_SCENE_LABELS[0]},
  {from: 228, duration: 258, label: VIDEO2_SCENE_LABELS[1]},
  {from: 486, duration: 390, label: VIDEO2_SCENE_LABELS[2]},
  {from: 876, duration: 396, label: VIDEO2_SCENE_LABELS[3]},
  {from: 1272, duration: 264, label: VIDEO2_SCENE_LABELS[4]},
  {from: 1536, duration: 324, label: VIDEO2_SCENE_LABELS[5]},
];

export const VIDEO2_DEFAULT_SFX: SfxTimings = {
  hookAlert: 55,
  salaryChime: 620,
  overBudgetAlert: 1120,
  offerChime: 1580,
  transitions: [226, 484, 874, 1270, 1534],
};

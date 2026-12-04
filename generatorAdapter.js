import { STORYLAB_CONFIG } from '../modules/StoryLab/storyLabEngine.js';
import { WHATIF_CONFIG } from '../modules/WhatIfLab/whatIfEngine.js';

export const DIALOGUE_STYLES = [
  {
    "id": "natural",
    "name": "Natural & Mengalir",
    "description": "Kutipan ucapan terasa hangat, alami, dan mudah dibawakan AI Voice."
  },
  {
    "id": "minimal",
    "name": "Narasi Murni (Minim Kutipan)",
    "description": "Mengubah kutipan langsung menjadi penuturan deskriptif tanpa jeda dialog."
  },
  {
    "id": "emotional",
    "name": "Emosional & Menyentuh",
    "description": "Menekankan penghayatan perasaan dan kedekatan personal pembicara."
  },
  {
    "id": "cinematic",
    "name": "Dramatis & Sinematik",
    "description": "Intonasi tegas dan penuh ketegangan untuk momen klimaks cerita."
  },
  {
    "id": "documentary",
    "name": "Dokumenter & Objektif",
    "description": "Gaya pengamatan terukur layaknya narator dokumenter sains."
  },
  {
    "id": "casual_humor",
    "name": "Santai & Ringan",
    "description": "Penyampaian akrab dengan sentuhan komentar ringan yang menghibur."
  },
  {
    "id": "mysterious",
    "name": "Misterius & Penuh Rasa Ingin Tahu",
    "description": "Membangun atmosfer rahasia yang memancing penonton menyimak hingga akhir."
  }
];

export const NARRATIVE_STAGES_META = [
  {
    "key": "pancingan",
    "number": "01",
    "label": "PANCINGAN",
    "storyDesc": "Pertanyaan atau fakta pembuka yang langsung menahan perhatian.",
    "whatIfDesc": "Situasi awal mendadak yang langsung menempatkan \"Kamu\" di tengah kejadian."
  },
  {
    "key": "bayanganmu",
    "number": "02",
    "label": "BAYANGANMU",
    "storyDesc": "Asumsi umum yang biasanya diyakini banyak orang sebelum tahu faktanya.",
    "whatIfDesc": "Reaksi atau dugaan spontan yang muncul di benakmu pada detik pertama."
  },
  {
    "key": "penjelasan",
    "number": "03",
    "label": "PENJELASAN",
    "storyDesc": "Uraian mekanisme sebab-akibat langkah demi langkah secara jernih.",
    "whatIfDesc": "Kronologi dampak nyata yang terjadi di sekitarmu tahap demi tahap."
  },
  {
    "key": "ternyata",
    "number": "04",
    "label": "TERNYATA",
    "storyDesc": "Kesimpulan mengejutkan yang membalikkan anggapan awal.",
    "whatIfDesc": "Realitas tak terduga yang terungkap dari skenario ekstrem tersebut."
  },
  {
    "key": "lemparBalik",
    "number": "05",
    "label": "LEMPAR BALIK",
    "storyDesc": "Pertanyaan reflektif untuk mengajak penonton berdiskusi.",
    "whatIfDesc": "Pilihan atau pertanyaan personal yang menguji keputusanmu."
  }
];

export function getTargetWordCount(moduleId, durationMinutes) {
  const wpm = moduleId === 'whatif' ? WHATIF_CONFIG.wpm : STORYLAB_CONFIG.wpm;
  return durationMinutes * wpm;
}

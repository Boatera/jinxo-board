import type { AppLang } from './i18n';

export interface HowToPlayStep {
  title: string;
  description: string;
}

export interface HowToPlayScoringItem {
  id: 'circle' | 'star' | 'wrong';
  label: string;
  points: string;
  description: string;
}

export interface HowToPlayContent {
  title: string;
  intro: string;
  stepsHeading: string;
  prevStepAria: string;
  nextStepAria: string;
  stepDotAria: (step: number) => string;
  steps: HowToPlayStep[];
  scoringHeading: string;
  scoringItems: HowToPlayScoringItem[];
  bingoHeading: string;
  bingoDescription: string;
  bingoRowLabel: string;
  bingoColLabel: string;
  bingoNote: string;
  confirmText: string;
}

export const HOW_TO_PLAY_CONTENT: Record<AppLang, HowToPlayContent> = {
  id: {
    title: 'Cara Bermain JinxO',
    intro:
      'Kumpulkan skor tertinggi dalam 3 ronde dengan mengisi 9 kotak dari 3 topik acak, mencocokkan jawaban dengan pemain lain, dan membentuk garis Bingo.',
    stepsHeading: 'Alur Bermain per Ronde',
    prevStepAria: 'Langkah sebelumnya',
    nextStepAria: 'Langkah berikutnya',
    stepDotAria: step => `Langkah ${step}`,
    steps: [
      {
        title: 'Acak topik pertama',
        description:
          'Salah satu pemain menekan tombol Acak topik lalu membacakan topik yang muncul kepada semua pemain.',
      },
      {
        title: 'Tulis 3 jawaban',
        description:
          'Setiap pemain mengisi 3 kotak di papannya secara rahasia sesuai topik tersebut.',
      },
      {
        title: 'Lanjut topik ke-2 & ke-3',
        description:
          'Giliran mengacak topik bergeser ke pemain sebelah kiri. Ulangi langkah 1 dan 2 hingga seluruh 9 kotak terisi.',
      },
      {
        title: 'Kunci jawaban',
        description:
          'Setelah ke-9 kotak terisi penuh, semua pemain menekan Kunci jawaban agar papan siap dinilai.',
      },
      {
        title: 'Bacakan satu jawaban',
        description:
          'Dimulai dari pemain yang mengacak topik pertama, sebutkan satu jawaban di papanmu agar pemain lain ikut mengecek papan mereka.',
      },
      {
        title: 'Tandai hasil perbandingan',
        description:
          'Ketuk kotak yang disebut untuk menandai hasilnya: Lingkaran (sama dengan 2+ pemain lain), Bintang Jinx (sama dengan tepat 1 pemain lain), atau Salah (tidak ada yang sama).',
      },
      {
        title: 'Ulangi giliran membaca',
        description:
          'Giliran membaca bergeser ke pemain sebelah kiri. Ulangi langkah 5 dan 6 sampai ada satu pemain yang seluruh 9 kotaknya sudah ditandai.',
      },
      {
        title: 'Selesaikan ronde',
        description:
          'Semua pemain menekan tombol Selesaikan ronde untuk menyimpan skor ronde tersebut.',
      },
      {
        title: 'Tentukan pemenang',
        description:
          'Ulangi langkah 1–8 hingga ronde ke-3 selesai. Pemain dengan total skor tertinggi dari 3 ronde menjadi pemenang.',
      },
    ],
    scoringHeading: 'Penilaian Kotak',
    scoringItems: [
      {
        id: 'circle',
        label: 'Lingkaran',
        points: '+1 poin',
        description: 'Jawabanmu sama dengan 2 atau lebih pemain lain (3+ orang total).',
      },
      {
        id: 'star',
        label: 'Bintang Jinx',
        points: '+3 poin',
        description:
          'Jawabanmu sama dengan tepat 1 pemain lain (2 orang total). Bernilai +1 lingkaran +2 bonus Jinx dan tetap dihitung untuk Bingo.',
      },
      {
        id: 'wrong',
        label: 'Salah',
        points: '0 poin',
        description: 'Tidak ada pemain lain yang menulis jawaban yang sama.',
      },
    ],
    bingoHeading: 'Bonus Garis Bingo',
    bingoDescription:
      'Lengkapi 3 kotak berstatus Lingkaran atau Bintang Jinx dalam satu baris penuh atau satu kolom penuh untuk meraih poin tambahan sesuai pin di tepi papan.',
    bingoRowLabel: 'Baris 1–3: +3, +2, +1 poin',
    bingoColLabel: 'Kolom 1–3: +1, +2, +3 poin',
    bingoNote: 'Garis diagonal tidak dihitung sebagai Bingo.',
    confirmText: 'Mengerti',
  },
  en: {
    title: 'How to Play JinxO',
    intro:
      'Score the most points across 3 rounds by filling 9 squares from 3 random topics, matching answers with other players, and completing Bingo lines.',
    stepsHeading: 'How Each Round Works',
    prevStepAria: 'Previous step',
    nextStepAria: 'Next step',
    stepDotAria: step => `Step ${step}`,
    steps: [
      {
        title: 'Roll the first topic',
        description:
          'One player presses Random topic and reads the topic aloud to everyone.',
      },
      {
        title: 'Write 3 answers',
        description:
          'Each player secretly writes 3 answers in any 3 squares on their board for that topic.',
      },
      {
        title: 'Roll topics 2 & 3',
        description:
          'Pass the turn to the player on the left and repeat steps 1 and 2 until all 9 squares are filled.',
      },
      {
        title: 'Lock your answers',
        description:
          'Once all 9 squares are filled, everyone presses Lock answers to prepare for scoring.',
      },
      {
        title: 'Read one answer aloud',
        description:
          'Starting with the player who rolled the first topic, read one answer from your board so others can check theirs.',
      },
      {
        title: 'Mark the match result',
        description:
          'Tap the named square to mark it: Circle (matched 2+ other players), Jinx Star (matched only 1 other player), or Wrong (no match).',
      },
      {
        title: 'Pass the turn to compare',
        description:
          'Move to the player on the left and repeat steps 5 and 6 until any player has all 9 squares marked.',
      },
      {
        title: 'Finish the round',
        description:
          'As soon as one player has all 9 squares marked, everyone presses Finish round to record their score.',
      },
      {
        title: 'Crown the winner',
        description:
          'Repeat steps 1–8 for rounds 2 and 3. The player with the highest total score across all 3 rounds wins.',
      },
    ],
    scoringHeading: 'Square Scoring',
    scoringItems: [
      {
        id: 'circle',
        label: 'Circle',
        points: '+1 pt',
        description: 'Matched with 2 or more other players (3+ players total).',
      },
      {
        id: 'star',
        label: 'Jinx Star',
        points: '+3 pts',
        description:
          'Matched with exactly 1 other player (2 players total). Worth +1 Circle plus +2 Jinx bonus, and counts toward Bingo.',
      },
      {
        id: 'wrong',
        label: 'Wrong',
        points: '0 pts',
        description: 'No other player wrote the same answer.',
      },
    ],
    bingoHeading: 'Bingo Line Bonuses',
    bingoDescription:
      'Complete 3 Circle or Jinx Star squares across any full row or column to earn the bonus shown on the edge pins.',
    bingoRowLabel: 'Rows 1–3: +3, +2, +1 pts',
    bingoColLabel: 'Columns 1–3: +1, +2, +3 pts',
    bingoNote: 'Diagonal lines do not count as Bingo.',
    confirmText: 'Got it',
  },
};

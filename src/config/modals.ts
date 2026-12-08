import type { Component } from 'vue';
import { Lock, RotateCcw, Check, Palette } from 'lucide-vue-next';
import type { AppLang } from './i18n';

export interface ModalConfig {
  title: string;
  message: string;
  confirmText: string;
  cancelText?: string;
  icon: Component;
  variant?: 'primary' | 'danger';
}

export interface AppModalsConfig {
  submit: ModalConfig;
  reset: ModalConfig;
  nextRound: (roundNum: number, currentScore: number) => ModalConfig;
  colorSelect: ModalConfig;
}

export function getModalConfigs(lang: AppLang): AppModalsConfig {
  if (lang === 'id') {
    return {
      submit: {
        title: 'Kunci 9 jawabanmu?',
        message: 'Setelah dikunci, ketuk kotak mana pun di papan untuk menandai lingkaran, jinx, atau salah.',
        confirmText: 'Kunci jawaban',
        cancelText: 'Masih menulis',
        icon: Lock,
        variant: 'primary',
      },
      reset: {
        title: 'Mulai permainan baru?',
        message: 'Menghapus skor ketiga ronde dan memilih ulang warna papan permainan.',
        confirmText: 'Main baru',
        cancelText: 'Kembali',
        icon: RotateCcw,
        variant: 'danger',
      },
      nextRound: (roundNum: number, currentScore: number) => {
        if (roundNum >= 3) {
          return {
            title: 'Selesaikan ronde 3?',
            message: `Menyimpan ${currentScore} poin untuk ronde terakhir dan menghitung total skormu.`,
            confirmText: 'Selesaikan game',
            cancelText: 'Belum',
            icon: Check,
            variant: 'primary',
          };
        }
        return {
          title: `Selesaikan ronde ${roundNum}?`,
          message: `Menyimpan ${currentScore} poin untuk ronde ${roundNum} serta mereset topik dan papan untuk ronde ${roundNum + 1}.`,
          confirmText: `Selesaikan ronde ${roundNum}`,
          cancelText: 'Belum',
          icon: Check,
          variant: 'primary',
        };
      },
      colorSelect: {
        title: 'Pilih papan permainan',
        message: 'Pilih salah satu dari enam warna papan untuk bermain.',
        confirmText: 'Pakai papan ini',
        icon: Palette,
      },
    };
  }

  return {
    submit: {
      title: 'Lock your 9 answers?',
      message: 'Once locked, tap any square on your board to mark circles, jinxes, or misses.',
      confirmText: 'Lock answers',
      cancelText: 'Keep writing',
      icon: Lock,
      variant: 'primary',
    },
    reset: {
      title: 'Start a new game?',
      message: 'Clears all three rounds and lets you pick a fresh player board.',
      confirmText: 'Start new game',
      cancelText: 'Back to board',
      icon: RotateCcw,
      variant: 'danger',
    },
    nextRound: (roundNum: number, currentScore: number) => {
      const unit = currentScore === 1 ? 'point' : 'points';
      if (roundNum >= 3) {
        return {
          title: 'Finish round 3?',
          message: `Records ${currentScore} ${unit} for the final round and tallies your total score.`,
          confirmText: 'Finish game',
          cancelText: 'Not yet',
          icon: Check,
          variant: 'primary',
        };
      }
      return {
        title: `Finish round ${roundNum}?`,
        message: `Records ${currentScore} ${unit} for round ${roundNum} and resets the topic and whiteboard for round ${roundNum + 1}.`,
        confirmText: `Finish round ${roundNum}`,
        cancelText: 'Not yet',
        icon: Check,
        variant: 'primary',
      };
    },
    colorSelect: {
      title: 'Pick your player board',
      message: 'Choose one of the six board colors to play with.',
      confirmText: 'Use this board',
      icon: Palette,
    },
  };
}

import type { QuestionLang } from '../utils/questionGenerator';

export type AppLang = QuestionLang;

export interface UITextBundle {
  howToPlayAria: string;
  boardColor: string;
  newGame: string;
  phaseDone: string;
  phaseWrite: (round: number) => string;
  phaseScore: (round: number) => string;
  roundQuestionAria: string;
  langSwitchAria: string;
  promptEmpty: string;
  promptFinished: string;
  randomQuestion: string;
  clueGridAria: string;
  squareAria: (num: number, word: string) => string;
  clueInputAria: (num: number) => string;
  writeCluePlaceholder: string;
  jinxStarBonus: string;
  rowBingoTitle: (row: number, pts: number, done: boolean) => string;
  colBingoTitle: (col: number, pts: number, done: boolean) => string;
  scoreSheetAria: string;
  circles: string;
  jinxStars: string;
  bingoLines: string;
  roundScore: string;
  lockClues: string;
  saveRound: (round: number) => string;
  finishGame: string;
  gameComplete: string;
  roundLabel: (round: number) => string;
  totalScore: string;
  bingoToastTitle: (count: number) => string;
  bingoRowLabel: (row: number) => string;
  bingoColLabel: (col: number) => string;
  bingoPointsLabel: (pts: number) => string;
  squareTitle: (num?: number) => string;
  closeAria: string;
  noWordWritten: string;
  footerAria: string;
  footerDisclaimer: string;
  footerDesignedBy: string;
  footerPublishedBy: string;
  footerBuyGame: string;
  statusLabels: {
    none: string;
    circle: string;
    star: string;
    wrong: string;
  };
}

export const UI_TEXT: Record<AppLang, UITextBundle> = {
  id: {
    howToPlayAria: 'Cara bermain JiNXO',
    boardColor: 'Warna papan',
    newGame: 'Main baru',
    phaseDone: '3 ronde selesai',
    phaseWrite: round => `Ronde ${round}: tulis 9 jawaban`,
    phaseScore: round => `Ronde ${round}: ketuk kotak untuk menilai`,
    roundQuestionAria: 'Topik ronde',
    langSwitchAria: 'Bahasa tampilan dan topik',
    promptEmpty: 'Belum ada topik. Acak topik untuk ronde ini.',
    promptFinished: 'Semua ronde selesai. Mulai permainan baru untuk bermain lagi.',
    randomQuestion: 'Acak topik',
    clueGridAria: 'Kotak jawaban',
    squareAria: (num, word) => `Kotak ${num}${word ? ': ' + word : ''}`,
    clueInputAria: num => `Jawaban ${num}`,
    writeCluePlaceholder: 'Tulis jawaban…',
    jinxStarBonus: 'Bonus bintang Jinx (+2 poin)',
    rowBingoTitle: (row, pts, done) =>
      done ? `Bingo baris ${row} (+${pts} poin)` : `Bonus Bingo baris ${row}: ${pts} poin`,
    colBingoTitle: (col, pts, done) =>
      done ? `Bingo kolom ${col} (+${pts} poin)` : `Bonus Bingo kolom ${col}: ${pts} poin`,
    scoreSheetAria: 'Papan skor',
    circles: 'Lingkaran',
    jinxStars: 'Bintang Jinx',
    bingoLines: 'Garis Bingo',
    roundScore: 'Skor ronde',
    lockClues: 'Kunci jawaban',
    saveRound: round => `Selesaikan ronde ${round}`,
    finishGame: 'Selesaikan game',
    gameComplete: 'Permainan selesai',
    roundLabel: round => `Ronde ${round}`,
    totalScore: 'Total skor',
    bingoToastTitle: count => (count > 1 ? `${count}x BINGO!` : 'BINGO!'),
    bingoRowLabel: row => `Baris ${row}`,
    bingoColLabel: col => `Kolom ${col}`,
    bingoPointsLabel: pts => `+${pts} poin`,
    squareTitle: num => (num ? `Kotak #${num}` : 'Status kotak'),
    closeAria: 'Tutup',
    noWordWritten: 'Belum ada jawaban',
    footerAria: 'Informasi aplikasi unofficial, kredit game, dan tautan pembelian',
    footerDisclaimer: 'Aplikasi pendamping unofficial. Tetap dukung game aslinya dengan membeli edisi resminya!',
    footerDesignedBy: 'Dirancang oleh',
    footerPublishedBy: 'Diterbitkan oleh',
    footerBuyGame: 'Beli JinxO di Tabletoys',
    statusLabels: {
      none: 'Kosong',
      circle: 'Lingkaran',
      star: 'Jinx',
      wrong: 'Salah',
    },
  },
  en: {
    howToPlayAria: 'How to play JiNXO',
    boardColor: 'Board color',
    newGame: 'New game',
    phaseDone: 'All 3 rounds complete',
    phaseWrite: round => `Round ${round}: write 9 answers`,
    phaseScore: round => `Round ${round}: tap squares to score`,
    roundQuestionAria: 'Round topic',
    langSwitchAria: 'Interface and topic language',
    promptEmpty: 'No topic drawn yet. Roll a random topic for this round.',
    promptFinished: 'All rounds finished. Start a new game to play again.',
    randomQuestion: 'Random topic',
    clueGridAria: 'Answer grid',
    squareAria: (num, word) => `Square ${num}${word ? ': ' + word : ''}`,
    clueInputAria: num => `Answer ${num}`,
    writeCluePlaceholder: 'Write answer…',
    jinxStarBonus: 'Jinx star bonus (+2 points)',
    rowBingoTitle: (row, pts, done) =>
      done ? `Row ${row} Bingo (+${pts} pts)` : `Row ${row} Bingo bonus: ${pts} pts`,
    colBingoTitle: (col, pts, done) =>
      done ? `Column ${col} Bingo (+${pts} pts)` : `Column ${col} Bingo bonus: ${pts} pts`,
    scoreSheetAria: 'Score sheet',
    circles: 'Circles',
    jinxStars: 'Jinx stars',
    bingoLines: 'Bingo lines',
    roundScore: 'Round score',
    lockClues: 'Lock answers',
    saveRound: round => `Finish round ${round}`,
    finishGame: 'Finish game',
    gameComplete: 'Game complete',
    roundLabel: round => `Round ${round}`,
    totalScore: 'Total score',
    bingoToastTitle: count => (count > 1 ? `${count}x BINGO!` : 'BINGO!'),
    bingoRowLabel: row => `Row ${row}`,
    bingoColLabel: col => `Column ${col}`,
    bingoPointsLabel: pts => `+${pts} ${pts === 1 ? 'pt' : 'pts'}`,
    squareTitle: num => (num ? `Square #${num}` : 'Square status'),
    closeAria: 'Close',
    noWordWritten: 'No answer written',
    footerAria: 'Unofficial app notice, game credits, and purchase link',
    footerDisclaimer: 'Unofficial companion app. Keep supporting the original game by getting the official edition!',
    footerDesignedBy: 'Designed by',
    footerPublishedBy: 'Published by',
    footerBuyGame: 'Buy JinxO at Tabletoys',
    statusLabels: {
      none: 'Empty',
      circle: 'Circle',
      star: 'Jinx',
      wrong: 'Wrong',
    },
  },
};

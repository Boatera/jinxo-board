import type { QuestionLang } from '../utils/questionGenerator';

export type AppLang = QuestionLang;

export interface UITextBundle {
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
  squareTitle: (num?: number) => string;
  closeAria: string;
  noWordWritten: string;
  statusLabels: {
    none: string;
    circle: string;
    star: string;
    wrong: string;
  };
}

export const UI_TEXT: Record<AppLang, UITextBundle> = {
  id: {
    boardColor: 'Warna papan',
    newGame: 'Main baru',
    phaseDone: '3 ronde selesai',
    phaseWrite: round => `Ronde ${round}: tulis 9 jawaban`,
    phaseScore: round => `Ronde ${round}: ketuk kotak untuk menilai`,
    roundQuestionAria: 'Pertanyaan ronde',
    langSwitchAria: 'Bahasa tampilan dan pertanyaan',
    promptEmpty: 'Belum ada pertanyaan. Acak pertanyaan untuk ronde ini.',
    promptFinished: 'Semua ronde selesai. Mulai permainan baru untuk bermain lagi.',
    randomQuestion: 'Acak pertanyaan',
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
    saveRound: round => `Simpan ronde ${round}`,
    finishGame: 'Selesaikan game',
    gameComplete: 'Permainan selesai',
    roundLabel: round => `Ronde ${round}`,
    totalScore: 'Total skor',
    squareTitle: num => (num ? `Kotak #${num}` : 'Status kotak'),
    closeAria: 'Tutup',
    noWordWritten: 'Belum ada jawaban',
    statusLabels: {
      none: 'Kosong',
      circle: 'Lingkaran',
      star: 'Jinx',
      wrong: 'Salah',
    },
  },
  en: {
    boardColor: 'Board color',
    newGame: 'New game',
    phaseDone: 'All 3 rounds complete',
    phaseWrite: round => `Round ${round}: write 9 clues`,
    phaseScore: round => `Round ${round}: tap squares to score`,
    roundQuestionAria: 'Round question',
    langSwitchAria: 'Interface and question language',
    promptEmpty: 'No question drawn yet. Roll a random question for this round.',
    promptFinished: 'All rounds finished. Start a new game to play again.',
    randomQuestion: 'Random question',
    clueGridAria: 'Clue grid',
    squareAria: (num, word) => `Square ${num}${word ? ': ' + word : ''}`,
    clueInputAria: num => `Clue ${num}`,
    writeCluePlaceholder: 'Write clue…',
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
    lockClues: 'Lock clues',
    saveRound: round => `Save round ${round}`,
    finishGame: 'Finish game',
    gameComplete: 'Game complete',
    roundLabel: round => `Round ${round}`,
    totalScore: 'Total score',
    squareTitle: num => (num ? `Square #${num}` : 'Square status'),
    closeAria: 'Close',
    noWordWritten: 'No word written',
    statusLabels: {
      none: 'Empty',
      circle: 'Circle',
      star: 'Jinx',
      wrong: 'Wrong',
    },
  },
};

<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue';
import { Star, RotateCcw, Check, Trophy, Move, Lock, Palette, Flag, Dices, HelpCircle, ShoppingBag, ExternalLink } from 'lucide-vue-next';
import ConfirmModal from './ConfirmModal.vue';
import ColorSelectModal from './ColorSelectModal.vue';
import StatusSelectModal, { type CellStatus } from './StatusSelectModal.vue';
import HowToPlayModal from './HowToPlayModal.vue';
import { THEMES, type ThemeOption } from '../config/themes';
import { getModalConfigs } from '../config/modals';
import { UI_TEXT } from '../config/i18n';
import { generateRandomQuestion, translateQuestion, type QuestionLang } from '../utils/questionGenerator';

const STORAGE_KEY = 'jinxo_board_state';
const INITIAL_WORDS = Array(9).fill('');

const currentThemeId = ref<string>('purple');
const currentTheme = computed(() => {
  return THEMES.find(t => t.id === currentThemeId.value) || THEMES[2]; // Default to Purple
});

const words = ref<string[]>([...INITIAL_WORDS]);
const marks = ref<('none' | 'correct' | 'wrong')[]>(Array(9).fill('none'));
const stars = ref<boolean[]>(Array(9).fill(false));

// Answer lock state: when false, word inputs are editable but marking is disabled
const isSubmitted = ref<boolean>(false);

// Game Over state: when activeRound >= 3 (after Round 3 is recorded)
const isGameOver = computed(() => activeRound.value >= 3);

// Row point values top-to-bottom: Row 1 = 3, Row 2 = 2, Row 3 = 1
const rowPoints = [3, 2, 1];
// Col point values left-to-right: Col 1 = 1, Col 2 = 2, Col 3 = 3
const colPoints = [1, 2, 3];

// Base values: Circle = 1 pt per card, Star = +2 extra pts
const circleBonus = 1;
const starBonus = 2;

const rounds = ref<(number | null)[]>([null, null, null]);
const activeRound = ref<number>(0);

const currentQuestion = ref<string>('');
const questionLang = ref<QuestionLang>('id');

// Modal state
const showResetModal = ref(false);
const showNextRoundModal = ref(false);
const showSubmitModal = ref(false);
const showColorSelectModal = ref(false);
const showHowToPlayModal = ref(false);
const selectedCellIndex = ref<number | null>(null);

interface BingoToastItem {
  type: 'row' | 'col';
  index: number;
  pts: number;
}

const bingoToast = ref<{ id: number; items: BingoToastItem[] } | null>(null);
let bingoToastTimer: ReturnType<typeof setTimeout> | null = null;
let bingoToastCounter = 0;

// Load persisted state on component mount
onMounted(() => {
  const savedData = localStorage.getItem(STORAGE_KEY);
  if (savedData) {
    try {
      const parsed = JSON.parse(savedData);
      if (parsed.words) words.value = parsed.words;
      if (parsed.marks) marks.value = parsed.marks;
      if (parsed.stars) stars.value = parsed.stars;
      if (parsed.isSubmitted !== undefined) isSubmitted.value = parsed.isSubmitted;
      if (parsed.rounds) rounds.value = parsed.rounds;
      if (parsed.activeRound !== undefined) activeRound.value = parsed.activeRound;
      if (parsed.currentThemeId) currentThemeId.value = parsed.currentThemeId;
      if (parsed.questionLang === 'id' || parsed.questionLang === 'en') {
        questionLang.value = parsed.questionLang;
      }
      if (typeof parsed.currentQuestion === 'string' && (parsed.activeRound ?? 0) < 3) {
        currentQuestion.value = parsed.currentQuestion;
      }
      showColorSelectModal.value = false;
    } catch {
      showColorSelectModal.value = true;
    }
  } else {
    showColorSelectModal.value = true;
  }
});

// Watch state changes and save to localStorage
watch(
  [words, marks, stars, isSubmitted, rounds, activeRound, currentThemeId, currentQuestion, questionLang],
  () => {
    const payload = {
      words: words.value,
      marks: marks.value,
      stars: stars.value,
      isSubmitted: isSubmitted.value,
      rounds: rounds.value,
      activeRound: activeRound.value,
      currentThemeId: currentThemeId.value,
      currentQuestion: currentQuestion.value,
      questionLang: questionLang.value,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  },
  { deep: true }
);

watch(
  questionLang,
  lang => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
  },
  { immediate: true }
);

const t = computed(() => UI_TEXT[questionLang.value]);
const modalConfigs = computed(() => getModalConfigs(questionLang.value));

const completedRows = computed(() =>
  [0, 1, 2].map(r => [0, 1, 2].every(c => marks.value[r * 3 + c] === 'correct'))
);

const completedCols = computed(() =>
  [0, 1, 2].map(c => [0, 1, 2].every(r => marks.value[r * 3 + c] === 'correct'))
);

const totals = computed(() => {
  let cTotal = 0;
  let sTotal = 0;
  let bTotal = 0;

  for (let i = 0; i < 9; i++) {
    if (marks.value[i] !== 'correct') continue;
    cTotal += circleBonus;
    if (stars.value[i]) {
      sTotal += starBonus;
    }
  }

  for (let r = 0; r < 3; r++) {
    if (completedRows.value[r]) {
      bTotal += rowPoints[r];
    }
  }

  for (let c = 0; c < 3; c++) {
    if (completedCols.value[c]) {
      bTotal += colPoints[c];
    }
  }

  return {
    circleTotal: cTotal,
    starTotal: sTotal,
    bingoTotal: bTotal,
    live: cTotal + sTotal + bTotal,
  };
});

const finalScore = computed(() => {
  return rounds.value.reduce((sum: number, r) => sum + (r || 0), 0);
});

const phaseSummary = computed(() => {
  if (isGameOver.value) return t.value.phaseDone;
  if (!isSubmitted.value) return t.value.phaseWrite(activeRound.value + 1);
  return t.value.phaseScore(activeRound.value + 1);
});

const nextRoundModalConfig = computed(() =>
  modalConfigs.value.nextRound(activeRound.value + 1, totals.value.live)
);

const bingoToastDisplay = computed(() => {
  if (!bingoToast.value) return null;
  const items = bingoToast.value.items;
  const totalPts = items.reduce((sum, item) => sum + item.pts, 0);
  const lines = items
    .map(item =>
      item.type === 'row'
        ? t.value.bingoRowLabel(item.index + 1)
        : t.value.bingoColLabel(item.index + 1)
    )
    .join(' & ');
  return {
    id: bingoToast.value.id,
    title: t.value.bingoToastTitle(items.length),
    detail: `${lines} • ${t.value.bingoPointsLabel(totalPts)}`,
  };
});

function clearBingoToast() {
  if (bingoToastTimer !== null) {
    clearTimeout(bingoToastTimer);
    bingoToastTimer = null;
  }
  bingoToast.value = null;
}

function showBingoToast(items: BingoToastItem[]) {
  if (items.length === 0) return;
  if (bingoToastTimer !== null) {
    clearTimeout(bingoToastTimer);
  }
  bingoToastCounter += 1;
  bingoToast.value = { id: bingoToastCounter, items };
  bingoToastTimer = setTimeout(() => {
    bingoToast.value = null;
    bingoToastTimer = null;
  }, 2600);
}

onUnmounted(() => {
  clearBingoToast();
});

function openStatusModal(index: number) {
  if (isGameOver.value || !isSubmitted.value) return;
  selectedCellIndex.value = index;
}

function getCellStatus(index: number): CellStatus {
  if (marks.value[index] === 'correct') {
    return stars.value[index] ? 'star' : 'circle';
  }
  if (marks.value[index] === 'wrong') {
    return 'wrong';
  }
  return 'none';
}

function applyCellStatus(status: CellStatus) {
  const i = selectedCellIndex.value;
  if (i === null || isGameOver.value || !isSubmitted.value) {
    selectedCellIndex.value = null;
    return;
  }

  const prevRows = [...completedRows.value];
  const prevCols = [...completedCols.value];

  if (status === 'none') {
    marks.value[i] = 'none';
    stars.value[i] = false;
  } else if (status === 'circle') {
    marks.value[i] = 'correct';
    stars.value[i] = false;
  } else if (status === 'star') {
    marks.value[i] = 'correct';
    stars.value[i] = true;
  } else if (status === 'wrong') {
    marks.value[i] = 'wrong';
    stars.value[i] = false;
  }

  selectedCellIndex.value = null;

  const newBingos: BingoToastItem[] = [];
  completedRows.value.forEach((done, r) => {
    if (done && !prevRows[r]) {
      newBingos.push({ type: 'row', index: r, pts: rowPoints[r] });
    }
  });
  completedCols.value.forEach((done, c) => {
    if (done && !prevCols[c]) {
      newBingos.push({ type: 'col', index: c, pts: colPoints[c] });
    }
  });

  if (newBingos.length > 0) {
    showBingoToast(newBingos);
  }
}

function resetQuestion() {
  currentQuestion.value = '';
}

function handleGenerateQuestion() {
  if (isGameOver.value) return;
  currentQuestion.value = generateRandomQuestion(questionLang.value, currentQuestion.value);
}

function setQuestionLang(lang: QuestionLang) {
  if (questionLang.value === lang) return;
  questionLang.value = lang;
  if (currentQuestion.value) {
    currentQuestion.value = translateQuestion(currentQuestion.value, lang);
  }
}

function promptSubmit() {
  if (isGameOver.value || isSubmitted.value) return;
  showSubmitModal.value = true;
}

function confirmSubmit() {
  showSubmitModal.value = false;
  isSubmitted.value = true;
}

function promptRecordRound() {
  if (isGameOver.value || !isSubmitted.value) return;
  showNextRoundModal.value = true;
}

function confirmRecordRound() {
  showNextRoundModal.value = false;
  selectedCellIndex.value = null;
  clearBingoToast();
  if (isGameOver.value) return;

  rounds.value[activeRound.value] = totals.value.live;
  activeRound.value = activeRound.value + 1;
  resetQuestion();

  if (activeRound.value >= 3) {
    isSubmitted.value = true;
  } else {
    words.value = Array(9).fill('');
    marks.value = Array(9).fill('none');
    stars.value = Array(9).fill(false);
    isSubmitted.value = false;
  }
}

function promptReset() {
  showResetModal.value = true;
}

function confirmReset() {
  showResetModal.value = false;
  selectedCellIndex.value = null;
  clearBingoToast();
  localStorage.removeItem(STORAGE_KEY);
  words.value = Array(9).fill('');
  marks.value = Array(9).fill('none');
  stars.value = Array(9).fill(false);
  rounds.value = [null, null, null];
  activeRound.value = 0;
  isSubmitted.value = false;
  resetQuestion();
  showColorSelectModal.value = true;
}

function selectTheme(theme: ThemeOption) {
  currentThemeId.value = theme.id;
}

function confirmTheme() {
  showColorSelectModal.value = false;
}
</script>

<template>
  <div class="app-container">
    <!-- Floating Top Bingo Notification -->
    <transition name="bingo-toast" mode="out-in">
      <div
        v-if="bingoToastDisplay"
        :key="bingoToastDisplay.id"
        class="bingo-toast"
        role="status"
        aria-live="polite"
      >
        <span class="bingo-toast-badge" aria-hidden="true">
          <Trophy :size="16" color="#FFFDF9" />
        </span>
        <span class="bingo-toast-copy">
          <strong class="bingo-toast-title">{{ bingoToastDisplay.title }}</strong>
          <span class="bingo-toast-detail">{{ bingoToastDisplay.detail }}</span>
        </span>
      </div>
    </transition>

    <main
      class="card-wrapper"
      :style="{
        backgroundColor: currentTheme.surface,
        backgroundImage: `radial-gradient(${currentTheme.dots} 2px, transparent 2px)`,
        boxShadow: `inset 0 0 0 3px ${currentTheme.trim}, var(--shadow-board)`,
        '--chip-bg': currentTheme.chipBg,
        '--chip-hover-bg': currentTheme.chipHoverBg,
        '--header-ink': currentTheme.headerInk,
      }"
    >
      <!-- Die-Cut Board Header -->
      <header class="card-header">
        <div class="brand-cluster">
          <h1 class="brand-badge" aria-label="JinxO">
            <span class="brand-jinx">Jinx</span><span class="brand-o">O</span>
          </h1>
          <span class="phase-pill">{{ phaseSummary }}</span>
        </div>

        <div class="header-actions">
          <button
            type="button"
            class="header-chip-btn"
            @click="showColorSelectModal = true"
          >
            <Palette :size="15" />
            <span>{{ t.boardColor }}</span>
          </button>
          <button
            type="button"
            class="header-chip-btn"
            @click="promptReset"
          >
            <RotateCcw :size="15" />
            <span>{{ t.newGame }}</span>
          </button>
        </div>
      </header>

      <!-- Round Question Prompt Card -->
      <section
        class="prompt-card"
        :class="{ 'has-question': Boolean(currentQuestion) }"
        :aria-label="t.roundQuestionAria"
      >
        <div class="prompt-content" aria-live="polite">
          <p v-if="currentQuestion" class="prompt-question-text">
            {{ currentQuestion }}
          </p>
          <p v-else class="prompt-empty-text">
            {{ isGameOver ? t.promptFinished : t.promptEmpty }}
          </p>
        </div>

        <div class="prompt-controls">
          <div class="lang-switch" role="group" :aria-label="t.langSwitchAria">
            <button
              type="button"
              class="lang-btn"
              :class="{ 'is-active': questionLang === 'id' }"
              :aria-pressed="questionLang === 'id'"
              @click="setQuestionLang('id')"
            >
              ID
            </button>
            <button
              type="button"
              class="lang-btn"
              :class="{ 'is-active': questionLang === 'en' }"
              :aria-pressed="questionLang === 'en'"
              @click="setQuestionLang('en')"
            >
              EN
            </button>
          </div>

          <button
            type="button"
            class="prompt-btn"
            :disabled="isGameOver"
            @click="handleGenerateQuestion"
          >
            <Dices :size="17" />
            <span>{{ t.randomQuestion }}</span>
          </button>
        </div>
      </section>

      <!-- Main Board & Clipped Score Sheet -->
      <div class="card-body">
        <!-- 3x3 Dry-Erase Grid + Row/Column Bingo Pins -->
        <section class="board-main-area" :aria-label="t.clueGridAria">
          <div class="grid-layout">
            <div v-for="r in [0, 1, 2]" :key="r" class="grid-row">
              <div v-for="c in [0, 1, 2]" :key="c" class="cell-container">
                <button
                  type="button"
                  class="word-card-btn"
                  :class="[
                    marks[r * 3 + c] === 'correct'
                      ? 'card-correct'
                      : marks[r * 3 + c] === 'wrong'
                        ? 'card-wrong'
                        : 'card-none',
                    {
                      'card-editable': !isSubmitted && !isGameOver,
                      'card-clickable': isSubmitted && !isGameOver,
                    }
                  ]"
                  :aria-label="t.squareAria(r * 3 + c + 1, words[r * 3 + c].trim())"
                  @click="openStatusModal(r * 3 + c)"
                >
                  <!-- Dry-erase Circle SVG -->
                  <svg
                    v-if="marks[r * 3 + c] === 'correct'"
                    viewBox="0 0 200 100"
                    class="overlay-svg"
                    aria-hidden="true"
                  >
                    <ellipse
                      cx="100"
                      cy="50"
                      rx="86"
                      ry="41"
                      fill="none"
                      stroke="#1CA672"
                      stroke-width="7.5"
                      stroke-linecap="round"
                    />
                  </svg>

                  <!-- Dry-erase Cross SVG -->
                  <svg
                    v-if="marks[r * 3 + c] === 'wrong'"
                    viewBox="0 0 200 100"
                    class="overlay-svg"
                    aria-hidden="true"
                  >
                    <line
                      x1="18"
                      y1="14"
                      x2="182"
                      y2="86"
                      stroke="#DF3B43"
                      stroke-width="7.5"
                      stroke-linecap="round"
                    />
                    <line
                      x1="182"
                      y1="16"
                      x2="18"
                      y2="84"
                      stroke="#DF3B43"
                      stroke-width="7.5"
                      stroke-linecap="round"
                    />
                  </svg>

                  <!-- Typing Phase: Dry-Erase Marker Textarea -->
                  <textarea
                    v-if="!isSubmitted && !isGameOver"
                    v-model="words[r * 3 + c]"
                    :placeholder="t.writeCluePlaceholder"
                    rows="2"
                    class="word-input"
                    :aria-label="t.clueInputAria(r * 3 + c + 1)"
                  />
                  <!-- Locked / Marking Phase: Rendered Clue -->
                  <div v-else class="submitted-word-display">
                    {{ words[r * 3 + c] }}
                  </div>
                </button>

                <!-- Jinx Star Stamp Badge -->
                <div
                  v-if="stars[r * 3 + c]"
                  class="star-badge"
                  :aria-label="t.jinxStarBonus"
                  :title="t.jinxStarBonus"
                >
                  <Star :size="15" fill="#231433" color="#231433" />
                </div>
              </div>

              <!-- Row Bingo Pin (highlights in Sync Gold when row has 3 circles) -->
              <div class="row-pill-wrapper">
                <div
                  class="point-pill"
                  :class="{ 'pin-complete': completedRows[r] }"
                  :title="t.rowBingoTitle(r + 1, rowPoints[r], completedRows[r])"
                >
                  {{ rowPoints[r] }}
                </div>
              </div>
            </div>
          </div>

          <!-- Column Bingo Pins (1, 2, 3) -->
          <div class="col-points-grid">
            <div v-for="(val, c) in colPoints" :key="c" class="col-pill-wrapper">
              <div
                class="point-pill"
                :class="{ 'pin-complete': completedCols[c] }"
                :title="t.colBingoTitle(c + 1, val, completedCols[c])"
              >
                {{ val }}
              </div>
            </div>
            <div class="col-pill-spacer" aria-hidden="true" />
          </div>
        </section>

        <!-- Clipped Paper Score Pad -->
        <aside class="sidebar-scoring" :aria-label="t.scoreSheetAria">
          <div class="score-breakdown">
            <div class="score-row">
              <span class="score-label-group">
                <span class="icon-stamp stamp-circle" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="7.5" fill="none" stroke="#FFFDF9" stroke-width="3.2" />
                  </svg>
                </span>
                <span class="score-name">{{ t.circles }}</span>
              </span>
              <span class="score-box">{{ totals.circleTotal }}</span>
            </div>

            <div class="score-row">
              <span class="score-label-group">
                <span class="icon-stamp stamp-star" aria-hidden="true">
                  <Star :size="13" color="#231433" fill="#231433" />
                </span>
                <span class="score-name">{{ t.jinxStars }}</span>
              </span>
              <span class="score-box">{{ totals.starTotal }}</span>
            </div>

            <div class="score-row">
              <span class="score-label-group">
                <span class="icon-stamp stamp-bingo" aria-hidden="true">
                  <Move :size="13" color="#FFFDF9" />
                </span>
                <span class="score-name">{{ t.bingoLines }}</span>
              </span>
              <span class="score-box">{{ totals.bingoTotal }}</span>
            </div>
          </div>

          <div class="pad-rule" />

          <div class="round-tally-card">
            <span class="tally-label">{{ t.roundScore }}</span>
            <span class="live-score-box">{{ totals.live }}</span>
          </div>

          <!-- Primary Round Action -->
          <button
            v-if="!isSubmitted && !isGameOver"
            type="button"
            class="action-btn submit-btn"
            @click="promptSubmit"
          >
            <Lock :size="15" />
            <span>{{ t.lockClues }}</span>
          </button>

          <button
            v-else-if="!isGameOver"
            type="button"
            class="action-btn record-btn"
            @click="promptRecordRound"
          >
            <Check :size="16" />
            <span>{{ activeRound === 2 ? t.finishGame : t.saveRound(activeRound + 1) }}</span>
          </button>

          <div v-else class="action-btn game-over-badge">
            <Flag :size="15" />
            <span>{{ t.gameComplete }}</span>
          </div>

          <!-- 3-Round Ledger -->
          <div class="rounds-history">
            <div
              v-for="r in [0, 1, 2]"
              :key="r"
              class="round-history-item"
              :class="{
                'round-recorded': rounds[r] !== null,
                'round-current': r === activeRound && !isGameOver,
              }"
            >
              <span class="round-label">{{ t.roundLabel(r + 1) }}</span>
              <span class="round-val">{{ rounds[r] !== null ? rounds[r] : '–' }}</span>
            </div>
          </div>

          <div class="final-score-card">
            <span class="final-label">
              <Trophy :size="14" />
              <span>{{ t.totalScore }}</span>
            </span>
            <span class="final-score-val">{{ finalScore }}</span>
          </div>
        </aside>
      </div>
    </main>

    <footer class="app-footer" :aria-label="t.footerAria">
      <div class="footer-info">
        <div class="footer-notice">
          <p class="footer-disclaimer">{{ t.footerDisclaimer }}</p>
        </div>

        <p class="footer-credits">
          <span>
            {{ t.footerDesignedBy }} <strong>Martin Ang</strong>
          </span>
          <span class="footer-sep" aria-hidden="true">•</span>
          <span>
            {{ t.footerPublishedBy }} <strong>Tabletoys</strong>
          </span>
        </p>
      </div>

      <a
        href="https://tabletoys.id/store/detail/1004"
        target="_blank"
        rel="noopener noreferrer"
        class="footer-buy-link"
      >
        <ShoppingBag :size="15" aria-hidden="true" />
        <span>{{ t.footerBuyGame }}</span>
        <ExternalLink :size="14" aria-hidden="true" />
      </a>
    </footer>

    <!-- Cell Answer & Status Selection Modal -->
    <StatusSelectModal
      :is-open="selectedCellIndex !== null"
      :word="selectedCellIndex !== null ? words[selectedCellIndex] : ''"
      :current-status="selectedCellIndex !== null ? getCellStatus(selectedCellIndex) : 'none'"
      :cell-number="selectedCellIndex !== null ? selectedCellIndex + 1 : undefined"
      :lang="questionLang"
      @select="applyCellStatus"
      @close="selectedCellIndex = null"
    />

    <!-- Board Color Selection Modal -->
    <ColorSelectModal
      :is-open="showColorSelectModal"
      :selected-theme-id="currentThemeId"
      :lang="questionLang"
      @select="selectTheme"
      @confirm="confirmTheme"
      @close="showColorSelectModal = false"
    />

    <!-- How to Play Modal -->
    <HowToPlayModal
      :is-open="showHowToPlayModal"
      :lang="questionLang"
      @close="showHowToPlayModal = false"
    />

    <!-- Floating Bottom-Right Help Button -->
    <button
      type="button"
      class="how-to-play-fab"
      :aria-label="t.howToPlayAria"
      :title="t.howToPlayAria"
      :aria-expanded="showHowToPlayModal"
      @click="showHowToPlayModal = true"
    >
      <HelpCircle :size="24" :stroke-width="2.4" aria-hidden="true" />
    </button>

    <!-- Confirmation Modals -->
    <ConfirmModal
      :is-open="showSubmitModal"
      :title="modalConfigs.submit.title"
      :message="modalConfigs.submit.message"
      :confirm-text="modalConfigs.submit.confirmText"
      :cancel-text="modalConfigs.submit.cancelText"
      :icon="modalConfigs.submit.icon"
      :variant="modalConfigs.submit.variant"
      @confirm="confirmSubmit"
      @cancel="showSubmitModal = false"
    />

    <ConfirmModal
      :is-open="showResetModal"
      :title="modalConfigs.reset.title"
      :message="modalConfigs.reset.message"
      :confirm-text="modalConfigs.reset.confirmText"
      :cancel-text="modalConfigs.reset.cancelText"
      :icon="modalConfigs.reset.icon"
      :variant="modalConfigs.reset.variant"
      @confirm="confirmReset"
      @cancel="showResetModal = false"
    />

    <ConfirmModal
      :is-open="showNextRoundModal"
      :title="nextRoundModalConfig.title"
      :message="nextRoundModalConfig.message"
      :confirm-text="nextRoundModalConfig.confirmText"
      :cancel-text="nextRoundModalConfig.cancelText"
      :icon="nextRoundModalConfig.icon"
      :variant="nextRoundModalConfig.variant"
      @confirm="confirmRecordRound"
      @cancel="showNextRoundModal = false"
    />
  </div>
</template>

<style lang="scss" scoped>
.app-container {
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 1rem 1rem 5rem;
  font-family: var(--font-board);

  @media (min-width: 640px) {
    gap: 1.25rem;
    padding: 1.5rem 1.5rem 5.25rem;
  }
}

.card-wrapper {
  position: relative;
  width: 100%;
  max-width: 56rem;
  border-radius: 26px;
  padding: 1.15rem;
  border: 4px solid var(--ink);
  background-size: 16px 16px;
  transition: background-color 0.25s ease;

  @media (min-width: 640px) {
    padding: 1.5rem;
  }
}

/* Header & Pop-Art JiNXO Nameplate */
.card-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1.15rem;
}

.brand-cluster {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}

.brand-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.15rem;
  padding: 0.2rem 0.65rem;
  border-radius: 12px;
  background: var(--magenta);
  border: 2.5px solid var(--ink);
  box-shadow: 3px 3px 0 var(--ink);
  transform: rotate(-1.5deg);
  font-family: var(--font-board);
  font-weight: 800;
  font-size: clamp(1.35rem, 2.8vw, 1.8rem);
  line-height: 1.05;
  letter-spacing: -0.02em;
  user-select: none;
}

.brand-jinx {
  color: var(--gold);
  text-shadow: 1.5px 1.5px 0 var(--ink);
}

.brand-o {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.35em;
  height: 1.15em;
  margin-left: 0.1rem;
  border-radius: 8px;
  background: var(--whiteboard);
  color: var(--magenta);
  border: 2px solid var(--ink);
}

.phase-pill {
  display: inline-flex;
  align-items: center;
  padding: 0.35rem 0.75rem;
  border-radius: 9999px;
  background: var(--paper);
  color: var(--ink);
  border: 2px solid var(--ink);
  font-size: 0.875rem;
  font-weight: 700;
  line-height: 1.2;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.header-chip-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  border-radius: 9999px;
  padding: 0.425rem 0.85rem;
  color: var(--header-ink);
  background: var(--chip-bg);
  border: 2px solid var(--ink);
  font-size: 0.875rem;
  font-weight: 700;
  box-shadow: 2px 2px 0 var(--ink);
  transition: background-color 0.15s ease, transform 0.1s ease, box-shadow 0.1s ease;

  &:hover {
    background: var(--chip-hover-bg);
  }

  &:active {
    transform: translate(2px, 2px);
    box-shadow: 0 0 0 var(--ink);
  }
}

/* Round Question Prompt Card */
.prompt-card {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 1.15rem;
  padding: 0.85rem 1rem;
  border-radius: 16px;
  background: var(--paper);
  border: 3px solid var(--ink);
  box-shadow: 4px 4px 0 rgba(35, 20, 51, 0.35);

  @media (min-width: 640px) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.85rem 1.1rem;
  }

  &.has-question {
    background: var(--whiteboard);
    box-shadow: inset 6px 0 0 var(--magenta), 4px 4px 0 rgba(35, 20, 51, 0.35);
  }
}

.prompt-content {
  flex: 1;
  min-width: 0;
}

.prompt-question-text {
  font-family: var(--font-board);
  font-weight: 800;
  font-size: clamp(1.02rem, 1.7vw, 1.2rem);
  line-height: 1.3;
  color: var(--ink);
  max-width: 65ch;
  margin: 0;
}

.prompt-empty-text {
  font-family: var(--font-board);
  font-weight: 600;
  font-size: 0.95rem;
  line-height: 1.35;
  color: var(--ink-soft);
  max-width: 65ch;
  margin: 0;
}

.prompt-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
}

.lang-switch {
  display: inline-flex;
  align-items: center;
  height: 2.55rem;
  padding: 3px;
  border-radius: 12px;
  background: var(--paper-muted);
  border: 2px solid var(--ink);
  flex-shrink: 0;
}

.lang-btn {
  height: 100%;
  padding: 0 0.6rem;
  border-radius: 8px;
  font-family: var(--font-board);
  font-weight: 800;
  font-size: 0.8125rem;
  color: var(--ink-soft);
  transition: background-color 0.14s ease, color 0.14s ease;

  &:hover:not(.is-active) {
    color: var(--ink);
  }

  &.is-active {
    background: var(--gold);
    color: var(--ink);
    box-shadow: inset 0 0 0 1.5px var(--ink);
  }
}

.prompt-btn {
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  height: 2.55rem;
  padding: 0 1rem;
  border-radius: 12px;
  background: var(--magenta);
  color: #FFFDF9;
  border: 2px solid var(--ink);
  font-family: var(--font-board);
  font-weight: 800;
  font-size: 0.9rem;
  white-space: nowrap;
  flex-shrink: 0;
  box-shadow: var(--shadow-btn);
  transition: transform 0.1s ease, box-shadow 0.1s ease, background-color 0.15s ease;

  @media (min-width: 640px) {
    flex: 0 0 auto;
  }

  &:hover:not(:disabled) {
    transform: translate(-1px, -1px);
    box-shadow: 4px 4px 0 var(--ink);
  }

  &:active:not(:disabled) {
    transform: translate(2px, 2px);
    box-shadow: 1px 1px 0 var(--ink);
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
    box-shadow: none;
  }
}

/* Main Board + Score Pad Split */
.card-body {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;

  @media (min-width: 960px) {
    flex-direction: row;
    align-items: flex-start;
  }
}

.board-main-area {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.grid-layout {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  @media (min-width: 640px) {
    gap: 0.9rem;
  }
}

.grid-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr)) auto;
  align-items: center;
  gap: 0.65rem;

  @media (min-width: 640px) {
    gap: 0.9rem;
  }
}

.cell-container {
  position: relative;
  width: 100%;
}

.word-card-btn {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  border: 2.5px solid var(--ink);
  background: var(--whiteboard);
  cursor: default;
  overflow: hidden;
  transition: background-color 0.15s ease, transform 0.1s ease, box-shadow 0.1s ease;

  &.card-editable:focus-within {
    outline: 3px solid var(--magenta);
    outline-offset: 2px;
  }

  &.card-clickable {
    cursor: pointer;
    box-shadow: 3px 3px 0 rgba(35, 20, 51, 0.35);

    &:hover {
      border-color: var(--ink);
      transform: translate(-1px, -1px);
      box-shadow: 4px 4px 0 var(--ink);
    }

    &:active {
      transform: translate(2px, 2px);
      box-shadow: 1px 1px 0 var(--ink);
    }
  }
}

.card-none {
  background: var(--whiteboard);
  box-shadow: inset 0 2px 0 rgba(35, 20, 51, 0.06);
}

.card-correct {
  background: var(--green-tint);
  box-shadow: inset 0 0 0 2.5px var(--green);
}

.card-wrong {
  background: var(--red-tint);
  box-shadow: inset 0 0 0 2.5px var(--red);
}

.overlay-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.word-input {
  position: relative;
  z-index: 10;
  width: 100%;
  height: 100%;
  max-height: 85%;
  background: transparent;
  text-align: center;
  outline: none;
  border: none;
  resize: none;
  font-family: var(--font-marker);
  font-weight: 700;
  font-size: 16px;
  line-height: 1.25;
  color: var(--ink);

  scrollbar-width: thin;
  scrollbar-color: rgba(35, 20, 51, 0.2) transparent;

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(35, 20, 51, 0.2);
    border-radius: 4px;
  }

  &::placeholder {
    color: #9A8EAD;
    font-weight: 600;
  }
}

.submitted-word-display {
  position: relative;
  z-index: 10;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-family: var(--font-marker);
  font-weight: 700;
  font-size: clamp(13px, 1.55vw, 17px);
  line-height: 1.22;
  color: var(--ink);
  word-break: break-word;
  overflow-wrap: break-word;
  overflow-y: auto;
  padding: 0.25rem;
  user-select: none;

  scrollbar-width: thin;
  scrollbar-color: rgba(35, 20, 51, 0.2) transparent;

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(35, 20, 51, 0.2);
    border-radius: 4px;
  }
}

.star-badge {
  position: absolute;
  top: -0.45rem;
  right: -0.45rem;
  width: 2rem;
  height: 2rem;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--gold);
  border: 2px solid var(--ink);
  box-shadow: 2px 2px 0 var(--ink);
  pointer-events: none;
  z-index: 15;
}

/* Row & Column Bingo Pins */
.row-pill-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
}

.col-points-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr)) auto;
  gap: 0.65rem;
  margin-top: 0.75rem;

  @media (min-width: 640px) {
    gap: 0.9rem;
  }
}

.col-pill-wrapper {
  display: flex;
  justify-content: center;
}

.col-pill-spacer {
  width: 2.25rem;

  @media (min-width: 640px) {
    width: 2.65rem;
  }
}

.point-pill {
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-board);
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  font-size: 1rem;
  background: var(--paper);
  color: var(--ink);
  border: 2.5px solid var(--ink);
  user-select: none;
  transition: background-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;

  @media (min-width: 640px) {
    width: 2.65rem;
    height: 2.65rem;
    font-size: 1.1rem;
  }

  &.pin-complete {
    background: var(--gold);
    box-shadow: 2.5px 2.5px 0 var(--ink);
    transform: translate(-1px, -1px);
  }
}

/* Clipped Paper Score Sheet */
.sidebar-scoring {
  width: 100%;
  border-radius: 18px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  background: var(--paper);
  color: var(--ink);
  border: 3px solid var(--ink);
  box-shadow: 4px 4px 0 rgba(35, 20, 51, 0.35);

  @media (min-width: 960px) {
    width: 15.5rem;
    flex-shrink: 0;
  }
}

.score-breakdown {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.score-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.score-label-group {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.icon-stamp {
  width: 1.75rem;
  height: 1.75rem;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--ink);
  flex-shrink: 0;

  &.stamp-circle {
    background: var(--green);
  }

  &.stamp-star {
    background: var(--gold);
  }

  &.stamp-bingo {
    background: var(--magenta);
  }
}

.score-name {
  font-size: 0.9375rem;
  font-weight: 700;
  color: var(--ink);
}

.score-box {
  min-width: 2.75rem;
  height: 2rem;
  padding: 0 0.5rem;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--whiteboard);
  border: 2px solid var(--ink);
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  font-size: 1.05rem;
  color: var(--ink);
}

.pad-rule {
  height: 2px;
  width: 100%;
  background: rgba(35, 20, 51, 0.16);
}

.round-tally-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.5rem 0.75rem;
  border-radius: 12px;
  background: var(--whiteboard);
  border: 2px solid var(--ink);
}

.tally-label {
  font-size: 0.9375rem;
  font-weight: 700;
  color: var(--ink-soft);
}

.live-score-box {
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  font-size: 1.6rem;
  line-height: 1.1;
  color: var(--ink);
}

.action-btn {
  height: 2.75rem;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  border-radius: 12px;
  padding: 0 1rem;
  font-weight: 800;
  font-size: 0.9375rem;
  border: 2.5px solid var(--ink);
  box-shadow: var(--shadow-btn);
  transition: transform 0.1s ease, box-shadow 0.1s ease, background-color 0.15s ease;

  &:hover:not(:disabled) {
    transform: translate(-1px, -1px);
    box-shadow: 4px 4px 0 var(--ink);
  }

  &:active:not(:disabled) {
    transform: translate(2px, 2px);
    box-shadow: 1px 1px 0 var(--ink);
  }
}

.submit-btn {
  background: var(--gold);
  color: var(--ink);
}

.record-btn {
  background: var(--magenta);
  color: #FFFDF9;
}

.game-over-badge {
  background: var(--paper-muted);
  color: var(--ink);
  box-shadow: none;
  cursor: default;

  &:hover {
    transform: none;
    box-shadow: none;
  }
}

.rounds-history {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.round-history-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 8px;
  padding: 0.35rem 0.65rem;
  background: var(--paper-muted);
  border: 1.5px solid transparent;

  &.round-current {
    background: var(--whiteboard);
    border-color: var(--ink);
  }

  &.round-recorded {
    background: var(--whiteboard);
  }
}

.round-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--ink-soft);
}

.round-val {
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  font-size: 0.95rem;
  color: var(--ink);
}

.final-score-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.65rem 0.8rem;
  border-radius: 12px;
  background: var(--gold);
  border: 2.5px solid var(--ink);
}

.final-label {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.9375rem;
  font-weight: 800;
  color: var(--ink);
}

.final-score-val {
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  font-size: 1.65rem;
  line-height: 1;
  color: var(--ink);
}

/* Floating Top Bingo Notification */
.bingo-toast {
  position: fixed;
  top: 1rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 150;
  pointer-events: none;
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  max-width: calc(100vw - 2rem);
  padding: 0.55rem 1rem 0.55rem 0.65rem;
  border-radius: 9999px;
  background: var(--gold);
  color: var(--ink);
  border: 3px solid var(--ink);
  box-shadow: 4px 4px 0 var(--ink);
  font-family: var(--font-board);
}

.bingo-toast-badge {
  width: 2rem;
  height: 2rem;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--magenta);
  border: 2px solid var(--ink);
  flex-shrink: 0;
}

.bingo-toast-copy {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.25rem 0.55rem;
  line-height: 1.2;
}

.bingo-toast-title {
  font-weight: 800;
  font-size: 1rem;
  letter-spacing: 0.02em;
}

.bingo-toast-detail {
  font-weight: 700;
  font-size: 0.875rem;
  color: var(--ink);
}

.bingo-toast-enter-active {
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease;
}

.bingo-toast-leave-active {
  transition: transform 0.24s ease-in, opacity 0.22s ease;
}

.bingo-toast-enter-from,
.bingo-toast-leave-to {
  opacity: 0;
  transform: translate(-50%, -140%) scale(0.95);
}

/* Floating Bottom-Right How To Play Button */
.how-to-play-fab {
  position: fixed;
  right: max(1rem, env(safe-area-inset-right));
  bottom: max(1rem, env(safe-area-inset-bottom));
  z-index: 50;
  width: 3.1rem;
  height: 3.1rem;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--gold);
  color: var(--ink);
  border: 3px solid var(--ink);
  box-shadow: 4px 4px 0 var(--ink);
  transition: transform 0.12s ease, box-shadow 0.12s ease, background-color 0.15s ease;

  @media (min-width: 640px) {
    right: max(1.5rem, env(safe-area-inset-right));
    bottom: max(1.5rem, env(safe-area-inset-bottom));
    width: 3.25rem;
    height: 3.25rem;
  }

  &:hover {
    background: #FFD14D;
    transform: translate(-1px, -1px);
    box-shadow: 5px 5px 0 var(--ink);
  }

  &:active {
    transform: translate(2px, 2px);
    box-shadow: 1px 1px 0 var(--ink);
  }
}

/* Credits & Purchase Footer */
.app-footer {
  width: 100%;
  max-width: 56rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem 1rem;
  padding: 0.85rem 1.15rem;
  border-radius: 18px;
  background: var(--paper);
  border: 2.5px solid var(--ink);
  box-shadow: 4px 4px 0 var(--ink);
}

.footer-info {
  flex: 1 1 20rem;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.footer-notice {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem 0.5rem;
}

.footer-disclaimer {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--ink);
  line-height: 1.4;
}

.footer-credits {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem 0.5rem;
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--ink-soft);
}

.footer-sep {
  color: var(--ink-soft);
  opacity: 0.6;
}

.footer-buy-link {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem 0.9rem;
  border-radius: 9999px;
  background: var(--gold);
  color: var(--ink);
  border: 2px solid var(--ink);
  box-shadow: 2px 2px 0 var(--ink);
  font-size: 0.875rem;
  font-weight: 800;
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 0.15s ease, transform 0.1s ease, box-shadow 0.1s ease;

  &:hover {
    background: #FFD14D;
    transform: translate(-1px, -1px);
    box-shadow: 3px 3px 0 var(--ink);
  }

  &:active {
    transform: translate(2px, 2px);
    box-shadow: 0 0 0 var(--ink);
  }
}
</style>

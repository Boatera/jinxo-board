<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
import { ChevronLeft, ChevronRight, HelpCircle, Star } from 'lucide-vue-next';
import HowToPlayStepAnimation from './HowToPlayStepAnimation.vue';
import { HOW_TO_PLAY_CONTENT } from '../config/howToPlay';
import { UI_TEXT, type AppLang } from '../config/i18n';

interface Props {
  isOpen: boolean;
  lang?: AppLang;
}

const props = withDefaults(defineProps<Props>(), {
  lang: 'id',
});

const emit = defineEmits<{
  close: [];
}>();

const content = computed(() => HOW_TO_PLAY_CONTENT[props.lang]);
const ui = computed(() => UI_TEXT[props.lang]);

const currentStepIndex = ref(0);
const slideDirection = ref<'next' | 'prev'>('next');
const touchStartX = ref<number | null>(null);

const totalSteps = computed(() => content.value.steps.length);
const activeStep = computed(() => content.value.steps[currentStepIndex.value] ?? content.value.steps[0]);

const rowPins = [3, 2, 1];
const colPins = [1, 2, 3];

watch(
  () => props.isOpen,
  open => {
    if (open) {
      currentStepIndex.value = 0;
      slideDirection.value = 'next';
    }
  }
);

function goToStep(index: number) {
  if (index < 0 || index >= totalSteps.value || index === currentStepIndex.value) return;
  slideDirection.value = index > currentStepIndex.value ? 'next' : 'prev';
  currentStepIndex.value = index;
}

function prevStep() {
  if (currentStepIndex.value > 0) {
    goToStep(currentStepIndex.value - 1);
  }
}

function nextStep() {
  if (currentStepIndex.value < totalSteps.value - 1) {
    goToStep(currentStepIndex.value + 1);
  }
}

function handleTouchStart(e: TouchEvent) {
  touchStartX.value = e.changedTouches[0]?.clientX ?? null;
}

function handleTouchEnd(e: TouchEvent) {
  if (touchStartX.value === null) return;
  const endX = e.changedTouches[0]?.clientX;
  if (endX === undefined) {
    touchStartX.value = null;
    return;
  }
  const deltaX = endX - touchStartX.value;
  touchStartX.value = null;
  if (Math.abs(deltaX) < 40) return;
  if (deltaX < 0) {
    nextStep();
  } else {
    prevStep();
  }
}

function handleKeydown(e: KeyboardEvent) {
  if (!props.isOpen) return;
  if (e.key === 'Escape') {
    emit('close');
  } else if (e.key === 'ArrowLeft') {
    prevStep();
  } else if (e.key === 'ArrowRight') {
    nextStep();
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown);
});
</script>

<template>
  <transition name="modal-fade">
    <div v-if="isOpen" class="modal-backdrop" @click="emit('close')">
      <div
        class="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="how-to-play-title"
        @click.stop
      >
        <div class="modal-header">
          <div class="header-title-group">
            <div class="modal-icon" aria-hidden="true">
              <HelpCircle :size="20" />
            </div>
            <h2 id="how-to-play-title" class="modal-title">{{ content.title }}</h2>
          </div>

          <button
            type="button"
            class="close-btn"
            :aria-label="ui.closeAria"
            @click="emit('close')"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
              <line x1="3" y1="3" x2="13" y2="13" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
              <line x1="13" y1="3" x2="3" y2="13" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
            </svg>
          </button>
        </div>

        <div class="modal-body">
          <p class="intro-text">{{ content.intro }}</p>

          <section class="guide-section">
            <div class="section-header-row">
              <h3 class="section-heading">{{ content.stepsHeading }}</h3>
              <span class="step-counter-pill">{{ currentStepIndex + 1 }} / {{ totalSteps }}</span>
            </div>

            <div
              class="step-slider-card"
              @touchstart.passive="handleTouchStart"
              @touchend.passive="handleTouchEnd"
            >
              <transition
                :name="slideDirection === 'next' ? 'slide-next' : 'slide-prev'"
                mode="out-in"
              >
                <div :key="currentStepIndex" class="step-slide-content">
                  <HowToPlayStepAnimation
                    :step-index="currentStepIndex"
                    :lang="lang"
                  />
                  <div class="step-slide-top">
                    <span class="step-number" aria-hidden="true">{{ currentStepIndex + 1 }}</span>
                    <strong class="step-title">{{ activeStep.title }}</strong>
                  </div>
                  <p class="step-desc">{{ activeStep.description }}</p>
                </div>
              </transition>

              <div class="slider-controls">
                <button
                  type="button"
                  class="slider-nav-btn"
                  :disabled="currentStepIndex === 0"
                  :aria-label="content.prevStepAria"
                  @click="prevStep"
                >
                  <ChevronLeft :size="18" />
                </button>

                <div class="slider-dots" role="tablist" :aria-label="content.stepsHeading">
                  <button
                    v-for="(_, idx) in content.steps"
                    :key="idx"
                    type="button"
                    role="tab"
                    class="slider-dot"
                    :class="{ 'is-active': idx === currentStepIndex }"
                    :aria-selected="idx === currentStepIndex"
                    :aria-label="content.stepDotAria(idx + 1)"
                    @click="goToStep(idx)"
                  />
                </div>

                <button
                  type="button"
                  class="slider-nav-btn"
                  :disabled="currentStepIndex === totalSteps - 1"
                  :aria-label="content.nextStepAria"
                  @click="nextStep"
                >
                  <ChevronRight :size="18" />
                </button>
              </div>
            </div>
          </section>

          <section class="guide-section">
            <h3 class="section-heading">{{ content.scoringHeading }}</h3>
            <div class="scoring-list">
              <div v-for="item in content.scoringItems" :key="item.id" class="scoring-item">
                <span class="status-stamp" :class="`stamp-${item.id}`" aria-hidden="true">
                  <svg v-if="item.id === 'circle'" width="16" height="16" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="8" fill="none" stroke="#FFFDF9" stroke-width="3" />
                  </svg>
                  <Star v-else-if="item.id === 'star'" :size="15" color="#231433" fill="#231433" />
                  <svg v-else width="16" height="16" viewBox="0 0 24 24">
                    <line x1="6" y1="6" x2="18" y2="18" stroke="#FFFDF9" stroke-width="3" stroke-linecap="round" />
                    <line x1="18" y1="6" x2="6" y2="18" stroke="#FFFDF9" stroke-width="3" stroke-linecap="round" />
                  </svg>
                </span>

                <div class="scoring-copy">
                  <div class="scoring-top">
                    <strong class="scoring-label">{{ item.label }}</strong>
                    <span class="points-chip" :class="`chip-${item.id}`">{{ item.points }}</span>
                  </div>
                  <p class="scoring-desc">{{ item.description }}</p>
                </div>
              </div>
            </div>
          </section>

          <section class="guide-section">
            <h3 class="section-heading">{{ content.bingoHeading }}</h3>
            <div class="bingo-card">
              <div class="bingo-mini-board" aria-hidden="true">
                <div v-for="(rowVal, r) in rowPins" :key="r" class="mini-row">
                  <span
                    v-for="c in 3"
                    :key="c"
                    class="mini-square"
                    :class="{ 'is-highlighted': r === 0 }"
                  >
                    <svg v-if="r === 0" width="12" height="12" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="8" fill="none" stroke="#1CA672" stroke-width="3.2" />
                    </svg>
                  </span>
                  <span class="mini-pin" :class="{ 'is-active': r === 0 }">{{ rowVal }}</span>
                </div>
                <div class="mini-col-pins">
                  <span v-for="(colVal, c) in colPins" :key="c" class="mini-pin">{{ colVal }}</span>
                  <span class="mini-spacer" />
                </div>
              </div>

              <div class="bingo-copy">
                <p class="bingo-desc">{{ content.bingoDescription }}</p>
                <ul class="bingo-meta">
                  <li>{{ content.bingoRowLabel }}</li>
                  <li>{{ content.bingoColLabel }}</li>
                </ul>
                <p class="bingo-note">{{ content.bingoNote }}</p>
              </div>
            </div>
          </section>
        </div>

        <div class="modal-actions">
          <button type="button" class="btn-confirm" @click="emit('close')">
            {{ content.confirmText }}
          </button>
        </div>
      </div>
    </div>
  </transition>
</template>

<style lang="scss" scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: rgba(35, 20, 51, 0.72);
  backdrop-filter: blur(4px);
}

.modal-card {
  width: 100%;
  max-width: 32rem;
  max-height: min(90vh, 48rem);
  display: flex;
  flex-direction: column;
  border-radius: 22px;
  padding: 1.35rem;
  background: var(--paper);
  border: 3px solid var(--ink);
  box-shadow: var(--shadow-modal);
  color: var(--ink);
  font-family: var(--font-board);
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.85rem;
  flex-shrink: 0;
}

.header-title-group {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  min-width: 0;
}

.modal-icon {
  width: 2.35rem;
  height: 2.35rem;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--gold);
  color: var(--ink);
  border: 2px solid var(--ink);
  flex-shrink: 0;
}

.modal-title {
  font-family: var(--font-board);
  font-weight: 800;
  font-size: 1.25rem;
  line-height: 1.2;
  color: var(--ink);
  margin: 0;
}

.close-btn {
  width: 2rem;
  height: 2rem;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--paper-muted);
  color: var(--ink);
  border: 2px solid var(--ink);
  flex-shrink: 0;
  cursor: pointer;
  transition: transform 0.1s ease, background-color 0.15s ease;

  &:hover {
    background: var(--whiteboard);
  }

  &:active {
    transform: scale(0.94);
  }
}

.modal-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding-right: 0.25rem;
  margin-bottom: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  scrollbar-width: thin;
  scrollbar-color: rgba(35, 20, 51, 0.22) transparent;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(35, 20, 51, 0.22);
    border-radius: 9999px;
  }
}

.intro-text {
  font-size: 0.9375rem;
  line-height: 1.45;
  color: var(--ink-soft);
  margin: 0;
  flex-shrink: 0;
}

.guide-section {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  flex-shrink: 0;
}

.section-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.section-heading {
  font-size: 0.95rem;
  font-weight: 800;
  color: var(--ink);
  margin: 0;
}

.step-counter-pill {
  padding: 0.15rem 0.55rem;
  border-radius: 9999px;
  background: var(--gold);
  color: var(--ink);
  border: 1.5px solid var(--ink);
  font-size: 0.75rem;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

.step-slider-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.85rem;
  padding: 0.95rem 1rem;
  border-radius: 16px;
  background: var(--whiteboard);
  border: 2.5px solid var(--ink);
  box-shadow: 3px 3px 0 rgba(35, 20, 51, 0.18);
  overflow: hidden;
  touch-action: pan-y;
}

.step-slide-content {
  min-height: 12.75rem;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 0.55rem;
}

.step-slide-top {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.step-number {
  width: 1.75rem;
  height: 1.75rem;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--magenta);
  color: #FFFDF9;
  border: 2px solid var(--ink);
  font-size: 0.85rem;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  flex-shrink: 0;
}

.step-title {
  font-size: 1rem;
  font-weight: 800;
  color: var(--ink);
  line-height: 1.25;
}

.step-desc {
  font-size: 0.875rem;
  line-height: 1.45;
  color: var(--ink-soft);
  margin: 0;
}

.slider-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding-top: 0.6rem;
  border-top: 1.5px dashed rgba(35, 20, 51, 0.18);
}

.slider-nav-btn {
  width: 2rem;
  height: 2rem;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--paper);
  color: var(--ink);
  border: 2px solid var(--ink);
  box-shadow: 2px 2px 0 var(--ink);
  flex-shrink: 0;
  transition: transform 0.1s ease, box-shadow 0.1s ease, background-color 0.15s ease;

  &:hover:not(:disabled) {
    background: var(--gold);
    transform: translate(-1px, -1px);
    box-shadow: 3px 3px 0 var(--ink);
  }

  &:active:not(:disabled) {
    transform: translate(1px, 1px);
    box-shadow: 0 0 0 var(--ink);
  }

  &:disabled {
    opacity: 0.38;
    cursor: not-allowed;
    box-shadow: none;
  }
}

.slider-dots {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.slider-dot {
  width: 0.55rem;
  height: 0.55rem;
  border-radius: 9999px;
  background: var(--paper-muted);
  border: 1.5px solid var(--ink);
  transition: width 0.18s ease, background-color 0.18s ease;

  &:hover:not(.is-active) {
    background: var(--gold-tint);
  }

  &.is-active {
    width: 1.35rem;
    background: var(--magenta);
  }
}

.slide-next-enter-active,
.slide-next-leave-active,
.slide-prev-enter-active,
.slide-prev-leave-active {
  transition: transform 0.18s ease, opacity 0.16s ease;
}

.slide-next-enter-from {
  opacity: 0;
  transform: translateX(14px);
}

.slide-next-leave-to {
  opacity: 0;
  transform: translateX(-14px);
}

.slide-prev-enter-from {
  opacity: 0;
  transform: translateX(-14px);
}

.slide-prev-leave-to {
  opacity: 0;
  transform: translateX(14px);
}

.scoring-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.scoring-item {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  padding: 0.6rem 0.75rem;
  border-radius: 14px;
  background: var(--whiteboard);
  border: 2px solid var(--ink);
}

.status-stamp {
  width: 2rem;
  height: 2rem;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--ink);
  flex-shrink: 0;
  margin-top: 0.05rem;

  &.stamp-circle {
    background: var(--green);
  }

  &.stamp-star {
    background: var(--gold);
  }

  &.stamp-wrong {
    background: var(--red);
  }
}

.scoring-copy {
  flex: 1;
  min-width: 0;
}

.scoring-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.15rem;
}

.scoring-label {
  font-size: 0.9rem;
  font-weight: 800;
  color: var(--ink);
}

.points-chip {
  padding: 0.12rem 0.5rem;
  border-radius: 9999px;
  border: 1.5px solid var(--ink);
  font-size: 0.75rem;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;

  &.chip-circle {
    background: var(--green-tint);
    color: var(--ink);
  }

  &.chip-star {
    background: var(--gold-tint);
    color: var(--ink);
  }

  &.chip-wrong {
    background: var(--red-tint);
    color: var(--ink);
  }
}

.scoring-desc {
  font-size: 0.85rem;
  line-height: 1.4;
  color: var(--ink-soft);
  margin: 0;
}

.bingo-card {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: 0.75rem;
  border-radius: 14px;
  background: var(--whiteboard);
  border: 2px solid var(--ink);

  @media (min-width: 480px) {
    flex-direction: row;
    align-items: center;
  }
}

.bingo-mini-board {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.5rem;
  border-radius: 10px;
  background: var(--paper-muted);
  border: 2px solid var(--ink);
  flex-shrink: 0;
  align-self: flex-start;
}

.mini-row,
.mini-col-pins {
  display: grid;
  grid-template-columns: repeat(3, 1.35rem) 1.35rem;
  gap: 0.25rem;
  align-items: center;
}

.mini-square {
  width: 1.35rem;
  height: 1.35rem;
  border-radius: 5px;
  background: var(--whiteboard);
  border: 1.5px solid var(--ink);
  display: inline-flex;
  align-items: center;
  justify-content: center;

  &.is-highlighted {
    background: var(--green-tint);
  }
}

.mini-pin {
  width: 1.35rem;
  height: 1.35rem;
  border-radius: 9999px;
  background: var(--paper);
  border: 1.5px solid var(--ink);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.6875rem;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  color: var(--ink);

  &.is-active {
    background: var(--gold);
  }
}

.mini-spacer {
  width: 1.35rem;
  height: 1.35rem;
}

.bingo-copy {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  min-width: 0;
}

.bingo-desc {
  font-size: 0.85rem;
  line-height: 1.4;
  color: var(--ink-soft);
  margin: 0;
}

.bingo-meta {
  list-style: disc;
  padding-left: 1.15rem;
  margin: 0;
  font-size: 0.835rem;
  font-weight: 700;
  color: var(--ink);
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
}

.bingo-note {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--ink-soft);
  margin: 0;
}

.modal-actions {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.btn-confirm {
  width: 100%;
  border: 2.5px solid var(--ink);
  border-radius: 12px;
  padding: 0.7rem 1.25rem;
  font-family: var(--font-board);
  font-weight: 800;
  font-size: 1rem;
  background: var(--magenta);
  color: #FFFDF9;
  cursor: pointer;
  box-shadow: var(--shadow-btn);
  transition: transform 0.1s ease, box-shadow 0.1s ease;

  &:hover {
    transform: translate(-1px, -1px);
    box-shadow: 4px 4px 0 var(--ink);
  }

  &:active {
    transform: translate(2px, 2px);
    box-shadow: 1px 1px 0 var(--ink);
  }
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.18s ease;

  .modal-card {
    transition: transform 0.18s ease;
  }
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;

  .modal-card {
    transform: scale(0.94);
  }
}
</style>

<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue';
import { Star } from 'lucide-vue-next';
import { UI_TEXT, type AppLang } from '../config/i18n';

export type CellStatus = 'none' | 'circle' | 'star' | 'wrong';

interface Props {
  isOpen: boolean;
  word: string;
  currentStatus: CellStatus;
  cellNumber?: number;
  lang?: AppLang;
}

const props = withDefaults(defineProps<Props>(), {
  lang: 'id',
});
const emit = defineEmits<{
  select: [status: CellStatus];
  close: [];
}>();

const t = computed(() => UI_TEXT[props.lang]);

const statusOptions = computed(() =>
  (['none', 'circle', 'star', 'wrong'] as CellStatus[]).map(id => ({
    id,
    label: t.value.statusLabels[id],
  }))
);

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.isOpen) {
    emit('close');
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
      <div class="modal-card" role="dialog" aria-modal="true" @click.stop>
        <div class="modal-header">
          <h3 class="modal-title">
            {{ t.squareTitle(cellNumber) }}
          </h3>
          <button
            type="button"
            class="close-btn"
            :aria-label="t.closeAria"
            @click="emit('close')"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
              <line x1="3" y1="3" x2="13" y2="13" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
              <line x1="13" y1="3" x2="3" y2="13" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
            </svg>
          </button>
        </div>

        <div class="answer-preview-box" :class="`preview-${currentStatus}`">
          <span v-if="word.trim()" class="answer-text">{{ word.trim() }}</span>
          <span v-else class="answer-empty">{{ t.noWordWritten }}</span>
        </div>

        <div class="status-options-grid">
          <button
            v-for="opt in statusOptions"
            :key="opt.id"
            type="button"
            class="status-option-btn"
            :class="[
              `option-${opt.id}`,
              { 'is-selected': currentStatus === opt.id }
            ]"
            @click="emit('select', opt.id)"
          >
            <span class="status-icon-badge" :class="`badge-${opt.id}`">
              <!-- Empty: dashed circle -->
              <svg v-if="opt.id === 'none'" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <circle
                  cx="12"
                  cy="12"
                  r="8"
                  fill="none"
                  stroke="#5C4D6E"
                  stroke-width="2.4"
                  stroke-dasharray="4 3"
                  stroke-linecap="round"
                />
              </svg>

              <!-- Green Circle -->
              <svg v-else-if="opt.id === 'circle'" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <circle
                  cx="12"
                  cy="12"
                  r="8"
                  fill="none"
                  stroke="#FFFDF9"
                  stroke-width="3"
                />
              </svg>

              <!-- Star / Jinx -->
              <Star v-else-if="opt.id === 'star'" :size="19" color="#231433" fill="#231433" />

              <!-- X / Wrong -->
              <svg v-else width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <line x1="6" y1="6" x2="18" y2="18" stroke="#FFFDF9" stroke-width="3" stroke-linecap="round" />
                <line x1="18" y1="6" x2="6" y2="18" stroke="#FFFDF9" stroke-width="3" stroke-linecap="round" />
              </svg>
            </span>

            <span class="status-label">{{ opt.label }}</span>

            <span v-if="currentStatus === opt.id" class="selected-dot" aria-hidden="true" />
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
  max-width: 26rem;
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
  margin-bottom: 0.875rem;
}

.modal-title {
  font-family: var(--font-board);
  font-weight: 800;
  font-size: 1.25rem;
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
  cursor: pointer;
  transition: transform 0.1s ease, background-color 0.15s ease;

  &:hover {
    background: var(--whiteboard);
  }

  &:active {
    transform: scale(0.94);
  }
}

.answer-preview-box {
  width: 100%;
  min-height: 4.75rem;
  max-height: 10rem;
  overflow-y: auto;
  border-radius: 14px;
  padding: 0.9rem 1rem;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  line-height: 1.25;
  word-break: break-word;
  overflow-wrap: break-word;
  border: 2.5px solid var(--ink);
  background: var(--whiteboard);

  &.preview-circle {
    background: var(--green-tint);
    box-shadow: inset 0 0 0 2px var(--green);
  }

  &.preview-star {
    background: var(--gold-tint);
    box-shadow: inset 0 0 0 2px var(--gold);
  }

  &.preview-wrong {
    background: var(--red-tint);
    box-shadow: inset 0 0 0 2px var(--red);
  }
}

.answer-text {
  font-family: var(--font-marker);
  font-weight: 700;
  font-size: clamp(1.25rem, 3vw, 1.6rem);
  color: var(--ink);
}

.answer-empty {
  font-family: var(--font-board);
  color: var(--ink-soft);
  font-weight: 600;
  font-size: 1rem;
}

.status-options-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.625rem;
}

.status-option-btn {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 0.75rem 0.35rem;
  border-radius: 14px;
  background: var(--whiteboard);
  border: 2px solid var(--ink);
  box-shadow: 2px 2px 0 var(--ink);
  cursor: pointer;
  transition: transform 0.1s ease, box-shadow 0.1s ease, background-color 0.14s ease;

  &:hover {
    transform: translate(-1px, -1px);
    box-shadow: 3px 3px 0 var(--ink);
  }

  &:active {
    transform: translate(2px, 2px);
    box-shadow: 0 0 0 var(--ink);
  }

  &.option-none {
    &:hover,
    &.is-selected {
      background: var(--paper-muted);
    }
  }

  &.option-circle {
    &:hover,
    &.is-selected {
      background: var(--green-tint);
    }
  }

  &.option-star {
    &:hover,
    &.is-selected {
      background: var(--gold-tint);
    }
  }

  &.option-wrong {
    &:hover,
    &.is-selected {
      background: var(--red-tint);
    }
  }

  &.is-selected {
    outline: 2.5px solid var(--magenta);
    outline-offset: 1px;
  }
}

.status-icon-badge {
  width: 2.4rem;
  height: 2.4rem;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--ink);

  &.badge-none {
    background: var(--paper);
  }

  &.badge-circle {
    background: var(--green);
  }

  &.badge-star {
    background: var(--gold);
  }

  &.badge-wrong {
    background: var(--red);
  }
}

.status-label {
  font-family: var(--font-board);
  font-weight: 700;
  font-size: 0.8125rem;
  color: var(--ink);
}

.selected-dot {
  position: absolute;
  top: 0.35rem;
  right: 0.35rem;
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 9999px;
  background: var(--magenta);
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

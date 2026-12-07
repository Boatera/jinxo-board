<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';
import { Star } from 'lucide-vue-next';

export type CellStatus = 'none' | 'circle' | 'star' | 'wrong';

interface Props {
  isOpen: boolean;
  word: string;
  currentStatus: CellStatus;
  cellNumber?: number;
}

const props = defineProps<Props>();
const emit = defineEmits<{
  select: [status: CellStatus];
  close: [];
}>();

const STATUS_OPTIONS: { id: CellStatus; label: string }[] = [
  { id: 'none', label: 'Empty' },
  { id: 'circle', label: 'Circle' },
  { id: 'star', label: 'Jinx' },
  { id: 'wrong', label: 'Wrong' },
];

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
            {{ cellNumber ? `Card #${cellNumber}` : 'Answer' }}
          </h3>
          <button
            type="button"
            class="close-btn"
            aria-label="Close"
            @click="emit('close')"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <line x1="3" y1="3" x2="13" y2="13" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
              <line x1="13" y1="3" x2="3" y2="13" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
            </svg>
          </button>
        </div>

        <div class="answer-preview-box" :class="`preview-${currentStatus}`">
          <span v-if="word.trim()" class="answer-text">{{ word.trim() }}</span>
          <span v-else class="answer-empty">(Empty)</span>
        </div>

        <p class="status-prompt">Choose status</p>

        <div class="status-options-grid">
          <button
            v-for="opt in STATUS_OPTIONS"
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
              <svg v-if="opt.id === 'none'" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                <circle
                  cx="12"
                  cy="12"
                  r="8"
                  fill="none"
                  stroke="#7E7294"
                  stroke-width="2.2"
                  stroke-dasharray="4 3"
                  stroke-linecap="round"
                />
              </svg>

              <!-- Green Circle -->
              <svg v-else-if="opt.id === 'circle'" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                <circle
                  cx="12"
                  cy="12"
                  r="8"
                  fill="none"
                  stroke="#FFFFFF"
                  stroke-width="3"
                />
              </svg>

              <!-- Star / Jinx -->
              <Star v-else-if="opt.id === 'star'" :size="20" color="#2B1B3D" fill="#2B1B3D" />

              <!-- X / Wrong -->
              <svg v-else width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                <line x1="6" y1="6" x2="18" y2="18" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" />
                <line x1="18" y1="6" x2="6" y2="18" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" />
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
$pink: #E01C8E;
$orange: #F5A623;
$green: #2FBF88;
$red: #E5484D;
$cream: #FBF8F1;
$ink: #2B1B3D;

.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: rgba(15, 8, 28, 0.75);
  backdrop-filter: blur(5px);
}

.modal-card {
  width: 100%;
  max-width: 26rem;
  border-radius: 1.5rem;
  padding: 1.35rem;
  background: $cream;
  border: 4px solid $pink;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
  color: $ink;
  font-family: 'Nunito', sans-serif;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.875rem;
}

.modal-title {
  font-family: 'Baloo 2', sans-serif;
  font-weight: 800;
  font-size: 1.25rem;
  color: $ink;
  margin: 0;
}

.close-btn {
  width: 2rem;
  height: 2rem;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #EFEAE1;
  color: #5C4E6B;
  cursor: pointer;
  transition: transform 0.15s ease, background 0.15s ease;

  &:hover {
    background: #E5DFD3;
    transform: scale(1.06);
  }

  &:active {
    transform: scale(0.94);
  }
}

.answer-preview-box {
  width: 100%;
  min-height: 4.5rem;
  max-height: 10rem;
  overflow-y: auto;
  border-radius: 1rem;
  padding: 0.875rem 1rem;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-family: 'Baloo 2', sans-serif;
  font-weight: 800;
  font-size: clamp(1.25rem, 3vw, 1.6rem);
  line-height: 1.25;
  word-break: break-word;
  overflow-wrap: break-word;
  border: 3px solid #D8D2E6;
  background: #FFFFFF;

  &.preview-circle {
    background: #EAFBF3;
    border-color: $green;
  }

  &.preview-star {
    background: #FFF5E0;
    border-color: $orange;
  }

  &.preview-wrong {
    background: #FDECEC;
    border-color: $red;
  }
}

.answer-text {
  color: $ink;
}

.answer-empty {
  color: #9C8FB3;
  font-weight: 700;
  font-size: 1.1rem;
}

.status-prompt {
  font-size: 0.8125rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #6B5D7D;
  margin: 0 0 0.625rem 0;
  text-align: center;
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
  border-radius: 1rem;
  background: #FFFFFF;
  border: 2.5px solid #E2DCEB;
  cursor: pointer;
  transition: transform 0.14s ease, border-color 0.14s ease, background 0.14s ease, box-shadow 0.14s ease;

  &:hover {
    transform: translateY(-2px);
  }

  &:active {
    transform: scale(0.95);
  }

  &.option-none {
    &:hover,
    &.is-selected {
      background: #EFEAE1;
      border-color: #8E82A6;
    }
  }

  &.option-circle {
    &:hover,
    &.is-selected {
      background: #EAFBF3;
      border-color: $green;
    }
  }

  &.option-star {
    &:hover,
    &.is-selected {
      background: #FFF5E0;
      border-color: $orange;
    }
  }

  &.option-wrong {
    &:hover,
    &.is-selected {
      background: #FDECEC;
      border-color: $red;
    }
  }

  &.is-selected {
    box-shadow: 0 4px 12px rgba(43, 27, 61, 0.14);
  }
}

.status-icon-badge {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;

  &.badge-none {
    background: #F4F1F8;
    border: 2px solid #D8D2E6;
  }

  &.badge-circle {
    background: $green;
  }

  &.badge-star {
    background: $orange;
  }

  &.badge-wrong {
    background: $red;
  }
}

.status-label {
  font-family: 'Nunito', sans-serif;
  font-weight: 800;
  font-size: 0.8125rem;
  color: $ink;
}

.selected-dot {
  position: absolute;
  top: 0.375rem;
  right: 0.375rem;
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 9999px;
  background: $pink;
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.2s ease;

  .modal-card {
    transition: transform 0.2s ease;
  }
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;

  .modal-card {
    transform: scale(0.9);
  }
}
</style>

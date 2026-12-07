<script setup lang="ts">
import { computed } from 'vue';
import { Palette, Check } from 'lucide-vue-next';
import { THEMES } from '../config/themes';
import { getModalConfigs } from '../config/modals';
import type { AppLang } from '../config/i18n';

interface Props {
  isOpen: boolean;
  selectedThemeId: string;
  lang?: AppLang;
}

const props = withDefaults(defineProps<Props>(), {
  lang: 'id',
});
const emit = defineEmits(['select', 'confirm', 'close']);

const modalCfg = computed(() => getModalConfigs(props.lang).colorSelect);
</script>

<template>
  <transition name="modal-fade">
    <div v-if="isOpen" class="modal-backdrop" @click="emit('close')">
      <div class="modal-card" role="dialog" aria-modal="true" @click.stop>
        <div class="modal-header">
          <div class="modal-icon">
            <component :is="modalCfg.icon || Palette" :size="20" />
          </div>
          <h3 class="modal-title">{{ modalCfg.title }}</h3>
        </div>

        <p class="modal-message">{{ modalCfg.message }}</p>

        <div class="color-grid">
          <button
            v-for="t in THEMES"
            :key="t.id"
            type="button"
            class="color-option-btn"
            :class="{ 'color-selected': selectedThemeId === t.id }"
            :style="{
              backgroundColor: t.surface,
              backgroundImage: `radial-gradient(${t.dots} 1.5px, transparent 1.5px)`,
              color: t.headerInk,
            }"
            @click="emit('select', t)"
          >
            <div class="mini-grid" aria-hidden="true">
              <div v-for="n in 9" :key="n" class="mini-cell" />
            </div>
            <span class="color-name">{{ t.labels[lang] }}</span>

            <div v-if="selectedThemeId === t.id" class="check-badge" aria-hidden="true">
              <Check :size="13" color="#FFFDF9" />
            </div>
          </button>
        </div>

        <div class="modal-actions">
          <button
            type="button"
            class="btn-confirm"
            @click="emit('confirm')"
          >
            {{ modalCfg.confirmText }}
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
  max-width: 28rem;
  border-radius: 22px;
  padding: 1.5rem;
  background: var(--paper);
  border: 3px solid var(--ink);
  box-shadow: var(--shadow-modal);
  color: var(--ink);
  font-family: var(--font-board);
}

.modal-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.5rem;
}

.modal-icon {
  width: 2.35rem;
  height: 2.35rem;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #FCE6F3;
  color: var(--magenta);
  border: 2px solid var(--ink);
  flex-shrink: 0;
}

.modal-title {
  font-family: var(--font-board);
  font-weight: 800;
  font-size: 1.3rem;
  color: var(--ink);
  margin: 0;
}

.modal-message {
  font-size: 0.9375rem;
  line-height: 1.45;
  color: var(--ink-soft);
  margin: 0 0 1.15rem 0;
}

.color-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
  margin-bottom: 1.35rem;
}

.color-option-btn {
  position: relative;
  border-radius: 14px;
  padding: 0.75rem 0.5rem;
  border: 2.5px solid var(--ink);
  background-size: 10px 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  cursor: pointer;
  box-shadow: 3px 3px 0 var(--ink);
  transition: transform 0.1s ease, box-shadow 0.1s ease;

  &:hover {
    transform: translate(-1px, -1px);
    box-shadow: 4px 4px 0 var(--ink);
  }

  &:active {
    transform: translate(2px, 2px);
    box-shadow: 1px 1px 0 var(--ink);
  }

  &.color-selected {
    outline: 3px solid var(--magenta);
    outline-offset: 2px;
  }
}

.mini-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2px;
  width: 2.35rem;
  height: 2.35rem;
  padding: 3px;
  border-radius: 7px;
  background: rgba(255, 253, 249, 0.25);
  border: 1.5px solid rgba(35, 20, 51, 0.45);
}

.mini-cell {
  background: var(--whiteboard);
  border-radius: 2px;
}

.color-name {
  font-family: var(--font-board);
  font-weight: 800;
  font-size: 0.85rem;
  line-height: 1;
}

.check-badge {
  position: absolute;
  top: -0.45rem;
  right: -0.45rem;
  width: 1.45rem;
  height: 1.45rem;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--magenta);
  border: 2px solid var(--ink);
}

.modal-actions {
  display: flex;
  align-items: center;
}

.btn-confirm {
  width: 100%;
  border: 2.5px solid var(--ink);
  border-radius: 12px;
  padding: 0.75rem 1.25rem;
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

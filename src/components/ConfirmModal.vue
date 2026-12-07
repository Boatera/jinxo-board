<script setup lang="ts">
import type { Component } from 'vue';
import { HelpCircle } from 'lucide-vue-next';

interface Props {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'primary' | 'danger';
  icon?: Component;
}

withDefaults(defineProps<Props>(), {
  confirmText: 'Confirm',
  cancelText: 'Cancel',
  variant: 'primary',
});

const emit = defineEmits(['confirm', 'cancel']);
</script>

<template>
  <transition name="modal-fade">
    <div v-if="isOpen" class="modal-backdrop" @click="emit('cancel')">
      <div class="modal-card" role="dialog" aria-modal="true" @click.stop>
        <div class="modal-header">
          <div
            class="modal-icon"
            :class="variant === 'danger' ? 'icon-danger' : 'icon-primary'"
          >
            <component :is="icon || HelpCircle" :size="20" />
          </div>
          <h3 class="modal-title">{{ title }}</h3>
        </div>

        <p class="modal-message">{{ message }}</p>

        <div class="modal-actions">
          <button
            type="button"
            class="btn btn-cancel"
            @click="emit('cancel')"
          >
            {{ cancelText }}
          </button>
          <button
            type="button"
            class="btn"
            :class="variant === 'danger' ? 'btn-danger' : 'btn-primary'"
            @click="emit('confirm')"
          >
            {{ confirmText }}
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
  max-width: 24.5rem;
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
  margin-bottom: 0.75rem;
}

.modal-icon {
  width: 2.35rem;
  height: 2.35rem;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--ink);
  flex-shrink: 0;
}

.icon-primary {
  background: #FCE6F3;
  color: var(--magenta);
}

.icon-danger {
  background: var(--red-tint);
  color: var(--red);
}

.modal-title {
  font-family: var(--font-board);
  font-weight: 800;
  font-size: 1.25rem;
  color: var(--ink);
  margin: 0;
}

.modal-message {
  font-size: 0.9375rem;
  color: var(--ink-soft);
  line-height: 1.45;
  max-width: 60ch;
  margin: 0 0 1.4rem 0;
}

.modal-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.65rem;
}

.btn {
  border: 2px solid var(--ink);
  border-radius: 12px;
  padding: 0.6rem 1.15rem;
  font-family: var(--font-board);
  font-weight: 800;
  font-size: 0.9375rem;
  cursor: pointer;
  box-shadow: var(--shadow-btn);
  transition: transform 0.1s ease, box-shadow 0.1s ease, background-color 0.15s ease;

  &:hover {
    transform: translate(-1px, -1px);
    box-shadow: 4px 4px 0 var(--ink);
  }

  &:active {
    transform: translate(2px, 2px);
    box-shadow: 1px 1px 0 var(--ink);
  }
}

.btn-cancel {
  background: var(--paper-muted);
  color: var(--ink);

  &:hover {
    background: var(--whiteboard);
  }
}

.btn-primary {
  background: var(--magenta);
  color: #FFFDF9;
}

.btn-danger {
  background: var(--red);
  color: #FFFDF9;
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

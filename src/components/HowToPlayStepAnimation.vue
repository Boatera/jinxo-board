<script setup lang="ts">
import { computed } from 'vue';
import { Check, Dices, Lock, Star, Trophy } from 'lucide-vue-next';
import type { AppLang } from '../config/i18n';

interface Props {
  stepIndex: number;
  lang: AppLang;
}

const props = defineProps<Props>();

const copy = computed(() =>
  props.lang === 'id'
    ? {
        topicBtn: 'Acak topik',
        topicText: 'Buah tropis',
        topicBadge: 'Topik #1',
        sampleWords: ['Mangga', 'Nanas', 'Melon'],
        topicTags: ['Topik 1', 'Topik 2', 'Topik 3'],
        lockBtn: 'Kunci jawaban',
        lockedTag: 'Terkunci',
        calloutWord: 'Mangga!',
        matchCircle: '3+ sama',
        matchStar: '2 sama',
        matchWrong: 'Sendiri',
        allMarked: '9/9 ditandai!',
        finishBtn: 'Selesaikan ronde',
        roundLabel: 'Ronde 1',
        roundShort: ['R1', 'R2', 'R3'],
        winnerTag: 'Pemenang!',
      }
    : {
        topicBtn: 'Random topic',
        topicText: 'Tropical fruit',
        topicBadge: 'Topic #1',
        sampleWords: ['Mango', 'Papaya', 'Melon'],
        topicTags: ['Topic 1', 'Topic 2', 'Topic 3'],
        lockBtn: 'Lock answers',
        lockedTag: 'Locked',
        calloutWord: 'Mango!',
        matchCircle: '3+ match',
        matchStar: '2 match',
        matchWrong: 'No match',
        allMarked: '9/9 marked!',
        finishBtn: 'Finish round',
        roundLabel: 'Round 1',
        roundShort: ['R1', 'R2', 'R3'],
        winnerTag: 'Winner!',
      }
);
</script>

<template>
  <div class="demo-stage" aria-hidden="true">
    <!-- Step 1: Roll the first topic -->
    <div v-if="stepIndex === 0" class="scene scene-roll">
      <div class="mini-prompt-box">
        <span class="mini-btn-magenta anim-press">
          <Dices :size="14" />
          <span>{{ copy.topicBtn }}</span>
        </span>
        <div class="topic-reveal-pill">
          <span class="topic-dot" />
          <span class="topic-word">{{ copy.topicText }}</span>
        </div>
      </div>
      <div class="sound-waves">
        <span class="speaker-chip">P1</span>
        <span class="wave w1" />
        <span class="wave w2" />
        <span class="wave w3" />
      </div>
    </div>

    <!-- Step 2: Write 3 answers -->
    <div v-else-if="stepIndex === 1" class="scene scene-write3">
      <div class="mini-grid-3x3">
        <div
          v-for="idx in 9"
          :key="idx"
          class="mini-cell"
          :class="{
            'cell-write-1': idx === 1,
            'cell-write-2': idx === 5,
            'cell-write-3': idx === 9,
          }"
        >
          <span v-if="idx === 1" class="hand-word w-1">{{ copy.sampleWords[0] }}</span>
          <span v-else-if="idx === 5" class="hand-word w-2">{{ copy.sampleWords[1] }}</span>
          <span v-else-if="idx === 9" class="hand-word w-3">{{ copy.sampleWords[2] }}</span>
        </div>
      </div>
      <div class="side-note-stack">
        <span class="topic-chip-active">{{ copy.topicBadge }}</span>
        <span class="count-chip">3 / 9</span>
      </div>
    </div>

    <!-- Step 3: Roll topics 2 & 3 until 9 squares filled -->
    <div v-else-if="stepIndex === 2" class="scene scene-fill9">
      <div class="player-cycle">
        <span class="player-node p-a">P1</span>
        <span class="turn-arrow">→</span>
        <span class="player-node p-b">P2</span>
        <span class="turn-arrow">→</span>
        <span class="player-node p-c">P3</span>
      </div>
      <div class="mini-grid-3x3">
        <div
          v-for="idx in 9"
          :key="idx"
          class="mini-cell"
          :class="[
            idx <= 3 ? 'wave-group-1' : idx <= 6 ? 'wave-group-2' : 'wave-group-3',
          ]"
        >
          <span class="ink-squiggle" />
        </div>
      </div>
    </div>

    <!-- Step 4: Lock answers -->
    <div v-else-if="stepIndex === 3" class="scene scene-lock">
      <div class="mini-grid-3x3 grid-lock-anim">
        <div v-for="idx in 9" :key="idx" class="mini-cell cell-filled">
          <span class="ink-squiggle static" />
        </div>
        <div class="lock-shield">
          <Lock :size="18" />
        </div>
      </div>
      <div class="side-note-stack">
        <span class="mini-btn-gold anim-press-lock">
          <Lock :size="13" />
          <span>{{ copy.lockBtn }}</span>
        </span>
        <span class="locked-pill">{{ copy.lockedTag }}</span>
      </div>
    </div>

    <!-- Step 5: Read one answer aloud -->
    <div v-else-if="stepIndex === 4" class="scene scene-callout">
      <div class="mini-grid-3x3">
        <div
          v-for="idx in 9"
          :key="idx"
          class="mini-cell cell-filled"
          :class="{ 'cell-spotlight': idx === 2 }"
        >
          <span v-if="idx === 2" class="hand-word static">{{ copy.sampleWords[0] }}</span>
          <span v-else class="ink-squiggle static" />
        </div>
      </div>
      <div class="speech-callout">
        <span class="speech-bubble">“{{ copy.calloutWord }}”</span>
        <div class="listener-row">
          <span class="listener-pill">P2?</span>
          <span class="listener-pill">P3?</span>
        </div>
      </div>
    </div>

    <!-- Step 6: Mark match result (Circle, Jinx Star, Wrong) -->
    <div v-else-if="stepIndex === 5" class="scene scene-mark-types">
      <div class="outcome-card outcome-circle">
        <div class="outcome-square">
          <svg viewBox="0 0 40 40" class="outcome-svg">
            <circle cx="20" cy="20" r="13" fill="none" stroke="#1CA672" stroke-width="4" />
          </svg>
        </div>
        <span class="outcome-meta">{{ copy.matchCircle }}</span>
        <span class="outcome-pts pts-green">+1</span>
      </div>

      <div class="outcome-card outcome-star">
        <div class="outcome-square">
          <svg viewBox="0 0 40 40" class="outcome-svg">
            <circle cx="20" cy="20" r="13" fill="none" stroke="#1CA672" stroke-width="4" />
          </svg>
          <span class="mini-star-badge">
            <Star :size="10" color="#231433" fill="#231433" />
          </span>
        </div>
        <span class="outcome-meta">{{ copy.matchStar }}</span>
        <span class="outcome-pts pts-gold">+3</span>
      </div>

      <div class="outcome-card outcome-wrong">
        <div class="outcome-square">
          <svg viewBox="0 0 40 40" class="outcome-svg">
            <line x1="10" y1="10" x2="30" y2="30" stroke="#DF3B43" stroke-width="4" stroke-linecap="round" />
            <line x1="30" y1="10" x2="10" y2="30" stroke="#DF3B43" stroke-width="4" stroke-linecap="round" />
          </svg>
        </div>
        <span class="outcome-meta">{{ copy.matchWrong }}</span>
        <span class="outcome-pts pts-red">0</span>
      </div>
    </div>

    <!-- Step 7: Pass turn until one player has all 9 marked -->
    <div v-else-if="stepIndex === 6" class="scene scene-complete-board">
      <div class="mini-grid-3x3">
        <div
          v-for="idx in 9"
          :key="idx"
          class="mini-cell cell-mark-seq"
          :style="{ '--seq-delay': `${(idx - 1) * 0.22}s` }"
        >
          <svg v-if="idx === 4 || idx === 8" viewBox="0 0 24 24" class="seq-svg">
            <line x1="6" y1="6" x2="18" y2="18" stroke="#DF3B43" stroke-width="3" stroke-linecap="round" />
            <line x1="18" y1="6" x2="6" y2="18" stroke="#DF3B43" stroke-width="3" stroke-linecap="round" />
          </svg>
          <svg v-else viewBox="0 0 24 24" class="seq-svg">
            <circle cx="12" cy="12" r="7.5" fill="none" stroke="#1CA672" stroke-width="3" />
          </svg>
        </div>
      </div>
      <div class="side-note-stack">
        <div class="player-cycle compact">
          <span class="player-node p-a">P1</span>
          <span class="turn-arrow">→</span>
          <span class="player-node p-b">P2</span>
        </div>
        <span class="done-9-pill">{{ copy.allMarked }}</span>
      </div>
    </div>

    <!-- Step 8: Finish the round -->
    <div v-else-if="stepIndex === 7" class="scene scene-finish-round">
      <span class="mini-btn-magenta anim-press-save">
        <Check :size="14" />
        <span>{{ copy.finishBtn }}</span>
      </span>
      <span class="flow-arrow">→</span>
      <div class="mini-ledger-row">
        <span class="ledger-label">{{ copy.roundLabel }}</span>
        <span class="ledger-score anim-score-pop">14</span>
      </div>
    </div>

    <!-- Step 9: Crown the winner after 3 rounds -->
    <div v-else class="scene scene-winner">
      <div class="mini-rounds-trio">
        <div
          v-for="(lbl, idx) in copy.roundShort"
          :key="lbl"
          class="trio-pill"
          :class="`trio-${idx + 1}`"
        >
          <span class="trio-lbl">{{ lbl }}</span>
          <span class="trio-val">{{ [14, 18, 16][idx] }}</span>
        </div>
      </div>
      <div class="winner-trophy-badge">
        <span class="trophy-circle">
          <Trophy :size="18" color="#231433" />
        </span>
        <div class="winner-copy">
          <span class="winner-total">48</span>
          <span class="winner-label">{{ copy.winnerTag }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.demo-stage {
  width: 100%;
  height: 7.5rem;
  flex-shrink: 0;
  border-radius: 12px;
  background: var(--paper);
  border: 2px solid var(--ink);
  padding: 0.65rem 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  position: relative;
  background-image: radial-gradient(rgba(35, 20, 51, 0.08) 1px, transparent 1px);
  background-size: 12px 12px;
}

.scene {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
}

/* Shared Mini Board */
.mini-grid-3x3 {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 1.55rem);
  gap: 0.25rem;
  padding: 0.35rem;
  border-radius: 10px;
  background: var(--paper-muted);
  border: 2px solid var(--ink);
  flex-shrink: 0;
}

.mini-cell {
  width: 1.55rem;
  height: 1.55rem;
  border-radius: 5px;
  background: var(--whiteboard);
  border: 1.5px solid var(--ink);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;

  &.cell-filled {
    background: var(--whiteboard);
  }
}

.hand-word {
  font-family: var(--font-marker);
  font-size: 0.45rem;
  font-weight: 700;
  color: var(--ink);
  line-height: 1;
  white-space: nowrap;
}

.ink-squiggle {
  display: block;
  width: 0.9rem;
  height: 0.22rem;
  border-radius: 9999px;
  background: rgba(35, 20, 51, 0.45);
}

.mini-btn-magenta,
.mini-btn-gold {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.35rem 0.65rem;
  border-radius: 10px;
  border: 2px solid var(--ink);
  box-shadow: 2px 2px 0 var(--ink);
  font-size: 0.75rem;
  font-weight: 800;
  white-space: nowrap;
}

.mini-btn-magenta {
  background: var(--magenta);
  color: #FFFDF9;
}

.mini-btn-gold {
  background: var(--gold);
  color: var(--ink);
}

.side-note-stack {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.4rem;
}

/* Step 1: Roll Topic */
.scene-roll {
  justify-content: space-between;
  max-width: 22rem;
}

.mini-prompt-box {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.45rem;
}

.anim-press {
  animation: btn-tap 2.6s ease-in-out infinite;
}

.topic-reveal-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.28rem 0.6rem;
  border-radius: 9px;
  background: var(--whiteboard);
  border: 2px solid var(--ink);
  font-size: 0.78rem;
  font-weight: 800;
  color: var(--ink);
  animation: topic-pop 2.6s ease-in-out infinite;
}

.topic-dot {
  width: 0.45rem;
  height: 0.45rem;
  border-radius: 9999px;
  background: var(--magenta);
}

.sound-waves {
  display: flex;
  align-items: center;
  gap: 0.22rem;
}

.speaker-chip {
  width: 1.9rem;
  height: 1.9rem;
  border-radius: 9999px;
  background: var(--gold);
  border: 2px solid var(--ink);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.72rem;
  font-weight: 800;
  color: var(--ink);
}

.wave {
  display: inline-block;
  width: 3px;
  border-radius: 9999px;
  background: var(--magenta);
  animation: wave-pulse 1.3s ease-in-out infinite;

  &.w1 {
    height: 0.65rem;
    animation-delay: 0.1s;
  }
  &.w2 {
    height: 1.1rem;
    animation-delay: 0.25s;
  }
  &.w3 {
    height: 1.5rem;
    animation-delay: 0.4s;
  }
}

/* Step 2: Write 3 Answers */
.cell-write-1 {
  animation: cell-highlight 3s ease-in-out infinite;
  .w-1 {
    animation: fade-in-step-1 3s ease-in-out infinite;
  }
}

.cell-write-2 {
  animation: cell-highlight 3s ease-in-out infinite 0.35s;
  .w-2 {
    animation: fade-in-step-2 3s ease-in-out infinite;
  }
}

.cell-write-3 {
  animation: cell-highlight 3s ease-in-out infinite 0.7s;
  .w-3 {
    animation: fade-in-step-3 3s ease-in-out infinite;
  }
}

.topic-chip-active {
  padding: 0.2rem 0.55rem;
  border-radius: 9999px;
  background: var(--whiteboard);
  border: 2px solid var(--ink);
  font-size: 0.75rem;
  font-weight: 800;
}

.count-chip {
  padding: 0.2rem 0.55rem;
  border-radius: 9999px;
  background: var(--gold);
  border: 2px solid var(--ink);
  font-size: 0.75rem;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

/* Step 3: Fill 9 across 3 turns */
.scene-fill9 {
  gap: 1rem;
}

.player-cycle {
  display: flex;
  align-items: center;
  gap: 0.3rem;

  &.compact {
    gap: 0.2rem;
  }
}

.player-node {
  width: 1.75rem;
  height: 1.75rem;
  border-radius: 9999px;
  border: 2px solid var(--ink);
  background: var(--whiteboard);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.7rem;
  font-weight: 800;
  color: var(--ink);

  &.p-a {
    animation: active-p1 3.6s ease-in-out infinite;
  }
  &.p-b {
    animation: active-p2 3.6s ease-in-out infinite;
  }
  &.p-c {
    animation: active-p3 3.6s ease-in-out infinite;
  }
}

.turn-arrow {
  font-weight: 800;
  font-size: 0.8rem;
  color: var(--ink-soft);
}

.wave-group-1 {
  background: var(--green-tint);
  .ink-squiggle {
    animation: sq-wave-1 3.6s ease-in-out infinite;
  }
}

.wave-group-2 {
  background: var(--gold-tint);
  .ink-squiggle {
    animation: sq-wave-2 3.6s ease-in-out infinite;
  }
}

.wave-group-3 {
  background: #FCE6F3;
  .ink-squiggle {
    animation: sq-wave-3 3.6s ease-in-out infinite;
  }
}

/* Step 4: Lock Answers */
.grid-lock-anim {
  animation: board-lock-pulse 2.8s ease-in-out infinite;
}

.lock-shield {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(35, 20, 51, 0.16);
  border-radius: 8px;
  color: var(--ink);
  animation: lock-overlay 2.8s ease-in-out infinite;

  svg {
    background: var(--gold);
    padding: 0.25rem;
    width: 2rem;
    height: 2rem;
    border-radius: 9999px;
    border: 2px solid var(--ink);
    box-shadow: 2px 2px 0 var(--ink);
  }
}

.anim-press-lock {
  animation: btn-tap 2.8s ease-in-out infinite;
}

.locked-pill {
  padding: 0.2rem 0.55rem;
  border-radius: 9999px;
  background: var(--green-tint);
  border: 2px solid var(--ink);
  font-size: 0.72rem;
  font-weight: 800;
  color: var(--ink);
  animation: topic-pop 2.8s ease-in-out infinite;
}

/* Step 5: Callout Answer */
.cell-spotlight {
  animation: spotlight-cell 2.4s ease-in-out infinite;
}

.speech-callout {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.45rem;
}

.speech-bubble {
  position: relative;
  padding: 0.35rem 0.65rem;
  border-radius: 12px;
  background: var(--whiteboard);
  border: 2px solid var(--ink);
  box-shadow: 2px 2px 0 var(--ink);
  font-family: var(--font-marker);
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--ink);
  animation: bubble-bounce 2.4s ease-in-out infinite;
}

.listener-row {
  display: flex;
  gap: 0.35rem;
}

.listener-pill {
  padding: 0.15rem 0.45rem;
  border-radius: 9999px;
  background: var(--gold-tint);
  border: 1.5px solid var(--ink);
  font-size: 0.7rem;
  font-weight: 800;
  animation: listener-ping 2.4s ease-in-out infinite;
}

/* Step 6: 3 Marking Outcomes */
.scene-mark-types {
  gap: 0.55rem;
}

.outcome-card {
  flex: 1;
  max-width: 6.75rem;
  padding: 0.4rem 0.35rem;
  border-radius: 12px;
  background: var(--whiteboard);
  border: 2px solid var(--ink);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
}

.outcome-circle {
  animation: card-focus-1 3.6s ease-in-out infinite;
}
.outcome-star {
  animation: card-focus-2 3.6s ease-in-out infinite;
}
.outcome-wrong {
  animation: card-focus-3 3.6s ease-in-out infinite;
}

.outcome-square {
  position: relative;
  width: 2.1rem;
  height: 2.1rem;
  border-radius: 7px;
  border: 1.5px solid var(--ink);
  background: var(--paper);
  display: flex;
  align-items: center;
  justify-content: center;
}

.outcome-svg {
  width: 1.55rem;
  height: 1.55rem;
}

.mini-star-badge {
  position: absolute;
  top: -0.35rem;
  right: -0.35rem;
  width: 1.1rem;
  height: 1.1rem;
  border-radius: 9999px;
  background: var(--gold);
  border: 1.5px solid var(--ink);
  display: flex;
  align-items: center;
  justify-content: center;
}

.outcome-meta {
  font-size: 0.6875rem;
  font-weight: 800;
  color: var(--ink);
  line-height: 1;
}

.outcome-pts {
  padding: 0.08rem 0.4rem;
  border-radius: 9999px;
  border: 1.5px solid var(--ink);
  font-size: 0.6875rem;
  font-weight: 800;
  font-variant-numeric: tabular-nums;

  &.pts-green {
    background: var(--green-tint);
  }
  &.pts-gold {
    background: var(--gold);
  }
  &.pts-red {
    background: var(--red-tint);
  }
}

/* Step 7: Complete 9/9 marks */
.seq-svg {
  width: 1.05rem;
  height: 1.05rem;
  animation: stamp-pop 2.8s ease-in-out infinite;
  animation-delay: var(--seq-delay, 0s);
}

.done-9-pill {
  padding: 0.25rem 0.6rem;
  border-radius: 9999px;
  background: var(--green);
  color: #FFFDF9;
  border: 2px solid var(--ink);
  font-size: 0.72rem;
  font-weight: 800;
  animation: done-pulse 2.8s ease-in-out infinite;
}

/* Step 8: Finish Round */
.scene-finish-round {
  gap: 0.65rem;
}

.anim-press-save {
  animation: btn-tap 2.6s ease-in-out infinite;
}

.flow-arrow {
  font-size: 1rem;
  font-weight: 800;
  color: var(--ink-soft);
}

.mini-ledger-row {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.4rem 0.65rem;
  border-radius: 10px;
  background: var(--whiteboard);
  border: 2px solid var(--ink);
  box-shadow: 2px 2px 0 var(--ink);
}

.ledger-label {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--ink-soft);
}

.ledger-score {
  padding: 0.12rem 0.45rem;
  border-radius: 6px;
  background: var(--gold);
  border: 1.5px solid var(--ink);
  font-size: 0.85rem;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  animation: score-pop 2.6s ease-in-out infinite;
}

/* Step 9: Winner */
.scene-winner {
  gap: 0.9rem;
}

.mini-rounds-trio {
  display: flex;
  gap: 0.35rem;
}

.trio-pill {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0.3rem 0.45rem;
  border-radius: 9px;
  background: var(--whiteboard);
  border: 2px solid var(--ink);
  min-width: 2.3rem;

  &.trio-1 {
    animation: trio-lit 3s ease-in-out infinite;
  }
  &.trio-2 {
    animation: trio-lit 3s ease-in-out infinite 0.3s;
  }
  &.trio-3 {
    animation: trio-lit 3s ease-in-out infinite 0.6s;
  }
}

.trio-lbl {
  font-size: 0.625rem;
  font-weight: 700;
  color: var(--ink-soft);
}

.trio-val {
  font-size: 0.85rem;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  color: var(--ink);
}

.winner-trophy-badge {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0.65rem;
  border-radius: 12px;
  background: var(--gold);
  border: 2px solid var(--ink);
  box-shadow: 2.5px 2.5px 0 var(--ink);
  animation: winner-bounce 3s ease-in-out infinite;
}

.trophy-circle {
  width: 1.9rem;
  height: 1.9rem;
  border-radius: 9999px;
  background: var(--whiteboard);
  border: 2px solid var(--ink);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.winner-copy {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}

.winner-total {
  font-size: 0.95rem;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

.winner-label {
  font-size: 0.6875rem;
  font-weight: 800;
}

/* Keyframes */
@keyframes btn-tap {
  0%, 15% {
    transform: translate(0, 0);
    box-shadow: 2px 2px 0 var(--ink);
  }
  25%, 35% {
    transform: translate(2px, 2px);
    box-shadow: 0 0 0 var(--ink);
  }
  45%, 100% {
    transform: translate(0, 0);
    box-shadow: 2px 2px 0 var(--ink);
  }
}

@keyframes topic-pop {
  0%, 22% {
    opacity: 0.25;
    transform: translateY(4px) scale(0.95);
  }
  38%, 85% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  100% {
    opacity: 0.25;
    transform: translateY(4px) scale(0.95);
  }
}

@keyframes wave-pulse {
  0%, 100% {
    opacity: 0.3;
    transform: scaleY(0.65);
  }
  50% {
    opacity: 1;
    transform: scaleY(1);
  }
}

@keyframes cell-highlight {
  0%, 15% {
    background: var(--whiteboard);
  }
  30%, 80% {
    background: var(--gold-tint);
  }
  100% {
    background: var(--whiteboard);
  }
}

@keyframes fade-in-step-1 {
  0%, 12% { opacity: 0; transform: scale(0.75); }
  25%, 88% { opacity: 1; transform: scale(1); }
  100% { opacity: 0; }
}

@keyframes fade-in-step-2 {
  0%, 30% { opacity: 0; transform: scale(0.75); }
  43%, 88% { opacity: 1; transform: scale(1); }
  100% { opacity: 0; }
}

@keyframes fade-in-step-3 {
  0%, 48% { opacity: 0; transform: scale(0.75); }
  61%, 88% { opacity: 1; transform: scale(1); }
  100% { opacity: 0; }
}

@keyframes active-p1 {
  0%, 32% { background: var(--gold); transform: scale(1.08); }
  36%, 100% { background: var(--whiteboard); transform: scale(1); }
}

@keyframes active-p2 {
  0%, 32% { background: var(--whiteboard); transform: scale(1); }
  34%, 64% { background: var(--gold); transform: scale(1.08); }
  68%, 100% { background: var(--whiteboard); transform: scale(1); }
}

@keyframes active-p3 {
  0%, 64% { background: var(--whiteboard); transform: scale(1); }
  66%, 96% { background: var(--gold); transform: scale(1.08); }
  100% { background: var(--whiteboard); transform: scale(1); }
}

@keyframes sq-wave-1 {
  0%, 10% { opacity: 0.15; transform: scaleX(0.4); }
  22%, 90% { opacity: 1; transform: scaleX(1); }
  100% { opacity: 0.15; }
}

@keyframes sq-wave-2 {
  0%, 36% { opacity: 0.15; transform: scaleX(0.4); }
  48%, 90% { opacity: 1; transform: scaleX(1); }
  100% { opacity: 0.15; }
}

@keyframes sq-wave-3 {
  0%, 66% { opacity: 0.15; transform: scaleX(0.4); }
  78%, 90% { opacity: 1; transform: scaleX(1); }
  100% { opacity: 0.15; }
}

@keyframes board-lock-pulse {
  0%, 28% { transform: scale(1); }
  36% { transform: scale(0.97); }
  45%, 100% { transform: scale(1); }
}

@keyframes lock-overlay {
  0%, 25% { opacity: 0; transform: scale(0.8); }
  40%, 85% { opacity: 1; transform: scale(1); }
  100% { opacity: 0; transform: scale(0.8); }
}

@keyframes spotlight-cell {
  0%, 100% { background: var(--whiteboard); }
  35%, 70% { background: var(--gold); }
}

@keyframes bubble-bounce {
  0%, 15% { opacity: 0.4; transform: translateY(4px) scale(0.95); }
  35%, 75% { opacity: 1; transform: translateY(0) scale(1); }
  100% { opacity: 0.4; transform: translateY(4px) scale(0.95); }
}

@keyframes listener-ping {
  0%, 30% { transform: scale(1); }
  50% { transform: scale(1.08); background: var(--gold); }
  75%, 100% { transform: scale(1); }
}

@keyframes card-focus-1 {
  0%, 30% { transform: translateY(-3px); box-shadow: 2.5px 2.5px 0 var(--ink); }
  35%, 100% { transform: translateY(0); box-shadow: none; }
}

@keyframes card-focus-2 {
  0%, 32% { transform: translateY(0); box-shadow: none; }
  35%, 64% { transform: translateY(-3px); box-shadow: 2.5px 2.5px 0 var(--ink); }
  68%, 100% { transform: translateY(0); box-shadow: none; }
}

@keyframes card-focus-3 {
  0%, 65% { transform: translateY(0); box-shadow: none; }
  68%, 96% { transform: translateY(-3px); box-shadow: 2.5px 2.5px 0 var(--ink); }
  100% { transform: translateY(0); box-shadow: none; }
}

@keyframes stamp-pop {
  0%, 12% { opacity: 0.2; transform: scale(0.5); }
  25%, 88% { opacity: 1; transform: scale(1); }
  100% { opacity: 0.2; transform: scale(0.5); }
}

@keyframes done-pulse {
  0%, 60% { transform: scale(1); }
  72% { transform: scale(1.07); }
  85%, 100% { transform: scale(1); }
}

@keyframes score-pop {
  0%, 25% { opacity: 0.25; transform: scale(0.8); }
  40%, 85% { opacity: 1; transform: scale(1.08); }
  92%, 100% { opacity: 0.25; transform: scale(0.8); }
}

@keyframes trio-lit {
  0%, 20% { background: var(--whiteboard); }
  35%, 85% { background: var(--green-tint); }
  100% { background: var(--whiteboard); }
}

@keyframes winner-bounce {
  0%, 50% { transform: scale(0.95); }
  65% { transform: scale(1.06) rotate(-1.5deg); }
  80%, 100% { transform: scale(1) rotate(0deg); }
}
</style>

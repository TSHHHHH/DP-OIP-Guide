<script setup lang="ts">
import { computed, ref, watch } from 'vue'

type Pair = {
  id: string
  label: string
  us: string
  metric: string
  toMetric: (v: number) => number
  toUs: (v: number) => number
  start: number
}

const pairs: Pair[] = [
  { id: 'temp', label: 'Temperature', us: '°F', metric: '°C',
    toMetric: (f) => ((f - 32) * 5) / 9, toUs: (c) => (c * 9) / 5 + 32, start: 70 },
  { id: 'dist', label: 'Distance', us: 'mi', metric: 'km',
    toMetric: (v) => v * 1.609344, toUs: (v) => v / 1.609344, start: 1 },
  { id: 'weight', label: 'Weight', us: 'lb', metric: 'kg',
    toMetric: (v) => v * 0.45359237, toUs: (v) => v / 0.45359237, start: 1 },
  { id: 'vol', label: 'Volume', us: 'gal', metric: 'L',
    toMetric: (v) => v * 3.785411784, toUs: (v) => v / 3.785411784, start: 1 },
  { id: 'len', label: 'Length', us: 'ft', metric: 'cm',
    toMetric: (v) => v * 30.48, toUs: (v) => v / 30.48, start: 1 },
  { id: 'liq', label: 'Drinks', us: 'fl oz', metric: 'mL',
    toMetric: (v) => v * 29.5735, toUs: (v) => v / 29.5735, start: 12 },
]

const activeId = ref(pairs[0].id)
const active = computed(() => pairs.find((p) => p.id === activeId.value)!)

const round = (n: number) => (Number.isFinite(n) ? String(Math.round(n * 100) / 100) : '')

const usValue = ref(String(pairs[0].start))
const metricValue = ref(round(pairs[0].toMetric(pairs[0].start)))

function fromUs(raw: string) {
  usValue.value = raw
  const n = parseFloat(raw)
  metricValue.value = raw.trim() === '' || Number.isNaN(n) ? '' : round(active.value.toMetric(n))
}

function fromMetric(raw: string) {
  metricValue.value = raw
  const n = parseFloat(raw)
  usValue.value = raw.trim() === '' || Number.isNaN(n) ? '' : round(active.value.toUs(n))
}

watch(activeId, () => fromUs(String(active.value.start)))
</script>

<template>
  <div class="uc">
    <div class="uc-tabs" role="tablist" aria-label="Unit type">
      <button
        v-for="p in pairs"
        :key="p.id"
        type="button"
        role="tab"
        :aria-selected="p.id === activeId"
        :class="{ on: p.id === activeId }"
        @click="activeId = p.id"
      >
        {{ p.label }}
      </button>
    </div>

    <div class="uc-row">
      <label class="uc-field">
        <input
          type="number"
          inputmode="decimal"
          step="any"
          :value="usValue"
          :aria-label="`Value in ${active.us}`"
          @input="fromUs(($event.target as HTMLInputElement).value)"
        />
        <span>{{ active.us }}</span>
      </label>
      <span class="uc-eq" aria-hidden="true">=</span>
      <label class="uc-field">
        <input
          type="number"
          inputmode="decimal"
          step="any"
          :value="metricValue"
          :aria-label="`Value in ${active.metric}`"
          @input="fromMetric(($event.target as HTMLInputElement).value)"
        />
        <span>{{ active.metric }}</span>
      </label>
    </div>
  </div>
</template>

<style scoped>
.uc {
  margin: 16px 0;
  padding: 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}
.uc-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}
.uc-tabs button {
  min-height: 40px;
  padding: 0 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 20px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 14px;
  font-weight: 500;
}
.uc-tabs button.on {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}
.uc-row {
  display: flex;
  align-items: center;
  gap: 12px;
}
.uc-field {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
  padding: 0 12px;
}
.uc-field:focus-within {
  border-color: var(--vp-c-brand-1);
}
.uc-field input {
  flex: 1;
  min-width: 0;
  height: 48px;
  /* 16px or larger stops iOS from zooming in on focus */
  font-size: 18px;
  font-variant-numeric: tabular-nums;
  background: transparent;
  color: var(--vp-c-text-1);
}
.uc-field span {
  color: var(--vp-c-text-2);
  font-size: 15px;
  white-space: nowrap;
}
.uc-eq {
  color: var(--vp-c-text-3);
  font-size: 18px;
}
@media (max-width: 480px) {
  .uc-row {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
  }
  .uc-eq {
    text-align: center;
  }
}
</style>

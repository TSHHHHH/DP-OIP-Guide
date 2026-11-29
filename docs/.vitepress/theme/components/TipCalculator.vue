<script setup lang="ts">
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{ taxRate?: number }>(), { taxRate: 10.3 })

const price = ref<string>('')
const tax = ref<string>(String(props.taxRate))
const tipChoices = [0, 15, 18, 20]
const tip = ref<number>(15)
const customTip = ref<string>('')
const people = ref<number>(1)

const num = (s: string) => {
  const n = parseFloat(s)
  return Number.isFinite(n) && n >= 0 ? n : 0
}

const tipPct = computed(() => (customTip.value.trim() !== '' ? num(customTip.value) : tip.value))
const subtotal = computed(() => num(price.value))
const taxAmt = computed(() => (subtotal.value * num(tax.value)) / 100)
// In the USA, the tip is normally calculated on the price before tax.
const tipAmt = computed(() => (subtotal.value * tipPct.value) / 100)
const total = computed(() => subtotal.value + taxAmt.value + tipAmt.value)
const each = computed(() => total.value / Math.max(1, people.value))

const usd = (n: number) => `$${n.toFixed(2)}`

function pickTip(t: number) {
  tip.value = t
  customTip.value = ''
}
</script>

<template>
  <div class="tc">
    <label class="tc-label" for="tc-price">Price on the menu or bill (before tax)</label>
    <div class="tc-money">
      <span>$</span>
      <input id="tc-price" v-model="price" type="number" inputmode="decimal" step="any" min="0" placeholder="0.00" />
    </div>

    <div class="tc-label">Tip</div>
    <div class="tc-chips">
      <button
        v-for="t in tipChoices"
        :key="t"
        type="button"
        :class="{ on: customTip.trim() === '' && tip === t }"
        @click="pickTip(t)"
      >
        {{ t === 0 ? 'No tip' : `${t}%` }}
      </button>
      <label class="tc-custom" :class="{ on: customTip.trim() !== '' }">
        <input v-model="customTip" type="number" inputmode="decimal" step="any" min="0" placeholder="Other" aria-label="Other tip percent" />
        <span>%</span>
      </label>
    </div>

    <div class="tc-row2">
      <div>
        <label class="tc-label" for="tc-tax">Sales tax %</label>
        <input id="tc-tax" v-model="tax" class="tc-small" type="number" inputmode="decimal" step="any" min="0" />
      </div>
      <div>
        <div class="tc-label">People</div>
        <div class="tc-stepper">
          <button type="button" aria-label="Fewer people" :disabled="people <= 1" @click="people = Math.max(1, people - 1)">−</button>
          <output aria-live="polite">{{ people }}</output>
          <button type="button" aria-label="More people" @click="people = Math.min(50, people + 1)">+</button>
        </div>
      </div>
    </div>

    <dl class="tc-result">
      <div><dt>Price</dt><dd>{{ usd(subtotal) }}</dd></div>
      <div><dt>Tax ({{ num(tax) }}%)</dt><dd>{{ usd(taxAmt) }}</dd></div>
      <div><dt>Tip ({{ tipPct }}%)</dt><dd>{{ usd(tipAmt) }}</dd></div>
      <div class="tc-total"><dt>Total</dt><dd>{{ usd(total) }}</dd></div>
      <div v-if="people > 1" class="tc-each"><dt>Each person pays</dt><dd>{{ usd(each) }}</dd></div>
    </dl>
  </div>
</template>

<style scoped>
.tc {
  margin: 16px 0;
  padding: 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}
.tc-label {
  display: block;
  margin: 12px 0 6px;
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-text-2);
}
.tc-label:first-child { margin-top: 0; }
.tc-money,
.tc-custom,
.tc-small {
  display: flex;
  align-items: center;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
}
.tc-money { padding: 0 12px; }
.tc-money span { color: var(--vp-c-text-2); font-size: 20px; }
.tc-money input {
  flex: 1;
  min-width: 0;
  height: 52px;
  padding-left: 6px;
  font-size: 22px;
  font-variant-numeric: tabular-nums;
}
.tc-money:focus-within,
.tc-custom:focus-within,
.tc-small:focus { border-color: var(--vp-c-brand-1); }
.tc-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.tc-chips button,
.tc-custom {
  min-height: 44px;
  padding: 0 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 22px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 15px;
  font-weight: 500;
}
.tc-chips button.on,
.tc-custom.on {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}
.tc-custom { padding: 0 12px; }
.tc-custom input { width: 56px; font-size: 16px; background: transparent; color: inherit; }
.tc-row2 { display: flex; gap: 16px; flex-wrap: wrap; }
.tc-row2 > div { flex: 1; min-width: 130px; }
.tc-small { width: 100%; height: 44px; padding: 0 12px; font-size: 16px; }
.tc-stepper { display: flex; align-items: center; gap: 8px; }
.tc-stepper button {
  width: 44px;
  height: 44px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
  font-size: 20px;
}
.tc-stepper button:disabled { opacity: 0.4; }
.tc-stepper output { min-width: 28px; text-align: center; font-size: 18px; font-variant-numeric: tabular-nums; }
.tc-result {
  margin: 16px 0 0;
  padding-top: 12px;
  border-top: 1px solid var(--vp-c-divider);
}
.tc-result div { display: flex; justify-content: space-between; padding: 4px 0; }
.tc-result dt { color: var(--vp-c-text-2); }
.tc-result dd { margin: 0; font-variant-numeric: tabular-nums; }
.tc-total { font-size: 20px; font-weight: 600; }
.tc-total dt { color: var(--vp-c-text-1); }
.tc-each { color: var(--vp-c-brand-1); font-weight: 600; }
.tc-each dt { color: inherit; }
</style>

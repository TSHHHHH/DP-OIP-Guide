<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'

type Item = string | { label: string; note?: string }

const props = defineProps<{
  /** Unique name. The ticks are saved in the browser under this name. */
  id: string
  items: Item[]
}>()

const key = `oip-checklist:${props.id}`
const list = computed(() =>
  props.items.map((it) => (typeof it === 'string' ? { label: it, note: '' } : { note: '', ...it })),
)
const done = ref<boolean[]>(list.value.map(() => false))
const count = computed(() => done.value.filter(Boolean).length)

onMounted(() => {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? '[]')
    if (Array.isArray(saved)) done.value = list.value.map((_, i) => saved[i] === true)
  } catch {
    /* ignore damaged data */
  }
})

watch(
  done,
  (v) => {
    try {
      localStorage.setItem(key, JSON.stringify(v))
    } catch {
      /* private mode: ticks are not saved */
    }
  },
  { deep: true },
)

function reset() {
  done.value = list.value.map(() => false)
}
</script>

<template>
  <div class="cl">
    <div class="cl-head">
      <div class="cl-bar" role="progressbar" :aria-valuenow="count" aria-valuemin="0" :aria-valuemax="list.length">
        <span :style="{ width: `${(count / list.length) * 100}%` }" />
      </div>
      <span class="cl-count">{{ count }} of {{ list.length }}</span>
      <button v-if="count > 0" type="button" class="cl-reset" @click="reset">Clear</button>
    </div>
    <ul>
      <li v-for="(it, i) in list" :key="i" :class="{ done: done[i] }">
        <label>
          <input v-model="done[i]" type="checkbox" />
          <span>
            <strong>{{ it.label }}</strong>
            <small v-if="it.note">{{ it.note }}</small>
          </span>
        </label>
      </li>
    </ul>
    <p class="cl-foot">Your ticks are saved on this device only.</p>
  </div>
</template>

<style scoped>
.cl {
  margin: 16px 0;
  padding: 12px 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}
.cl-head { display: flex; align-items: center; gap: 12px; margin-bottom: 4px; }
.cl-bar { flex: 1; height: 6px; border-radius: 3px; background: var(--vp-c-divider); overflow: hidden; }
.cl-bar span { display: block; height: 100%; background: var(--vp-c-brand-1); transition: width 0.2s; }
.cl-count { font-size: 14px; color: var(--vp-c-text-2); font-variant-numeric: tabular-nums; white-space: nowrap; }
.cl-reset { font-size: 14px; color: var(--vp-c-brand-1); min-height: 36px; padding: 0 4px; }
.cl ul { list-style: none; margin: 0; padding: 0; }
.cl li { margin: 0; border-bottom: 1px solid var(--vp-c-divider); }
.cl li:last-child { border-bottom: 0; }
.cl label { display: flex; gap: 12px; padding: 12px 0; cursor: pointer; align-items: flex-start; }
.cl input { width: 22px; height: 22px; margin-top: 1px; flex: none; accent-color: var(--vp-c-brand-1); }
.cl strong { display: block; font-weight: 500; line-height: 1.4; }
.cl small { display: block; margin-top: 2px; font-size: 14px; line-height: 1.5; color: var(--vp-c-text-2); }
.cl li.done strong { color: var(--vp-c-text-3); text-decoration: line-through; }
.cl-foot { margin: 4px 0 0; font-size: 13px; color: var(--vp-c-text-3); }
</style>

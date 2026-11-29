<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const zones = [
  { tz: 'Asia/Singapore', label: 'Singapore', flag: '🇸🇬' },
  { tz: 'America/Los_Angeles', label: 'Redmond', flag: '🇺🇸' },
]

const now = ref<Date | null>(null)
let timer: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  now.value = new Date()
  timer = setInterval(() => (now.value = new Date()), 15_000)
})
onBeforeUnmount(() => clearInterval(timer))

const time = (d: Date, tz: string) =>
  d.toLocaleTimeString('en-SG', { timeZone: tz, hour: 'numeric', minute: '2-digit', hour12: true })
const day = (d: Date, tz: string) =>
  d.toLocaleDateString('en-SG', { timeZone: tz, weekday: 'short', day: 'numeric', month: 'short' })

// Offset of a time zone from UTC, in minutes, at a given moment.
function offset(d: Date, tz: string) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      hourCycle: 'h23',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
      .formatToParts(d)
      .map((p) => [p.type, p.value]),
  )
  const asUtc = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute)
  return Math.round((asUtc - d.getTime()) / 60000)
}

const diff = computed(() => {
  if (!now.value) return null
  return (offset(now.value, zones[0].tz) - offset(now.value, zones[1].tz)) / 60
})

// Hour in Singapore, to suggest a good time to call home.
const sgHour = computed(() =>
  now.value
    ? +new Intl.DateTimeFormat('en-US', { timeZone: zones[0].tz, hour: 'numeric', hourCycle: 'h23' }).format(now.value)
    : null,
)
const callTip = computed(() => {
  const h = sgHour.value
  if (h === null) return ''
  if (h >= 23 || h < 7) return 'It is night in Singapore. Your family is probably asleep.'
  return 'It is a good time to call home.'
})
</script>

<template>
  <div class="clk">
    <div class="clk-title">Time now</div>
    <div class="clk-grid">
      <div v-for="z in zones" :key="z.tz" class="clk-zone">
        <span class="clk-label"><span aria-hidden="true">{{ z.flag }}</span> {{ z.label }}</span>
        <span class="clk-time">{{ now ? time(now, z.tz) : '--:--' }}</span>
        <span class="clk-day">{{ now ? day(now, z.tz) : '' }}</span>
      </div>
    </div>
    <p v-if="diff !== null" class="clk-diff">
      Singapore is <strong>{{ diff }} hours</strong> ahead of Redmond.
      <span class="clk-note">(15 hours in summer, 16 hours in winter.)</span>
    </p>
    <p v-if="callTip" class="clk-tip">{{ callTip }}</p>
  </div>
</template>

<style scoped>
.clk {
  padding: 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}
.clk-title { font-size: 14px; font-weight: 500; color: var(--vp-c-text-2); }
.clk-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 8px; }
.clk-zone { display: flex; flex-direction: column; }
.clk-label { font-size: 14px; color: var(--vp-c-text-2); }
.clk-time { font-size: 26px; font-weight: 600; font-variant-numeric: tabular-nums; line-height: 1.3; }
.clk-day { font-size: 13px; color: var(--vp-c-text-3); }
.clk-diff { margin: 12px 0 0; font-size: 14px; line-height: 1.5; }
.clk-note { color: var(--vp-c-text-3); }
.clk-tip { margin: 4px 0 0; font-size: 14px; color: var(--vp-c-brand-1); }
</style>

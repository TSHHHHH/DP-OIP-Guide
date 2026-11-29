<script setup lang="ts">
import { onMounted, ref } from 'vue'

// Weather from Open-Meteo (free, no API key): https://open-meteo.com
const LAT = 47.674
const LNG = -122.1215

type Day = { date: string; code: number; max: number; min: number; rain: number }
type Now = { temp: number; code: number; wind: number }

const now = ref<Now | null>(null)
const days = ref<Day[]>([])
const state = ref<'loading' | 'ok' | 'error'>('loading')

const codes: Record<number, [string, string]> = {
  0: ['☀️', 'Clear'],
  1: ['🌤️', 'Mostly clear'],
  2: ['⛅', 'Partly cloudy'],
  3: ['☁️', 'Cloudy'],
  45: ['🌫️', 'Fog'],
  48: ['🌫️', 'Fog'],
  51: ['🌦️', 'Light drizzle'],
  53: ['🌦️', 'Drizzle'],
  55: ['🌧️', 'Heavy drizzle'],
  61: ['🌦️', 'Light rain'],
  63: ['🌧️', 'Rain'],
  65: ['🌧️', 'Heavy rain'],
  71: ['🌨️', 'Light snow'],
  73: ['🌨️', 'Snow'],
  75: ['❄️', 'Heavy snow'],
  80: ['🌦️', 'Showers'],
  81: ['🌧️', 'Showers'],
  82: ['⛈️', 'Heavy showers'],
  95: ['⛈️', 'Thunderstorm'],
  96: ['⛈️', 'Thunderstorm'],
  99: ['⛈️', 'Thunderstorm'],
}
const icon = (c: number) => (codes[c] ?? ['🌡️', ''])[0]
const label = (c: number) => (codes[c] ?? ['', 'Unknown'])[1]
const f = (c: number) => Math.round((c * 9) / 5 + 32)
const c0 = (c: number) => Math.round(c)

function dayName(iso: string, i: number) {
  if (i === 0) return 'Today'
  if (i === 1) return 'Tomorrow'
  return new Date(`${iso}T12:00:00`).toLocaleDateString('en-SG', { weekday: 'short' })
}

onMounted(async () => {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LNG}` +
    '&current=temperature_2m,weather_code,wind_speed_10m' +
    '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max' +
    '&timezone=America%2FLos_Angeles&forecast_days=3'
  try {
    const r = await fetch(url)
    if (!r.ok) throw new Error(String(r.status))
    const d = await r.json()
    now.value = { temp: d.current.temperature_2m, code: d.current.weather_code, wind: d.current.wind_speed_10m }
    days.value = d.daily.time.map((t: string, i: number) => ({
      date: t,
      code: d.daily.weather_code[i],
      max: d.daily.temperature_2m_max[i],
      min: d.daily.temperature_2m_min[i],
      rain: d.daily.precipitation_probability_max[i] ?? 0,
    }))
    state.value = 'ok'
  } catch {
    state.value = 'error'
  }
})
</script>

<template>
  <div class="wx">
    <div class="wx-title">Weather in Redmond now</div>
    <p v-if="state === 'loading'" class="wx-msg">Loading the forecast…</p>
    <p v-else-if="state === 'error'" class="wx-msg">
      The forecast is not available. Check your internet connection.
    </p>
    <template v-else-if="now">
      <div class="wx-now">
        <span class="wx-icon" aria-hidden="true">{{ icon(now.code) }}</span>
        <span class="wx-temp">{{ c0(now.temp) }}°C</span>
        <span class="wx-sub">{{ f(now.temp) }}°F · {{ label(now.code) }}</span>
      </div>
      <ul class="wx-days">
        <li v-for="(d, i) in days" :key="d.date">
          <span class="wx-day">{{ dayName(d.date, i) }}</span>
          <span aria-hidden="true">{{ icon(d.code) }}</span>
          <span class="wx-range">{{ c0(d.min) }}–{{ c0(d.max) }}°C</span>
          <span class="wx-rain" :title="`${d.rain}% chance of rain`">💧 {{ d.rain }}%</span>
        </li>
      </ul>
      <p v-if="days[0] && days[0].max - days[0].min >= 10" class="wx-tip">
        Big change between day and night today. Bring a jacket.
      </p>
    </template>
    <a class="wx-src" href="https://open-meteo.com/" target="_blank" rel="noopener">Weather data by Open-Meteo</a>
  </div>
</template>

<style scoped>
.wx {
  padding: 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}
.wx-title { font-size: 14px; font-weight: 500; color: var(--vp-c-text-2); }
.wx-msg { margin: 8px 0 0; font-size: 14px; color: var(--vp-c-text-2); }
.wx-now { display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px 10px; margin: 6px 0 10px; }
.wx-icon { font-size: 28px; align-self: center; }
.wx-temp { font-size: 32px; font-weight: 600; font-variant-numeric: tabular-nums; }
.wx-sub { color: var(--vp-c-text-2); font-size: 14px; }
.wx-days { list-style: none; margin: 0; padding: 0; }
.wx-days li {
  display: grid;
  grid-template-columns: 1fr auto auto auto;
  gap: 10px;
  align-items: center;
  margin: 0;
  padding: 6px 0;
  border-top: 1px solid var(--vp-c-divider);
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}
.wx-range { min-width: 72px; text-align: right; }
.wx-rain { min-width: 52px; text-align: right; color: var(--vp-c-text-2); }
.wx-tip { margin: 8px 0 0; font-size: 14px; color: var(--vp-c-brand-1); }
.wx-src { display: inline-block; margin-top: 8px; font-size: 12px; color: var(--vp-c-text-3); }
</style>

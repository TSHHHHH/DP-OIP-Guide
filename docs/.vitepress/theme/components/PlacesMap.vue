<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import type { Map as LMap, LayerGroup } from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { categories, places, type Category } from '../data/redmond-places'

const el = ref<HTMLElement | null>(null)
const map = shallowRef<LMap | null>(null)
const layer = shallowRef<LayerGroup | null>(null)

const usedCats = [...new Set(places.map((p) => p.category))] as Category[]
const active = ref<Set<Category>>(new Set(usedCats))
const hideCarOnly = ref(false)
const isTouch = ref(false)

const visible = computed(() =>
  places.filter((p) => active.value.has(p.category) && !(hideCarOnly.value && p.car)),
)

function toggle(c: Category) {
  const next = new Set(active.value)
  next.has(c) ? next.delete(c) : next.add(c)
  active.value = next
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]!)

const gmaps = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`

let L: typeof import('leaflet') | null = null

function draw() {
  if (!L || !map.value || !layer.value) return
  layer.value.clearLayers()
  for (const p of visible.value) {
    const color = categories[p.category].color
    L.circleMarker([p.lat, p.lng], {
      radius: p.category === 'campus' ? 11 : 9,
      color: '#fff',
      weight: 2,
      fillColor: color,
      fillOpacity: 1,
    })
      .bindPopup(
        `<strong>${esc(p.name)}</strong>` +
          (p.note ? `<br>${esc(p.note)}` : '') +
          (p.car ? '<br><em>Hard to reach without a car</em>' : '') +
          `<br><a href="${gmaps(p.address)}" target="_blank" rel="noopener">Directions in Google Maps</a>`,
      )
      .addTo(layer.value)
  }
}

function fitAll() {
  if (!L || !map.value || visible.value.length === 0) return
  map.value.fitBounds(L.latLngBounds(visible.value.map((p) => [p.lat, p.lng])), { padding: [24, 24] })
}

onMounted(async () => {
  L = await import('leaflet')
  isTouch.value = L.Browser.mobile
  if (!el.value) return
  map.value = L.map(el.value, {
    // On phones, one finger scrolls the page. Use two fingers to move or zoom the map.
    dragging: !L.Browser.mobile,
    scrollWheelZoom: false,
    tapHold: false,
  })
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(map.value)
  layer.value = L.layerGroup().addTo(map.value)
  // Start on the places near Redmond. "Show all" also includes the stores in Bellevue.
  const near = places.filter((p) => !p.car)
  map.value.fitBounds(L.latLngBounds(near.map((p) => [p.lat, p.lng])), { padding: [36, 36] })
  draw()
})

watch(visible, draw)

onBeforeUnmount(() => map.value?.remove())
</script>

<template>
  <div class="pm">
    <div class="pm-filters">
      <button
        v-for="c in usedCats"
        :key="c"
        type="button"
        :class="{ on: active.has(c) }"
        :aria-pressed="active.has(c)"
        @click="toggle(c)"
      >
        <i :style="{ background: categories[c].color }" />{{ categories[c].label }}
      </button>
      <button type="button" :class="{ on: hideCarOnly }" :aria-pressed="hideCarOnly" @click="hideCarOnly = !hideCarOnly">
        Walk or bus only
      </button>
    </div>
    <div ref="el" class="pm-map" role="region" aria-label="Map of places in Redmond" />
    <div class="pm-foot">
      <span>{{ isTouch ? 'Use two fingers to move the map. Tap a dot for details.' : 'Click a dot for details.' }}</span>
      <button type="button" @click="fitAll">Show all</button>
    </div>
  </div>
</template>

<style scoped>
.pm { margin: 16px 0; }
.pm-filters { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; }
.pm-filters button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 40px;
  padding: 0 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 20px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-3);
  font-size: 14px;
  font-weight: 500;
}
.pm-filters button.on {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-text-1);
}
.pm-filters i { width: 10px; height: 10px; border-radius: 50%; display: inline-block; }
.pm-filters button:not(.on) i { opacity: 0.35; }
.pm-map {
  height: 420px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  z-index: 0;
}
@media (max-width: 640px) {
  .pm-map { height: 360px; }
}
.pm-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-top: 8px;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.pm-foot button { color: var(--vp-c-brand-1); font-weight: 500; min-height: 36px; white-space: nowrap; }
.pm :deep(.leaflet-popup-content) { font-size: 14px; line-height: 1.5; }
.pm :deep(.leaflet-popup-content a) { color: #c8102e; }
</style>

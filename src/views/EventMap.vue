<template>
  <div style="display:flex; flex-direction:column; height:100%; position:relative;">
    <!-- Filter Bar -->
    <div class="filter-bar">
      <button
        class="filter-chip"
        :class="{ active: activeTime === tf }"
        v-for="tf in timeFilters"
        :key="tf"
        @click="activeTime = activeTime === tf ? null : tf"
      >{{ tf }}</button>
      <div class="filter-divider"></div>
      <button
        class="filter-chip"
        :class="{ active: activeType === tp }"
        v-for="tp in typeFilters"
        :key="tp"
        @click="activeType = activeType === tp ? null : tp"
      >{{ tp }}</button>
    </div>

    <!-- Map -->
    <div class="map-wrap" style="flex:1; position:relative;">
      <div ref="mapEl" style="height:100%; width:100%;"></div>
      <!-- 季节色调遮罩 -->
      <Transition name="overlay-fade">
        <div
          v-if="showSeasonLayer"
          class="season-map-overlay"
          :style="{ background: seasonOverlayColor }"
        ></div>
      </Transition>
    </div>

    <!-- 季节图层浮动按钮 -->
    <button class="season-layer-fab" :class="{ on: showSeasonLayer }" @click="toggleSeasonLayer">
      <span class="fab-emoji">{{ currentSeasonData.emoji }}</span>
      <span class="fab-label">{{ showSeasonLayer ? t('seasonLayerOff') : t('seasonLayer') }}</span>
    </button>

    <!-- 季节图层面板（展开时显示） -->
    <Transition name="panel-slide">
      <div v-if="showSeasonLayer" class="season-panel">
        <div class="season-panel-tabs">
          <button
            v-for="s in seasons"
            :key="s.key"
            class="season-panel-tab"
            :class="{ active: activeSeason === s.key }"
            :style="activeSeason === s.key ? { background: seasonData[s.key].gradient, color: '#fff', borderColor: 'transparent' } : {}"
            @click="activeSeason = s.key"
          >{{ s.emoji }} {{ t(`season.${s.key}`) }}</button>
        </div>
        <div class="season-panel-desc" :style="{ background: currentSeasonData.gradient }">
          {{ t(`season_desc.${activeSeason}`) }}
        </div>
      </div>
    </Transition>

    <!-- Bottom Sheet -->
    <BottomSheet v-if="selectedEvent" :event="selectedEvent" @close="selectedEvent = null" />
    <SeasonSpotSheet v-if="selectedSpot" :spot="selectedSpot" :accent="currentSeasonData.accent" @close="selectedSpot = null" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import L from 'leaflet'
import { events } from '../data/events.js'
import { seasonData, getCurrentSeason } from '../data/seasons.js'
import BottomSheet from '../components/BottomSheet.vue'
import SeasonSpotSheet from '../components/SeasonSpotSheet.vue'

const { t, locale } = useI18n()
const mapEl = ref(null)
const selectedEvent = ref(null)
const selectedSpot = ref(null)
const showSeasonLayer = ref(false)
const activeSeason = ref(getCurrentSeason())
let map = null
let eventMarkerLayer = null
let seasonMarkerLayer = null

// Filter state
const activeTime = ref(null)
const activeType = ref(null)

const typeColors = {
  festival: '#e74c3c', food: '#e67e22', music: '#8e44ad',
  nature: '#27ae60', sport: '#3498db', art: '#16a085', fireworks: '#f39c12',
}
const typeEmojis = {
  festival: '🎉', food: '🍜', music: '🎵',
  nature: '🌿', sport: '⚽', art: '🎨', fireworks: '🎆',
}

const seasons = [
  { key: 'spring', emoji: '🌸' },
  { key: 'summer', emoji: '🏄' },
  { key: 'autumn', emoji: '🍁' },
  { key: 'winter', emoji: '❄️' },
]

const currentSeasonData = computed(() => seasonData[activeSeason.value])

const seasonOverlayColors = {
  spring: 'rgba(255, 150, 180, 0.22)',
  summer: 'rgba(60, 200, 110, 0.18)',
  autumn: 'rgba(240, 180, 30, 0.20)',
  winter: 'rgba(70, 110, 230, 0.20)',
}
const seasonOverlayColor = computed(() => seasonOverlayColors[activeSeason.value])

const timeFilters = computed(() => [
  t('filter.today'), t('filter.week'), t('filter.month'),
])
const typeFilters = computed(() => [
  t('filter.fireworks'), t('filter.festival'), t('filter.food'), t('filter.music'),
  t('filter.nature'), t('filter.sport'), t('filter.art'),
])
const typeKeyMap = computed(() => ({
  [t('filter.festival')]: 'festival',
  [t('filter.food')]: 'food',
  [t('filter.music')]: 'music',
  [t('filter.nature')]: 'nature',
  [t('filter.sport')]: 'sport',
  [t('filter.art')]: 'art',
  [t('filter.fireworks')]: 'fireworks',
}))

const filteredEvents = computed(() => {
  let list = [...events]
  const today = new Date(); today.setHours(0, 0, 0, 0)

  if (activeTime.value) {
    list = list.filter(e => {
      const start = new Date(e.startDate)
      const end = new Date(e.endDate)
      if (activeTime.value === t('filter.today')) return start <= today && end >= today
      if (activeTime.value === t('filter.week')) {
        const weekEnd = new Date(today); weekEnd.setDate(today.getDate() + 7)
        return start <= weekEnd && end >= today
      }
      if (activeTime.value === t('filter.month')) {
        const monthEnd = new Date(today); monthEnd.setDate(today.getDate() + 30)
        return start <= monthEnd && end >= today
      }
      return true
    })
  }
  if (activeType.value) {
    const key = typeKeyMap.value[activeType.value]
    if (key) list = list.filter(e => e.type === key)
  }
  return list
})

function createEventIcon(event) {
  const color = typeColors[event.type] || '#64748b'
  const emoji = typeEmojis[event.type] || '📌'
  return L.divIcon({
    html: `<div style="width:36px;height:36px;background:${color};border-radius:50% 50% 50% 0;transform:rotate(-45deg);display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px ${color}66;border:2.5px solid rgba(255,255,255,0.9);"><span style="transform:rotate(45deg);font-size:16px;">${emoji}</span></div>`,
    className: '',
    iconSize: [36, 36],
    iconAnchor: [18, 36],
  })
}

function createSeasonIcon(spot, accent) {
  return L.divIcon({
    html: `<div style="width:42px;height:42px;background:white;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 14px ${accent}99;border:3px solid ${accent};font-size:20px;">${spot.icon}</div>`,
    className: '',
    iconSize: [42, 42],
    iconAnchor: [21, 21],
  })
}

function renderEventMarkers() {
  if (!map) return
  if (eventMarkerLayer) eventMarkerLayer.clearLayers()
  else { eventMarkerLayer = L.layerGroup().addTo(map) }

  filteredEvents.value.forEach(event => {
    const marker = L.marker([event.location.lat, event.location.lng], { icon: createEventIcon(event) })
    marker.on('click', () => { selectedEvent.value = event })
    eventMarkerLayer.addLayer(marker)
  })
}

function renderSeasonMarkers() {
  if (!map) return
  if (seasonMarkerLayer) seasonMarkerLayer.clearLayers()
  else { seasonMarkerLayer = L.layerGroup().addTo(map) }

  if (!showSeasonLayer.value) return

  const accent = currentSeasonData.value.accent
  currentSeasonData.value.spots.forEach(spot => {
    const marker = L.marker([spot.lat, spot.lng], { icon: createSeasonIcon(spot, accent) })
    marker.on('click', () => { selectedSpot.value = spot })
    seasonMarkerLayer.addLayer(marker)
  })
}

function toggleSeasonLayer() {
  showSeasonLayer.value = !showSeasonLayer.value
  renderSeasonMarkers()
}

onMounted(() => {
  map = L.map(mapEl.value, { center: [33.5904, 130.4017], zoom: 11, zoomControl: true })
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© <a href="https://openstreetmap.org">OpenStreetMap</a>',
    maxZoom: 19,
  }).addTo(map)
  renderEventMarkers()
})

onUnmounted(() => { if (map) { map.remove(); map = null } })
watch(filteredEvents, renderEventMarkers)
watch(activeSeason, renderSeasonMarkers)
watch(locale, () => { activeTime.value = null; activeType.value = null })
</script>

<template>
  <div class="season-view">
    <!-- Season Selector + Description -->
    <div class="season-header">
      <div class="season-tabs">
        <button
          v-for="s in seasons"
          :key="s.key"
          class="season-tab"
          :class="{ active: activeSeason === s.key }"
          :style="activeSeason === s.key ? { background: seasonData[s.key].gradient } : {}"
          @click="activeSeason = s.key"
        >
          <span class="season-tab-emoji">{{ s.emoji }}</span>
          <span class="season-tab-label" :style="activeSeason === s.key ? { color: '#fff' } : {}">
            {{ t(`season.${s.key}`) }}
          </span>
        </button>
      </div>
      <div
        class="season-desc-banner"
        :style="{ background: currentSeasonData.gradient }"
      >
        {{ t(`season_desc.${activeSeason}`) }}
      </div>
    </div>

    <!-- Content: Map + Spot Cards -->
    <div class="season-content">
      <!-- Season Map -->
      <div class="season-map" ref="mapEl"></div>

      <!-- Spots List -->
      <div class="season-spots-list">
        <div
          v-for="spot in currentSpots"
          :key="spot.id"
          class="season-spot-card"
          :class="{ active: selectedSpot?.id === spot.id }"
          @click="selectSpot(spot)"
        >
          <div
            class="spot-emoji-wrap"
            :style="{ background: currentSeasonData.accent + '22' }"
          >{{ spot.icon }}</div>
          <div class="spot-info">
            <div class="spot-name">{{ spot.name[locale] || spot.name.zh }}</div>
            <div class="spot-time">🕐 {{ spot.bestTime[locale] || spot.bestTime.zh }}</div>
          </div>
          <div
            class="spot-tag"
            :style="{ background: currentSeasonData.accent + '22', color: currentSeasonData.accent }"
          >{{ spot.tag[locale] || spot.tag.zh }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import L from 'leaflet'
import { seasonData, getCurrentSeason } from '../data/seasons.js'

const { t, locale } = useI18n()
const mapEl = ref(null)
const activeSeason = ref(getCurrentSeason())
const selectedSpot = ref(null)
let map = null
let markerLayer = null

const seasons = [
  { key: 'spring', emoji: '🌸' },
  { key: 'summer', emoji: '🏄' },
  { key: 'autumn', emoji: '🍁' },
  { key: 'winter', emoji: '❄️' },
]

const currentSeasonData = computed(() => seasonData[activeSeason.value])
const currentSpots = computed(() => currentSeasonData.value.spots)

function createSpotIcon(spot, accent) {
  return L.divIcon({
    html: `<div style="
      width:40px; height:40px;
      background:white;
      border-radius:50%;
      display:flex; align-items:center; justify-content:center;
      box-shadow:0 3px 12px ${accent}88;
      border:3px solid ${accent};
      font-size:20px;
      cursor:pointer;
    ">${spot.icon}</div>`,
    className: '',
    iconSize: [40, 40],
    iconAnchor: [20, 20],
  })
}

function renderMarkers() {
  if (!map) return
  if (markerLayer) markerLayer.clearLayers()
  else markerLayer = L.layerGroup().addTo(map)

  const accent = currentSeasonData.value.accent
  currentSpots.value.forEach(spot => {
    const marker = L.marker([spot.lat, spot.lng], { icon: createSpotIcon(spot, accent) })
    marker.bindPopup(`
      <div class="season-popup">
        <div class="season-popup-title">${spot.icon} ${spot.name[locale.value] || spot.name.zh}</div>
        <div class="season-popup-desc">${spot.description[locale.value] || spot.description.zh}</div>
        <div class="season-popup-time">🕐 ${spot.bestTime[locale.value] || spot.bestTime.zh}</div>
      </div>
    `, { maxWidth: 240 })
    marker.on('click', () => { selectedSpot.value = spot })
    markerLayer.addLayer(marker)
  })

  // Fit map to markers
  if (currentSpots.value.length > 0) {
    const latlngs = currentSpots.value.map(s => [s.lat, s.lng])
    map.fitBounds(L.latLngBounds(latlngs), { padding: [30, 30] })
  }
}

function selectSpot(spot) {
  selectedSpot.value = spot
  if (map) {
    map.setView([spot.lat, spot.lng], 13, { animate: true })
    // Find and open popup
    markerLayer?.eachLayer(layer => {
      if (layer.getLatLng().lat === spot.lat && layer.getLatLng().lng === spot.lng) {
        layer.openPopup()
      }
    })
  }
}

onMounted(() => {
  map = L.map(mapEl.value, {
    center: [33.55, 130.40],
    zoom: 10,
    zoomControl: false,
  })
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap',
    maxZoom: 19,
  }).addTo(map)
  renderMarkers()
})

onUnmounted(() => { if (map) { map.remove(); map = null } })
watch(activeSeason, () => { selectedSpot.value = null; renderMarkers() })
watch(locale, renderMarkers)
</script>

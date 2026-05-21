<template>
  <div class="calendar-view">
    <!-- 日历区域 -->
    <div class="calendar-scroll">
      <FullCalendar :options="calendarOptions" ref="calendarRef" />
    </div>

    <!-- 本季推荐 -->
    <div class="seasonal-section" :style="{ borderTopColor: currentSeasonData.accent }">
      <!-- 标题 + 季节切换 -->
      <div class="seasonal-header">
        <div class="seasonal-title">
          <span class="seasonal-title-emoji">{{ currentSeasonData.emoji }}</span>
          <span>{{ t('seasonalRec') }}</span>
        </div>
        <div class="seasonal-tabs-row">
          <button
            v-for="s in seasons"
            :key="s.key"
            class="seasonal-tab-btn"
            :class="{ active: activeSeason === s.key }"
            :style="activeSeason === s.key
              ? { background: seasonData[s.key].gradient, color: '#fff', borderColor: 'transparent' }
              : {}"
            @click="activeSeason = s.key"
          >{{ s.emoji }}</button>
        </div>
      </div>

      <!-- 季节描述 -->
      <div class="seasonal-desc" :style="{ background: currentSeasonData.gradient }">
        {{ t(`season_desc.${activeSeason}`) }}
      </div>

      <!-- 景点横向滚动卡片 -->
      <div class="seasonal-cards-row">
        <div
          v-for="spot in currentSpots"
          :key="spot.id"
          class="seasonal-card"
          :style="{ '--card-accent': currentSeasonData.accent }"
          @click="selectedSpot = spot"
        >
          <div class="seasonal-card-emoji" :style="{ background: currentSeasonData.accent + '18' }">
            {{ spot.icon }}
          </div>
          <div class="seasonal-card-name">{{ spot.name[locale] || spot.name.zh }}</div>
          <div class="seasonal-card-time">
            <span class="seasonal-card-time-icon">🕐</span>
            {{ spot.bestTime[locale] || spot.bestTime.zh }}
          </div>
          <div class="seasonal-card-tag" :style="{ color: currentSeasonData.accent, background: currentSeasonData.accent + '18' }">
            {{ spot.tag[locale] || spot.tag.zh }}
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Sheets -->
    <BottomSheet v-if="selectedEvent" :event="selectedEvent" @close="selectedEvent = null" />
    <SeasonSpotSheet v-if="selectedSpot" :spot="selectedSpot" :accent="currentSeasonData.accent" @close="selectedSpot = null" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import FullCalendar from '@fullcalendar/vue3'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction'
import { events } from '../data/events.js'
import { seasonData, getCurrentSeason } from '../data/seasons.js'
import BottomSheet from '../components/BottomSheet.vue'
import SeasonSpotSheet from '../components/SeasonSpotSheet.vue'

const { t, locale } = useI18n()
const calendarRef = ref(null)
const selectedEvent = ref(null)
const selectedSpot = ref(null)
const activeSeason = ref(getCurrentSeason())

const seasons = [
  { key: 'spring', emoji: '🌸' },
  { key: 'summer', emoji: '🏄' },
  { key: 'autumn', emoji: '🍁' },
  { key: 'winter', emoji: '❄️' },
]

const currentSeasonData = computed(() => seasonData[activeSeason.value])
const currentSpots = computed(() => currentSeasonData.value.spots)

const typeColors = {
  festival: '#e74c3c', food: '#e67e22', music: '#8e44ad',
  nature: '#27ae60', sport: '#3498db', art: '#16a085', fireworks: '#f39c12',
}

const calendarEvents = computed(() =>
  events.map(e => ({
    id: String(e.id),
    title: e.title[locale.value] || e.title.zh,
    start: e.startDate,
    end: (() => {
      const d = new Date(e.endDate); d.setDate(d.getDate() + 1)
      return d.toISOString().split('T')[0]
    })(),
    backgroundColor: typeColors[e.type] || '#64748b',
    borderColor: 'transparent',
    extendedProps: { eventData: e },
  }))
)

const localeMap = { zh: 'zh-cn', ja: 'ja', en: 'en' }

const calendarOptions = computed(() => ({
  plugins: [dayGridPlugin, interactionPlugin],
  initialView: 'dayGridMonth',
  locale: localeMap[locale.value] || 'en',
  headerToolbar: { left: 'prev', center: 'title', right: 'next' },
  events: calendarEvents.value,
  eventClick: (info) => { selectedEvent.value = info.event.extendedProps.eventData },
  dayMaxEvents: 2,
  height: 'auto',
  eventDisplay: 'block',
}))
</script>

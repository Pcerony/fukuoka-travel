<template>
  <div id="app">
    <AppHeader />
    <div class="app-content">
      <Transition name="view" mode="out-in">
        <EventMap v-if="activeTab === 'map'" key="map" />
        <EventCalendar v-else-if="activeTab === 'calendar'" key="calendar" />
      </Transition>
    </div>
    <nav class="bottom-nav">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        class="nav-item"
        :class="{ active: activeTab === tab.key }"
        @click="activeTab = tab.key"
      >
        <span class="nav-icon">{{ tab.icon }}</span>
        <span class="nav-label">{{ t(`nav.${tab.key}`) }}</span>
      </button>
    </nav>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import AppHeader from './components/AppHeader.vue'
import EventMap from './views/EventMap.vue'
import EventCalendar from './views/EventCalendar.vue'

const { t } = useI18n()
const activeTab = ref('map')

const tabs = [
  { key: 'map', icon: '🗺️' },
  { key: 'calendar', icon: '📅' },
]
</script>

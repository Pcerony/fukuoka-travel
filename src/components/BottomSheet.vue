<template>
  <Teleport to="#app">
    <div class="bottom-sheet-overlay" @click.self="$emit('close')">
      <div class="bottom-sheet">
        <div class="sheet-handle"></div>

        <div
          class="sheet-type-badge"
          :style="{ background: typeColor + '22', color: typeColor }"
        >
          <span>{{ typeEmoji }}</span>
          <span>{{ t(`filter.${event.type}`) }}</span>
        </div>

        <div class="sheet-title">{{ event.title[locale] || event.title.zh }}</div>

        <div class="sheet-meta">
          <div class="sheet-meta-row">
            <div class="sheet-meta-icon">📅</div>
            <span>{{ formatDate(event.startDate) }}
              <template v-if="event.endDate !== event.startDate"> – {{ formatDate(event.endDate) }}</template>
            </span>
          </div>
          <div class="sheet-meta-row">
            <div class="sheet-meta-icon">📍</div>
            <span>{{ event.location.name[locale] || event.location.name.zh }}</span>
          </div>
        </div>

        <div class="sheet-desc">
          {{ event.description[locale] || event.description.zh }}
        </div>

        <div class="sheet-actions">
          <button class="btn-secondary" @click="$emit('close')">{{ t('detail.close') }}</button>
          <a
            v-if="event.officialUrl"
            :href="event.officialUrl"
            target="_blank"
            rel="noopener"
            class="btn-primary"
            style="text-decoration:none; display:flex; align-items:center; justify-content:center;"
          >🔗 {{ t('detail.officialSite') }}</a>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps({ event: Object })
defineEmits(['close'])

const { t, locale } = useI18n()

const typeColors = {
  festival: '#e74c3c', food: '#e67e22', music: '#8e44ad',
  nature: '#27ae60', sport: '#3498db', art: '#16a085',
}
const typeEmojis = {
  festival: '🎉', food: '🍜', music: '🎵',
  nature: '🌿', sport: '⚽', art: '🎨',
}
const typeColor = computed(() => typeColors[props.event?.type] || '#64748b')
const typeEmoji = computed(() => typeEmojis[props.event?.type] || '📌')

function formatDate(d) {
  if (!d) return ''
  const date = new Date(d)
  const month = date.getMonth() + 1
  const day = date.getDate()
  const locale = useI18n().locale.value
  if (locale === 'ja') return `${month}月${day}日`
  if (locale === 'zh') return `${month}月${day}日`
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}
</script>

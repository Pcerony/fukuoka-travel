<template>
  <Teleport to="#app">
    <div class="bottom-sheet-overlay" @click.self="$emit('close')">
      <div class="bottom-sheet">
        <div class="sheet-handle"></div>

        <div class="sheet-type-badge" :style="{ background: accent + '22', color: accent }">
          <span>{{ spot.icon }}</span>
          <span>{{ spot.tag[locale] || spot.tag.zh }}</span>
        </div>

        <div class="sheet-title">{{ spot.name[locale] || spot.name.zh }}</div>

        <div class="sheet-meta">
          <div class="sheet-meta-row">
            <div class="sheet-meta-icon">🕐</div>
            <span>{{ spot.bestTime[locale] || spot.bestTime.zh }}</span>
          </div>
        </div>

        <div class="sheet-desc">
          {{ spot.description[locale] || spot.description.zh }}
        </div>

        <div class="sheet-actions">
          <button class="btn-secondary" @click="$emit('close')">{{ t('detail.close') }}</button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

defineProps({ spot: Object, accent: String })
defineEmits(['close'])
const { t, locale } = useI18n()
</script>

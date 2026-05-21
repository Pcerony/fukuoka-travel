<template>
  <div class="app-header">
    <div class="app-header__logo">
      <div class="app-header__logo-icon">🗾</div>
      <div>
        <div class="app-header__title">{{ t('app.name') }}</div>
        <div class="app-header__tagline">{{ t('app.tagline') }}</div>
      </div>
    </div>
    <div class="lang-switcher">
      <button
        v-for="lang in langs"
        :key="lang.code"
        class="lang-btn"
        :class="{ active: locale === lang.code }"
        @click="setLang(lang.code)"
      >{{ lang.label }}</button>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()
const langs = [
  { code: 'zh', label: '中' },
  { code: 'ja', label: '日' },
  { code: 'en', label: 'EN' },
]
function setLang(code) { locale.value = code }
</script>

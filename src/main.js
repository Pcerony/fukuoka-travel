import { createApp } from 'vue'
import { i18n } from './i18n.js'
import App from './App.vue'
import 'leaflet/dist/leaflet.css'
import './style.css'

createApp(App).use(i18n).mount('#app')

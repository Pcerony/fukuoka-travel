import { createI18n } from 'vue-i18n'

const messages = {
  zh: {
    app: { name: '旅行日历', tagline: '发现福冈之美' },
    nav: { map: '活动地图', calendar: '活动日历' },
    filter: {
      all: '全部', today: '今天', week: '本周', month: '本月',
      festival: '节日', food: '美食', music: '音乐', nature: '自然', sport: '运动', art: '文化', fireworks: '花火',
    },
    season: { spring: '春', summer: '夏', autumn: '秋', winter: '冬' },
    detail: {
      date: '日期', location: '地点', type: '类型',
      viewOnMap: '在地图中查看', officialSite: '官方网站', close: '关闭',
    },
    lang: { zh: '中文', ja: '日本語', en: 'English' },
    empty: '暂无活动数据',
    season_desc: {
      spring: '赏樱踏青，感受福冈的春日气息',
      summer: '海边清凉，夏日祭典热情似火',
      autumn: '红叶满山，秋意浓郁令人陶醉',
      winter: '璀璨灯光，冬日温情暖人心',
    },
    seasonLayer: '季节图层',
    seasonLayerOff: '关闭图层',
    seasonalRec: '本季推荐',
    bestTime: '最佳时间',
  },
  ja: {
    app: { name: '旅行カレンダー', tagline: '福岡の魅力を発見' },
    nav: { map: 'イベントマップ', calendar: 'カレンダー' },
    filter: {
      all: 'すべて', today: '今日', week: '今週', month: '今月',
      festival: 'お祭り', food: 'グルメ', music: '音楽', nature: '自然', sport: 'スポーツ', art: '文化', fireworks: '花火',
    },
    season: { spring: '春', summer: '夏', autumn: '秋', winter: '冬' },
    detail: {
      date: '日付', location: '場所', type: 'カテゴリ',
      viewOnMap: '地図で見る', officialSite: '公式サイト', close: '閉じる',
    },
    lang: { zh: '中文', ja: '日本語', en: 'English' },
    empty: 'イベントデータがありません',
    season_desc: {
      spring: '桜の季節、春の福岡を満喫しよう',
      summer: '海辺で涼み、夏祭りで盛り上がろう',
      autumn: '紅葉を楽しみ、秋の風情を感じよう',
      winter: 'イルミネーションで輝く冬の福岡へ',
    },
    seasonLayer: '季節レイヤー',
    seasonLayerOff: 'レイヤーを閉じる',
    seasonalRec: '今季のおすすめ',
    bestTime: 'ベストシーズン',
  },
  en: {
    app: { name: 'Travel Calendar', tagline: 'Discover the Beauty of Fukuoka' },
    nav: { map: 'Map', calendar: 'Calendar' },
    filter: {
      all: 'All', today: 'Today', week: 'This Week', month: 'This Month',
      festival: 'Festival', food: 'Food', music: 'Music', nature: 'Nature', sport: 'Sport', art: 'Culture', fireworks: 'Fireworks',
    },
    season: { spring: 'Spring', summer: 'Summer', autumn: 'Autumn', winter: 'Winter' },
    detail: {
      date: 'Date', location: 'Location', type: 'Category',
      viewOnMap: 'View on Map', officialSite: 'Official Site', close: 'Close',
    },
    lang: { zh: '中文', ja: '日本語', en: 'English' },
    empty: 'No events found',
    season_desc: {
      spring: 'Cherry blossoms bloom across Fukuoka in spring',
      summer: 'Cool off at the beach and enjoy summer festivals',
      autumn: 'Stunning autumn foliage paints the mountains red',
      winter: 'Dazzling illuminations light up the winter nights',
    },
    seasonLayer: 'Seasonal Layer',
    seasonLayerOff: 'Close Layer',
    seasonalRec: 'Seasonal Picks',
    bestTime: 'Best Time',
  },
}

export const i18n = createI18n({
  legacy: false,
  locale: 'zh',
  fallbackLocale: 'en',
  messages,
})

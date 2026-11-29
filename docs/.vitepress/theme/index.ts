import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import UnitConverter from './components/UnitConverter.vue'
import TipCalculator from './components/TipCalculator.vue'
import Checklist from './components/Checklist.vue'
import PlacesMap from './components/PlacesMap.vue'
import RedmondWeather from './components/RedmondWeather.vue'
import TimeClock from './components/TimeClock.vue'
import PageComments from './components/PageComments.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'doc-after': () => h(PageComments),
    }),
  enhanceApp({ app }) {
    app.component('UnitConverter', UnitConverter)
    app.component('TipCalculator', TipCalculator)
    app.component('Checklist', Checklist)
    app.component('PlacesMap', PlacesMap)
    app.component('RedmondWeather', RedmondWeather)
    app.component('TimeClock', TimeClock)
  },
} satisfies Theme

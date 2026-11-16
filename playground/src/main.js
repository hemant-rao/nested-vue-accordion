import { createApp } from 'vue'

// Consumer imports: the component + the published stylesheet. Nothing here
// reaches into `src/` or `dist/` directly, so this page fails loudly if the
// package entry points break.
import 'nested-vue-accordion/style.css'

import './styles.css'
import App from './App.vue'

createApp(App).mount('#app')

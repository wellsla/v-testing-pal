import { createApp } from 'vue'
import App from './app/App.vue'
import { registerProviders } from './app/providers'
import './app/styles/main.css'

registerProviders(createApp(App)).mount('#app')

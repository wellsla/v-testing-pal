import type { App } from 'vue'
import { createPinia } from 'pinia'
import PrimeVue from 'primevue/config'
import { router } from '../router'
import { primeVueOptions } from './primevue'

export function registerProviders(app: App): App {
  app.use(createPinia())
  app.use(router)
  app.use(PrimeVue, primeVueOptions)

  return app
}

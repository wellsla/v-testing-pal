import type { App } from 'vue'
import { createPinia } from 'pinia'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'
import { router } from '../router'

export function registerProviders(app: App): App {
  app.use(createPinia())
  app.use(router)
  app.use(PrimeVue, { ripple: true, theme: { preset: Aura } })

  return app
}

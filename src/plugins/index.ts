import type { App } from "vue"
import { createPinia } from "pinia"
import PrimeVue from "primevue/config"

import router from "@/router/index.ts"
import { primeVueOptions } from "@/plugins/primevue.ts"

/** Instala tudo que a aplicação precisa no boot: Pinia, router e PrimeVue. */
export function registerPlugins(app: App): App {
    app.use(createPinia())
    app.use(router)
    app.use(PrimeVue, primeVueOptions)

    return app
}

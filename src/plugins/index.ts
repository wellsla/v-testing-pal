import type { App } from "vue"
import { createPinia } from "pinia"

import router from "@/router/index.ts"
import { vuetify } from "@/plugins/vuetify.ts"

/** Instala tudo que a aplicação precisa no boot: Pinia, router e Vuetify. */
export function registerPlugins(app: App): App {
    app.use(createPinia())
    app.use(router)
    app.use(vuetify)

    return app
}

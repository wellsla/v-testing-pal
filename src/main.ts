import { createApp } from "vue"

import App from "@/App.vue"
import { registerPlugins } from "@/plugins/index.ts"
import "@/assets/styles/main.less"

/**
 * Em desenvolvimento o MSW responde por toda a API: não há backend neste
 * projeto. O worker precisa estar de pé antes do primeiro mount, senão a
 * primeira requisição escapa para a rede.
 */
async function bootstrap(): Promise<void> {
    if (import.meta.env.DEV) {
        const { worker } = await import("@/mocks/browser.ts")

        await worker.start({ onUnhandledRequest: "bypass" })
    }

    registerPlugins(createApp(App)).mount("#app")
}

void bootstrap()

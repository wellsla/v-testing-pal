import type { Preview } from "@storybook/vue3-vite"
import { setup } from "@storybook/vue3-vite"
import PrimeVue from "primevue/config"

import { primeVueOptions } from "../src/plugins/primevue"
import "../src/assets/styles/main.less"

// O Storybook não passa pelos plugins do app, então instala o PrimeVue por conta
// própria — reusando as mesmas opções, para que story, teste e aplicação vejam a
// mesma configuração (incluindo a licença).
setup((app) => {
    app.use(PrimeVue, primeVueOptions)
})

const preview: Preview = {
    parameters: {
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
    },
}

export default preview

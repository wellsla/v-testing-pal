import type { Preview } from "@storybook/vue3-vite"
import { setup } from "@storybook/vue3-vite"

import { createAppVuetify } from "../src/plugins/vuetify"
import "../src/assets/styles/main.less"

// O Storybook não passa pelos plugins do app, então recebe uma instância própria
// com a mesma configuração de tema usada pela aplicação e pelos testes.
setup((app) => {
    app.use(createAppVuetify())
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

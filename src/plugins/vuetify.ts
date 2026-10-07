import "vuetify/styles"

import { createVuetify } from "vuetify"
import { aliases, mdi } from "vuetify/iconsets/mdi-svg"

/**
 * Cria uma instância isolada do Vuetify. A aplicação e o Storybook usam uma
 * instância cada; os testes criam a sua para não compartilhar estado de tema.
 */
export function createAppVuetify() {
    return createVuetify({
        icons: {
            defaultSet: "mdi",
            aliases,
            sets: { mdi },
        },
        theme: {
            defaultTheme: "system",
            themes: {
                light: {
                    colors: {
                        background: "#f8fafc",
                        surface: "#ffffff",
                        primary: "#059669",
                        secondary: "#475569",
                    },
                },
                dark: {
                    colors: {
                        background: "#101013",
                        surface: "#18181b",
                        primary: "#34d399",
                        secondary: "#94a3b8",
                    },
                },
            },
        },
    })
}

export const vuetify = createAppVuetify()

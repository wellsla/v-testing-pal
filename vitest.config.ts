import { fileURLToPath } from "node:url"
import path from "node:path"
import { mergeConfig, defineConfig, configDefaults } from "vitest/config"
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin"
import { playwright } from "@vitest/browser-playwright"

import viteConfig from "./vite.config.ts"

// import.meta.dirname (Node 20.11+) no lugar de __dirname: o configLoader
// nativo do Vite nao suporta __dirname e vai virar o padrao numa major futura.
const dirname = import.meta.dirname

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default mergeConfig(
    viteConfig,
    defineConfig({
        test: {
            // Vuetify components import their CSS from ESM modules. Keep the
            // package inside Vite's transform pipeline instead of asking Node
            // to load those CSS files as external modules.
            server: {
                deps: {
                    inline: ["vuetify"],
                },
            },
            projects: [
                {
                    extends: true,
                    test: {
                        name: "unit",
                        environment: "jsdom",
                        include: ["src/**/*.spec.ts"],
                        exclude: [...configDefaults.exclude, "e2e/**"],
                        // O MSW sobe uma vez por arquivo de teste e derruba no fim.
                        // onUnhandledRequest: "error" transforma chamada sem handler em falha.
                        setupFiles: ["./src/mocks/vitest.setup.ts"],
                        root: fileURLToPath(new URL("./", import.meta.url)),
                    },
                },
                {
                    extends: true,
                    plugins: [
                        // The plugin will run tests for the stories defined in your Storybook config
                        // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
                        storybookTest({
                            configDir: path.join(dirname, ".storybook"),
                        }),
                    ],
                    test: {
                        name: "storybook",
                        browser: {
                            enabled: true,
                            headless: true,
                            provider: playwright({}),
                            instances: [{ browser: "chromium" }],
                        },
                    },
                },
            ],
        },
    })
)

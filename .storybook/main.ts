import type { StorybookConfig } from "@storybook/vue3-vite"

const config: StorybookConfig = {
    // O glob de .mdx foi removido: nao ha nenhum no projeto e o Storybook
    // avisa "No story files found" a cada execucao. Reponha a linha
    // "../src/**/*.mdx" quando escrever a primeira pagina de documentacao.
    stories: ["../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
    addons: [
        "@chromatic-com/storybook",
        "@storybook/addon-vitest",
        "@storybook/addon-a11y",
        "@storybook/addon-docs",
    ],
    framework: "@storybook/vue3-vite",
}

export default config

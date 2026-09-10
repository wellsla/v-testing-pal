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
    /*
     * O Storybook 10.6 deprecou o `vue-docgen-api`, que era o motor padrão de
     * docgen. `vue-component-meta` é o substituto que continua rodando no builder
     * (a alternativa, `features.experimentalDocgenServer`, ainda é experimental).
     */
    framework: {
        name: "@storybook/vue3-vite",
        options: { docgen: "vue-component-meta" },
    },
}

export default config

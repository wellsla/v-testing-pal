// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format

import { globalIgnores } from "eslint/config"
import { defineConfigWithVueTs, vueTsConfigs } from "@vue/eslint-config-typescript"
import pluginVue from "eslint-plugin-vue"
import pluginPlaywright from "eslint-plugin-playwright"
import pluginVitest from "@vitest/eslint-plugin"
import pluginOxlint from "eslint-plugin-oxlint"
import stylistic from "@stylistic/eslint-plugin"

/*
 * Não há Prettier aqui, de propósito: o piperun-dev formata pelo ESLint
 * (@stylistic + eslint-plugin-vue), e o Prettier colapsa atributos de template
 * numa linha só, quebrando a regra de 1 atributo por linha do time. O `pnpm lint`
 * é, portanto, também o formatador.
 */
export default defineConfigWithVueTs(
    {
        name: "app/files-to-lint",
        files: ["**/*.{vue,ts,mts,tsx}"],
    },

    globalIgnores([
        "**/dist/**",
        "**/dist-ssr/**",
        "**/coverage/**",
        // Gerados por ferramentas: lintar (e pior, --fix) arquivo de vendor
        // apaga diretivas que o gerador põe de propósito.
        "public/mockServiceWorker.js",
        "**/playwright-report/**",
        "**/test-results/**",
        "**/storybook-static/**",
    ]),

    // flat/recommended (e não flat/essential) porque é o preset do piperun-dev:
    // é dele que vêm kebab-case no template e 1 atributo por linha.
    ...pluginVue.configs["flat/recommended"],
    vueTsConfigs.recommended,

    {
        name: "app/stylistic",
        files: ["**/*.{ts,mts,tsx,vue}"],
        plugins: { "@stylistic": stylistic },
        rules: {
            "@stylistic/indent": ["error", 4, { SwitchCase: 1 }],
            "@stylistic/quotes": ["error", "double"],
            "@stylistic/semi": ["error", "never"],
            "@stylistic/eol-last": ["error", "always"],
            "@stylistic/linebreak-style": ["error", "unix"],
            "@stylistic/object-curly-spacing": ["error", "always"],
            "@stylistic/comma-dangle": [
                "error",
                {
                    arrays: "always-multiline",
                    objects: "always-multiline",
                    imports: "always-multiline",
                    exports: "always-multiline",
                    functions: "never",
                    enums: "always-multiline",
                    generics: "always-multiline",
                    tuples: "always-multiline",
                },
            ],
            "@stylistic/comma-spacing": "error",
            "@stylistic/keyword-spacing": ["error", { before: true, after: true }],
            "@stylistic/space-before-blocks": ["error", "always"],
            "@stylistic/space-infix-ops": ["error", { int32Hint: true }],
            "@stylistic/space-in-parens": ["error", "never"],
            "@stylistic/arrow-spacing": "error",
            "@stylistic/block-spacing": "error",
            "@stylistic/brace-style": ["error", "1tbs"],
            "@stylistic/key-spacing": ["error", { beforeColon: false, afterColon: true, mode: "minimum" }],
            "@stylistic/no-trailing-spaces": "error",
            "@stylistic/no-multi-spaces": "error",
            "@stylistic/no-multiple-empty-lines": ["error", { max: 1 }],
            "@stylistic/padded-blocks": ["error", "never"],
            "@stylistic/space-before-function-paren": [
                "error",
                { named: "never", anonymous: "always", asyncArrow: "always" },
            ],
            "@stylistic/template-curly-spacing": ["error", "never"],
        },
    },

    {
        name: "app/vue-template-conventions",
        files: ["**/*.vue"],
        rules: {
            "vue/component-name-in-template-casing": ["error", "kebab-case", { registeredComponentsOnly: false }],
            "vue/max-attributes-per-line": ["error", { singleline: 1, multiline: 1 }],
            "vue/html-indent": ["error", 4],
        },
    },

    {
        ...pluginPlaywright.configs["flat/recommended"],
        files: ["e2e/**/*.{test,spec}.{js,ts,jsx,tsx}"],
    },

    {
        ...pluginVitest.configs.recommended,
        files: ["src/**/*.spec.ts"],
    },

    ...pluginOxlint.buildFromOxlintConfigFile(".oxlintrc.json")
)

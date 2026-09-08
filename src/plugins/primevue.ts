import Aura from "@primeuix/themes/aura"
import type { PrimeVueConfiguration } from "primevue/config"

// O runtime do PrimeVue 5.0.0 lê `options.license` dentro de setup(), mas a
// interface pública não declara o campo. Esta ampliação fecha a lacuna — sem
// ela, um typo como `licence` passaria despercebido pelo type-check.
declare module "primevue/config" {
    interface PrimeVueConfiguration {
        license?: string
    }
}

/**
 * Opções do PrimeVue, em módulo próprio para que spec e Storybook as reusem sem
 * arrastar o router junto: o mount de um teste vê a mesma configuração que roda
 * em produção, sem instanciar a aplicação inteira.
 *
 * `license` vem de .env.local (ver .env.example). Sem ela, o PrimeVue avisa no
 * console a cada mount e injeta um banner vermelho na página em execução.
 */
export const primeVueOptions: PrimeVueConfiguration = {
    ripple: true,
    theme: { preset: Aura },
    license: import.meta.env.VITE_PRIMEUI_LICENSE,
}

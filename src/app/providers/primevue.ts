import Aura from '@primeuix/themes/aura'
import type { PrimeVueConfiguration } from 'primevue/config'

// O runtime do PrimeVue 5.0.0 le `options.license` dentro de setup(), mas a
// interface publica nao declara o campo. Esta ampliacao fecha a lacuna — sem
// ela, um typo como `licence` passaria despercebido pelo type-check.
declare module 'primevue/config' {
  interface PrimeVueConfiguration {
    license?: string
  }
}

/**
 * Opcoes do PrimeVue, em modulo proprio para que o helper de teste as reuse
 * sem arrastar o router junto — um mount de teste ve a mesma configuracao que
 * roda em producao, sem instanciar a aplicacao inteira.
 *
 * `license` vem de .env.local (ver .env.example). Sem ela, o PrimeVue avisa no
 * console a cada mount e injeta um banner vermelho na pagina em execucao.
 */
export const primeVueOptions: PrimeVueConfiguration = {
  ripple: true,
  theme: { preset: Aura },
  license: import.meta.env.VITE_PRIMEUI_LICENSE,
}

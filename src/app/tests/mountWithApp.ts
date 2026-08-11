import { mount, type ComponentMountingOptions } from '@vue/test-utils'
import { createPinia } from 'pinia'
import PrimeVue from 'primevue/config'
import type { Component } from 'vue'
import { primeVueOptions } from '../providers/primevue'
import { installJsdomShims } from './jsdomShims'

installJsdomShims()

/**
 * Monta um componente com o que o app instala em producao: Pinia e PrimeVue.
 * Plugins passados em options.global.plugins sao acrescentados, nao substituem.
 * Use mount() cru quando quiser observar o componente sem nenhum plugin.
 */
export function mountWithApp<T extends Component>(
  component: T,
  options: ComponentMountingOptions<T> = {},
) {
  const globalOptions = options.global ?? {}
  const plugins: NonNullable<ComponentMountingOptions<T>['global']>['plugins'] = [
    createPinia(),
    [PrimeVue, primeVueOptions],
    ...(globalOptions.plugins ?? []),
  ]

  return mount(component, {
    ...options,
    global: {
      ...globalOptions,
      plugins,
    },
  })
}

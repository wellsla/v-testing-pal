import type { Lab } from './lab.types'

/**
 * Fonte unica dos labs. Adicionar uma entrada aqui cria a rota, o card do
 * catalogo e o item da sidebar. Exige tambem a pasta correspondente em
 * src/pages/labs/<slug>/ui/ com PracticePage.vue e CasesPage.vue.
 */
export const labs: Lab[] = [
  {
    slug: 'mount-props',
    title: 'mount() e props',
    summary: 'Montar um componente e passar props com o Vue Test Utils.',
    group: 'test-utils',
    docSection: 'Vue Test Utils › Mounting & props',
  },
]

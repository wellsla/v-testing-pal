import type { Preview } from '@storybook/vue3-vite'
import { setup } from '@storybook/vue3-vite'
import PrimeVue from 'primevue/config'
import { primeVueOptions } from '../src/app/providers/primevue'

// O Storybook nao passa pelos providers do app, entao instala o PrimeVue por
// conta propria — reusando as mesmas opcoes, para que story, teste e aplicacao
// vejam a mesma configuracao (incluindo a licenca).
setup((app) => {
  app.use(PrimeVue, primeVueOptions)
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

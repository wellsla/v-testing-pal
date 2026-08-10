import { describe, expect, it } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'
import { mountWithApp } from '@/app/tests/mountWithApp'
import AppSidebar from './AppSidebar.vue'

// AppSidebar usa useRoute(), que le da injecao do router. Um global.mocks.$route
// NAO funcionaria aqui: aquele mock so alimenta this.$route da Options API.
async function mountAt(path: string) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: { template: '<div />' } },
      { path: '/catalog', component: { template: '<div />' } },
      { path: '/labs/:slug', component: { template: '<div />' } },
      { path: '/labs/:slug/cases', component: { template: '<div />' } },
    ],
  })

  await router.push(path)
  await router.isReady()

  return mountWithApp(AppSidebar, { global: { plugins: [router] } })
}

describe('AppSidebar', () => {
  it('mostra os links de topo', async () => {
    const wrapper = await mountAt('/')

    expect(wrapper.text()).toContain('Home')
    expect(wrapper.text()).toContain('Catálogo')
  })

  it('lista os labs sob o rótulo do tema', async () => {
    const wrapper = await mountAt('/')

    expect(wrapper.text()).toContain('Vue Test Utils')
    expect(wrapper.text()).toContain('mount() e props')
  })

  it('marca como ativo o item da rota atual', async () => {
    const wrapper = await mountAt('/labs/mount-props')

    const ativo = wrapper.get('[data-testid="nav-lab-mount-props"]')

    expect(ativo.attributes('aria-current')).toBe('page')
  })

  it('não marca como ativo um item de outra rota', async () => {
    const wrapper = await mountAt('/catalog')

    const item = wrapper.get('[data-testid="nav-lab-mount-props"]')

    expect(item.attributes('aria-current')).toBeUndefined()
  })

  it('mantém o lab marcado enquanto o usuário está nos casos de uso dele', async () => {
    const wrapper = await mountAt('/labs/mount-props/cases')

    const item = wrapper.get('[data-testid="nav-lab-mount-props"]')

    expect(item.attributes('aria-current')).toBe('page')
  })
})

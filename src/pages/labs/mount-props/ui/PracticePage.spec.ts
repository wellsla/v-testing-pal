import { describe, expect, it } from 'vitest'
import { RouterLinkStub } from '@vue/test-utils'
import { mountWithApp } from '@/app/tests/mountWithApp'
import PracticePage from './PracticePage.vue'

// A pagina usa LabShell, que renderiza <RouterLink>. RouterLinkStub troca o
// componente por um dublê, evitando montar um router inteiro so por causa disso.
function mountPage() {
  return mountWithApp(PracticePage, {
    global: { stubs: { RouterLink: RouterLinkStub } },
  })
}

describe('PracticePage do lab mount-props', () => {
  it('mostra o título do lab vindo do registry', () => {
    expect(mountPage().text()).toContain('mount() e props')
  })

  it('renderiza a tag com o valor inicial da prop', () => {
    expect(mountPage().text()).toContain('Vitest')
  })

  it('atualiza a tag quando a prop muda pelo campo de texto', async () => {
    const wrapper = mountPage()

    await wrapper.get('[data-testid="tag-label"]').setValue('Playwright')

    expect(wrapper.text()).toContain('Playwright')
  })

  it('oferece o link para os casos de uso', () => {
    const wrapper = mountPage()

    const destinos = wrapper.findAllComponents(RouterLinkStub).map((link) => link.props('to'))

    expect(wrapper.text()).toContain('Casos de uso')
    expect(destinos).toContain('/labs/mount-props/cases')
  })
})

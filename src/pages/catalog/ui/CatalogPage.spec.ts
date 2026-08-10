import { describe, expect, it } from 'vitest'
import { RouterLinkStub } from '@vue/test-utils'
import { mountWithApp } from '@/app/tests/mountWithApp'
import { labs } from '@/entities/lab/model/labs.registry'
import { CustomCard } from '@/shared/ui'
import CatalogPage from './CatalogPage.vue'

function mountPage() {
  return mountWithApp(CatalogPage, {
    global: { stubs: { RouterLink: RouterLinkStub } },
  })
}

describe('CatalogPage', () => {
  it('renderiza exatamente um card por lab do registry', () => {
    expect(mountPage().findAllComponents(CustomCard)).toHaveLength(labs.length)
  })

  it('mostra o título e o resumo de cada lab', () => {
    const texto = mountPage().text()

    for (const lab of labs) {
      expect(texto).toContain(lab.title)
      expect(texto).toContain(lab.summary)
    }
  })

  it('agrupa os cards sob o rótulo do tema', () => {
    expect(mountPage().text()).toContain('Vue Test Utils')
  })

  it('aponta cada card para a rota do seu lab', () => {
    const links = mountPage().findAllComponents(RouterLinkStub)

    const paresRenderizados = links.map((link) => ({
      to: link.props('to'),
      texto: link.text(),
    }))

    for (const lab of labs) {
      const par = paresRenderizados.find((item) => item.to === `/labs/${lab.slug}`)

      expect(par, `nenhum link aponta para /labs/${lab.slug}`).toBeDefined()
      expect(par?.texto).toContain(lab.title)
    }
  })
})

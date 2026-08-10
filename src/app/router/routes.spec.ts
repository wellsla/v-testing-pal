import { describe, expect, it } from 'vitest'
import { labs } from '@/entities/lab/model/labs.registry'
import { routes } from './index'

// Este teste vive na camada app, e nao em entities/lab: e o router que quebra
// quando um slug do registry nao tem pasta correspondente em pages/labs/.
const pageFiles = import.meta.glob('../../pages/labs/*/ui/*.vue')
const existingPaths = Object.keys(pageFiles)

describe('rotas geradas a partir do registry', () => {
  it('cria duas rotas por lab, mais home e catálogo', () => {
    expect(routes).toHaveLength(2 + labs.length * 2)
  })

  it('registra a rota de prática e a de casos de cada lab', () => {
    const paths = routes.map((route) => route.path)

    for (const lab of labs) {
      expect(paths).toContain(`/labs/${lab.slug}`)
      expect(paths).toContain(`/labs/${lab.slug}/cases`)
    }
  })

  it('todo lab do registry tem PracticePage.vue no disco', () => {
    for (const lab of labs) {
      expect(existingPaths).toContain(`../../pages/labs/${lab.slug}/ui/PracticePage.vue`)
    }
  })

  it('todo lab do registry tem CasesPage.vue no disco', () => {
    for (const lab of labs) {
      expect(existingPaths).toContain(`../../pages/labs/${lab.slug}/ui/CasesPage.vue`)
    }
  })

  it('não deixa pasta de lab órfã, sem entrada no registry', () => {
    const slugsNoDisco = new Set(
      existingPaths.map((path) => path.split('/')[4]).filter((slug): slug is string => !!slug),
    )
    const slugsNoRegistry = new Set(labs.map((lab) => lab.slug))

    for (const slug of slugsNoDisco) {
      expect(slugsNoRegistry).toContain(slug)
    }
  })
})

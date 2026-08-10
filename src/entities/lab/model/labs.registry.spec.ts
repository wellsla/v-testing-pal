import { describe, expect, it } from 'vitest'
import { labs } from './labs.registry'

describe('registry de labs', () => {
  it('não tem slugs repetidos', () => {
    const slugs = labs.map((lab) => lab.slug)

    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('usa slug em kebab-case, seguro para URL e para nome de pasta', () => {
    for (const lab of labs) {
      expect(lab.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
    }
  })

  it('preenche título, resumo e seção da doc em todos os labs', () => {
    for (const lab of labs) {
      expect(lab.title.length).toBeGreaterThan(0)
      expect(lab.summary.length).toBeGreaterThan(0)
      expect(lab.docSection.length).toBeGreaterThan(0)
    }
  })

  it('tem ao menos um lab cadastrado', () => {
    expect(labs.length).toBeGreaterThan(0)
  })
})

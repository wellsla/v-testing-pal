import { describe, expect, it } from 'vitest'
import { groupLabs } from './groupLabs'
import type { Lab } from '../model/lab.types'

function fakeLab(slug: string, group: Lab['group']): Lab {
  return { slug, title: slug, summary: '', group, docSection: '' }
}

describe('groupLabs', () => {
  it('agrupa os labs por tema', () => {
    const sections = groupLabs([
      fakeLab('a', 'vitest'),
      fakeLab('b', 'test-utils'),
      fakeLab('c', 'vitest'),
    ])

    expect(sections).toHaveLength(2)
    expect(sections[0]?.labs.map((lab) => lab.slug)).toEqual(['b'])
    expect(sections[1]?.labs.map((lab) => lab.slug)).toEqual(['a', 'c'])
  })

  it('mantém a ordem fixa dos temas, independente da ordem de entrada', () => {
    const sections = groupLabs([fakeLab('a', 'msw'), fakeLab('b', 'test-utils')])

    expect(sections.map((section) => section.group)).toEqual(['test-utils', 'msw'])
  })

  it('omite temas sem nenhum lab', () => {
    const sections = groupLabs([fakeLab('a', 'vitest')])

    expect(sections.map((section) => section.group)).toEqual(['vitest'])
  })

  it('devolve lista vazia quando não há labs', () => {
    expect(groupLabs([])).toEqual([])
  })

  it('expõe um rótulo legível para cada tema', () => {
    const sections = groupLabs([fakeLab('a', 'test-utils')])

    expect(sections[0]?.label).toBe('Vue Test Utils')
  })
})

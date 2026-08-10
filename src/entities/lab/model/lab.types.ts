export type LabGroup = 'test-utils' | 'vitest' | 'msw' | 'playwright'

export interface Lab {
  /** Usado na URL e no caminho da pasta em pages/labs/. */
  slug: string
  title: string
  summary: string
  group: LabGroup
  docSection: string
}

export interface LabGroupSection {
  group: LabGroup
  label: string
  labs: Lab[]
}

import type { Lab, LabGroup, LabGroupSection } from '../model/lab.types'

const GROUP_ORDER: LabGroup[] = ['test-utils', 'vitest', 'msw', 'playwright']

const GROUP_LABELS: Record<LabGroup, string> = {
  'test-utils': 'Vue Test Utils',
  vitest: 'Vitest',
  msw: 'MSW',
  playwright: 'Playwright',
}

export function groupLabs(labs: Lab[]): LabGroupSection[] {
  return GROUP_ORDER.map((group) => ({
    group,
    label: GROUP_LABELS[group],
    labs: labs.filter((lab) => lab.group === group),
  })).filter((section) => section.labs.length > 0)
}

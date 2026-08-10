import { ref, watch } from 'vue'
import { defineStore } from 'pinia'
import type { LabStatus, ProgressMap } from './progress.types'

export const PROGRESS_STORAGE_KEY = 'v-testing-pal:lab-progress'

function readFromStorage(): ProgressMap {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY)
    return raw ? (JSON.parse(raw) as ProgressMap) : {}
  } catch {
    return {}
  }
}

export const useProgressStore = defineStore('lab-progress', () => {
  const statusBySlug = ref<ProgressMap>(readFromStorage())

  function statusOf(slug: string): LabStatus {
    return statusBySlug.value[slug] ?? 'todo'
  }

  function setStatus(slug: string, status: LabStatus): void {
    statusBySlug.value = { ...statusBySlug.value, [slug]: status }
  }

  function doneCount(slugs: string[]): number {
    return slugs.filter((slug) => statusOf(slug) === 'done').length
  }

  // flush 'sync' mantem o teste deterministico: a escrita acontece dentro
  // da mesma tarefa da chamada a setStatus, sem precisar de await nextTick().
  watch(
    statusBySlug,
    (value) => {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(value))
    },
    { deep: true, flush: 'sync' },
  )

  return { statusBySlug, statusOf, setStatus, doneCount }
})

import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { PROGRESS_STORAGE_KEY, useProgressStore } from './progress.store'

describe('store de progresso', () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
  })

  it('considera um lab desconhecido como "a fazer"', () => {
    const store = useProgressStore()

    expect(store.statusOf('mount-props')).toBe('todo')
  })

  it('guarda o status definido para um lab', () => {
    const store = useProgressStore()

    store.setStatus('mount-props', 'doing')

    expect(store.statusOf('mount-props')).toBe('doing')
  })

  it('não mistura o status entre labs diferentes', () => {
    const store = useProgressStore()

    store.setStatus('mount-props', 'done')
    store.setStatus('emits', 'doing')

    expect(store.statusOf('mount-props')).toBe('done')
    expect(store.statusOf('emits')).toBe('doing')
  })

  it('conta apenas os labs concluídos', () => {
    const store = useProgressStore()

    store.setStatus('a', 'done')
    store.setStatus('b', 'doing')
    store.setStatus('c', 'done')

    expect(store.doneCount(['a', 'b', 'c'])).toBe(2)
  })

  it('persiste no localStorage a cada mudança', () => {
    const spy = vi.spyOn(Storage.prototype, 'setItem')
    const store = useProgressStore()

    store.setStatus('mount-props', 'done')

    expect(spy).toHaveBeenCalledWith(
      PROGRESS_STORAGE_KEY,
      JSON.stringify({ 'mount-props': 'done' }),
    )
    spy.mockRestore()
  })

  it('recupera o progresso salvo ao iniciar', () => {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify({ 'mount-props': 'done' }))
    setActivePinia(createPinia())

    const store = useProgressStore()

    expect(store.statusOf('mount-props')).toBe('done')
  })

  it('ignora um localStorage corrompido em vez de quebrar', () => {
    localStorage.setItem(PROGRESS_STORAGE_KEY, 'isto nao e json')
    setActivePinia(createPinia())

    const store = useProgressStore()

    expect(store.statusOf('mount-props')).toBe('todo')
  })
})

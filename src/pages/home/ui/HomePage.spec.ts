import { beforeEach, describe, expect, it } from 'vitest'
import { RouterLinkStub } from '@vue/test-utils'
import { mountWithApp } from '@/app/tests/mountWithApp'
import { useProgressStore } from '@/entities/lab-progress/model/progress.store'
import { labs } from '@/entities/lab/model/labs.registry'
import LabStatusSelect from '@/features/set-lab-status/ui/LabStatusSelect.vue'
import HomePage from './HomePage.vue'

function mountPage() {
  return mountWithApp(HomePage, {
    global: { stubs: { RouterLink: RouterLinkStub } },
  })
}

describe('HomePage', () => {
  // Sem isto, o 'done' gravado num teste sobrevive no localStorage e o
  // resumo de progresso do teste seguinte comeca sujo.
  beforeEach(() => {
    localStorage.clear()
  })

  it('lista um seletor de status por lab', () => {
    expect(mountPage().findAllComponents(LabStatusSelect)).toHaveLength(labs.length)
  })

  it('começa com zero labs concluídos', () => {
    expect(mountPage().get('[data-testid="progress-summary"]').text()).toContain(`0/${labs.length}`)
  })

  it('recalcula o resumo quando um lab é concluído', async () => {
    const wrapper = mountPage()

    useProgressStore().setStatus('mount-props', 'done')
    await wrapper.vm.$nextTick()

    expect(wrapper.get('[data-testid="progress-summary"]').text()).toContain(`1/${labs.length}`)
  })

  it('mostra o passo a passo para criar um lab novo', () => {
    expect(mountPage().text()).toContain('Como adicionar um lab')
  })
})

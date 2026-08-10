import { beforeEach, describe, expect, it } from 'vitest'
import { mountWithApp } from '@/app/tests/mountWithApp'
import { useProgressStore } from '@/entities/lab-progress/model/progress.store'
import { CustomSelect } from '@/shared/ui'
import LabStatusSelect from './LabStatusSelect.vue'

describe('LabStatusSelect', () => {
  // A store le o localStorage ao nascer. Sem limpar, o status gravado por um
  // teste vaza para o proximo e a ordem de execucao passa a importar.
  beforeEach(() => {
    localStorage.clear()
  })

  it('começa no status atual do lab na store', () => {
    const wrapper = mountWithApp(LabStatusSelect, { props: { slug: 'mount-props' } })

    expect(wrapper.findComponent(CustomSelect).props('modelValue')).toBe('todo')
  })

  it('grava na store o status escolhido', async () => {
    const wrapper = mountWithApp(LabStatusSelect, { props: { slug: 'mount-props' } })

    await wrapper.findComponent(CustomSelect).vm.$emit('update:modelValue', 'done')

    expect(useProgressStore().statusOf('mount-props')).toBe('done')
  })

  it('oferece as três opções de status em PT-BR', () => {
    const wrapper = mountWithApp(LabStatusSelect, { props: { slug: 'mount-props' } })

    expect(wrapper.findComponent(CustomSelect).props('options')).toEqual([
      { label: 'A fazer', value: 'todo' },
      { label: 'Estudando', value: 'doing' },
      { label: 'Concluído', value: 'done' },
    ])
  })
})

import { describe, expect, it } from 'vitest'
import Button from 'primevue/button'
import { mountWithApp } from '@/app/tests/mountWithApp'
import CustomButton from './CustomButton.vue'

describe('CustomButton', () => {
  it('repassa o label para o Button do PrimeVue', () => {
    const wrapper = mountWithApp(CustomButton, { props: { label: 'Salvar' } })

    expect(wrapper.findComponent(Button).props('label')).toBe('Salvar')
  })

  it('mostra o label na tela', () => {
    const wrapper = mountWithApp(CustomButton, { props: { label: 'Salvar' } })

    expect(wrapper.text()).toContain('Salvar')
  })

  it('emite click quando pressionado', async () => {
    const wrapper = mountWithApp(CustomButton, { props: { label: 'Salvar' } })

    await wrapper.find('button').trigger('click')

    expect(wrapper.emitted('click')).toHaveLength(1)
  })

  it('não emite click quando desabilitado', async () => {
    const wrapper = mountWithApp(CustomButton, {
      props: { label: 'Salvar', disabled: true },
    })

    await wrapper.find('button').trigger('click')

    expect(wrapper.emitted('click')).toBeUndefined()
  })

  it('renderiza o conteúdo do slot no lugar do label', () => {
    const wrapper = mountWithApp(CustomButton, {
      props: { label: 'Salvar' },
      slots: { default: '<span>Conteudo customizado</span>' },
    })

    expect(wrapper.text()).toContain('Conteudo customizado')
  })
})

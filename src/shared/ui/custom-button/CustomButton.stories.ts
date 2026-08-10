import type { Meta, StoryObj } from '@storybook/vue3-vite'
import CustomButton from './CustomButton.vue'

const meta = {
  title: 'shared/CustomButton',
  component: CustomButton,
  tags: ['autodocs'],
  args: { label: 'Salvar' },
} satisfies Meta<typeof CustomButton>

export default meta
type Story = StoryObj<typeof meta>

export const Padrao: Story = {}

export const Desabilitado: Story = {
  args: { disabled: true },
}

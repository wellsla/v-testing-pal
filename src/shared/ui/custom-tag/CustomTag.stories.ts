import type { Meta, StoryObj } from '@storybook/vue3-vite'
import CustomTag from './CustomTag.vue'

const meta = {
  title: 'shared/CustomTag',
  component: CustomTag,
  tags: ['autodocs'],
  args: { value: 'Vitest' },
} satisfies Meta<typeof CustomTag>

export default meta
type Story = StoryObj<typeof meta>

export const Padrao: Story = {}
export const Sucesso: Story = { args: { severity: 'success' } }

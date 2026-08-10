import type { Meta, StoryObj } from '@storybook/vue3-vite'
import CustomProgressBar from './CustomProgressBar.vue'

const meta = {
  title: 'shared/CustomProgressBar',
  component: CustomProgressBar,
  tags: ['autodocs'],
  args: { value: 40 },
} satisfies Meta<typeof CustomProgressBar>

export default meta
type Story = StoryObj<typeof meta>

export const Padrao: Story = {}
export const Completo: Story = { args: { value: 100 } }

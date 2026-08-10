import type { Meta, StoryObj } from '@storybook/vue3-vite'
import CustomSelect from './CustomSelect.vue'

const meta = {
  title: 'shared/CustomSelect',
  component: CustomSelect,
  tags: ['autodocs'],
  args: {
    modelValue: 'todo',
    ariaLabel: 'Status',
    options: [
      { label: 'A fazer', value: 'todo' },
      { label: 'Estudando', value: 'doing' },
      { label: 'Concluído', value: 'done' },
    ],
  },
} satisfies Meta<typeof CustomSelect>

export default meta
type Story = StoryObj<typeof meta>

export const Padrao: Story = {}

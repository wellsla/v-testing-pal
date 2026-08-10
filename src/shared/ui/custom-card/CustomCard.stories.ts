import type { Meta, StoryObj } from '@storybook/vue3-vite'
import CustomCard from './CustomCard.vue'

const meta = {
  title: 'shared/CustomCard',
  component: CustomCard,
  tags: ['autodocs'],
} satisfies Meta<typeof CustomCard>

export default meta
type Story = StoryObj<typeof meta>

export const Padrao: Story = {
  render: () => ({
    components: { CustomCard },
    template: `
      <CustomCard>
        <template #title>mount() e props</template>
        <template #content>Montar um componente e passar props.</template>
      </CustomCard>
    `,
  }),
}

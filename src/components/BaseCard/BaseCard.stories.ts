import type { Meta, StoryObj } from "@storybook/vue3-vite"

import BaseCard from "@/components/BaseCard/BaseCard.vue"

const meta = {
    title: "Componentes/BaseCard",
    component: BaseCard,
    tags: ["autodocs"],
    parameters: {
        docs: {
            description: {
                component: "Cartão de conteúdo. Slots: title, subtitle, content e footer, todos opcionais.",
            },
        },
    },
} satisfies Meta<typeof BaseCard>

export default meta
type Story = StoryObj<typeof meta>

export const Padrao: Story = {
    name: "Padrão",
    render: () => ({
        components: { BaseCard },
        template: `
            <base-card>
                <template #title>mount() e props</template>
                <template #content>Montar um componente e passar props.</template>
            </base-card>
        `,
    }),
}

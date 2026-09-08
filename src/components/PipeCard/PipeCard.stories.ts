import type { Meta, StoryObj } from "@storybook/vue3-vite"

import PipeCard from "@/components/PipeCard/PipeCard.vue"

const meta = {
    title: "Componentes/PipeCard",
    component: PipeCard,
    tags: ["autodocs"],
    parameters: {
        docs: {
            description: {
                component: "Cartão de conteúdo. Slots: title, subtitle, content e footer, todos opcionais.",
            },
        },
    },
} satisfies Meta<typeof PipeCard>

export default meta
type Story = StoryObj<typeof meta>

export const Padrao: Story = {
    name: "Padrão",
    render: () => ({
        components: { PipeCard },
        template: `
            <pipe-card>
                <template #title>mount() e props</template>
                <template #content>Montar um componente e passar props.</template>
            </pipe-card>
        `,
    }),
}

import type { Meta, StoryObj } from "@storybook/vue3-vite"

import PipeProgressBar from "@/components/PipeProgressBar/PipeProgressBar.vue"

const meta = {
    title: "Componentes/PipeProgressBar",
    component: PipeProgressBar,
    tags: ["autodocs"],
    parameters: {
        docs: { description: { component: "Barra de progresso percentual." } },
    },
    argTypes: {
        value: {
            control: { type: "range", min: 0, max: 100 },
            description: "Percentual concluído, de 0 a 100",
            table: { type: { summary: "number" }, defaultValue: { summary: "-" } },
        },
    },
    args: { value: 40 },
} satisfies Meta<typeof PipeProgressBar>

export default meta
type Story = StoryObj<typeof meta>

export const Padrao: Story = { name: "Padrão" }
export const Completo: Story = { name: "Completo", args: { value: 100 } }

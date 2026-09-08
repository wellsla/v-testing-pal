import type { Meta, StoryObj } from "@storybook/vue3-vite"

import PipeButton from "@/components/PipeButton/PipeButton.vue"

const meta = {
    title: "Componentes/PipeButton",
    component: PipeButton,
    tags: ["autodocs"],
    parameters: {
        docs: { description: { component: "Botão padrão da aplicação. Envolve o Button do PrimeVue." } },
    },
    argTypes: {
        label: {
            control: "text",
            description: "Texto exibido no botão",
            table: { type: { summary: "string" }, defaultValue: { summary: "-" } },
        },
        disabled: {
            control: "boolean",
            description: "Impede o clique e aplica o estado desabilitado",
            table: { type: { summary: "boolean" }, defaultValue: { summary: "false" } },
        },
    },
    args: { label: "Salvar" },
} satisfies Meta<typeof PipeButton>

export default meta
type Story = StoryObj<typeof meta>

export const Padrao: Story = { name: "Padrão" }

export const Desabilitado: Story = {
    name: "Desabilitado",
    args: { disabled: true },
}

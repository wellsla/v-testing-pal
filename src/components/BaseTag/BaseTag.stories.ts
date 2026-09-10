import type { Meta, StoryObj } from "@storybook/vue3-vite"

import BaseTag from "@/components/BaseTag/BaseTag.vue"

const meta = {
    title: "Componentes/BaseTag",
    component: BaseTag,
    tags: ["autodocs"],
    parameters: {
        docs: { description: { component: "Etiqueta de estado. O texto deve ser substantivo, nunca verbo." } },
    },
    argTypes: {
        value: {
            control: "text",
            description: "Texto da etiqueta",
            table: { type: { summary: "string" }, defaultValue: { summary: "-" } },
        },
        severity: {
            control: "select",
            options: ["success", "info", "warn", "danger", "secondary"],
            description: "Cor semântica da etiqueta",
            table: { type: { summary: "string" }, defaultValue: { summary: "undefined" } },
        },
    },
    args: { value: "Vitest" },
} satisfies Meta<typeof BaseTag>

export default meta
type Story = StoryObj<typeof meta>

export const Padrao: Story = { name: "Padrão" }
export const Sucesso: Story = { name: "Sucesso", args: { severity: "success" } }

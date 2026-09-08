import type { Meta, StoryObj } from "@storybook/vue3-vite"

import PipeSelect from "@/components/PipeSelect/PipeSelect.vue"
import { LAB_STATUS_OPTIONS } from "@/services/lab/enums/options.ts"

const meta = {
    title: "Componentes/PipeSelect",
    component: PipeSelect,
    tags: ["autodocs"],
    parameters: {
        docs: { description: { component: "Seleção única. Recebe as opções já no formato label/value." } },
    },
    argTypes: {
        modelValue: {
            control: "text",
            description: "Valor selecionado",
            table: { type: { summary: "string" }, defaultValue: { summary: "-" } },
        },
        options: {
            control: "object",
            description: "Opções disponíveis, no formato { label, value }",
            table: { type: { summary: "SelectOptionInterface[]" }, defaultValue: { summary: "-" } },
        },
        ariaLabel: {
            control: "text",
            description: "Rótulo acessível, obrigatório quando não há label visível",
            table: { type: { summary: "string" }, defaultValue: { summary: "undefined" } },
        },
    },
    args: {
        modelValue: "todo",
        ariaLabel: "Status do lab",
        options: LAB_STATUS_OPTIONS,
    },
} satisfies Meta<typeof PipeSelect>

export default meta
type Story = StoryObj<typeof meta>

export const Padrao: Story = { name: "Padrão" }

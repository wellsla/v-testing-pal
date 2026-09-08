import { mount } from "@vue/test-utils"
import PrimeVue from "primevue/config"
import { describe, expect, it } from "vitest"

import PipeButton from "@/components/PipeButton/PipeButton.vue"
import { primeVueOptions } from "@/plugins/primevue.ts"

function mountPipeButton(props: Record<string, unknown> = {}, slots: Record<string, string> = {}) {
    return mount(PipeButton, {
        props: { label: "Salvar", ...props },
        slots,
        global: {
            plugins: [[PrimeVue, primeVueOptions]],
        },
    })
}

describe("PipeButton", () => {
    it("mostra o label na tela", () => {
        const wrapper = mountPipeButton()

        expect(wrapper.get(".pipe-button").text()).toContain("Salvar")
    })

    it("emite click quando pressionado", async () => {
        const wrapper = mountPipeButton()

        await wrapper.get(".pipe-button").trigger("click")

        expect(wrapper.emitted("click")).toHaveLength(1)
    })

    it("não emite click quando desabilitado", async () => {
        const wrapper = mountPipeButton({ disabled: true })

        await wrapper.get(".pipe-button").trigger("click")

        expect(wrapper.emitted("click")).toBeUndefined()
    })

    it("renderiza o conteúdo do slot no lugar do label", () => {
        const wrapper = mountPipeButton({}, { default: "<span>Conteudo customizado</span>" })

        expect(wrapper.text()).toContain("Conteudo customizado")
    })
})

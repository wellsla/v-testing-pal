import { mount } from "@vue/test-utils"
import PrimeVue from "primevue/config"
import { describe, expect, it } from "vitest"

import BaseButton from "@/components/BaseButton/BaseButton.vue"
import { primeVueOptions } from "@/plugins/primevue.ts"

function mountBaseButton(props: Record<string, unknown> = {}, slots: Record<string, string> = {}) {
    return mount(BaseButton, {
        props: { label: "Salvar", ...props },
        slots,
        global: {
            plugins: [[PrimeVue, primeVueOptions]],
        },
    })
}

describe("BaseButton", () => {
    it("mostra o label na tela", () => {
        const wrapper = mountBaseButton()

        expect(wrapper.get(".base-button").text()).toContain("Salvar")
    })

    it("emite click quando pressionado", async () => {
        const wrapper = mountBaseButton()

        await wrapper.get(".base-button").trigger("click")

        expect(wrapper.emitted("click")).toHaveLength(1)
    })

    it("não emite click quando desabilitado", async () => {
        const wrapper = mountBaseButton({ disabled: true })

        await wrapper.get(".base-button").trigger("click")

        expect(wrapper.emitted("click")).toBeUndefined()
    })

    it("renderiza o conteúdo do slot no lugar do label", () => {
        const wrapper = mountBaseButton({}, { default: "<span>Conteudo customizado</span>" })

        expect(wrapper.text()).toContain("Conteudo customizado")
    })
})

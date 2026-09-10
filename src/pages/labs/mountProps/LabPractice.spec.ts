import { mount, RouterLinkStub } from "@vue/test-utils"
import PrimeVue from "primevue/config"
import { describe, expect, it } from "vitest"

import LabPractice from "@/pages/labs/mountProps/LabPractice.vue"
import BaseTag from "@/components/BaseTag/BaseTag.vue"
import { primeVueOptions } from "@/plugins/primevue.ts"

// A página usa LabShell, que renderiza <router-link>. RouterLinkStub troca o
// componente por um dublê, evitando montar um router inteiro só por causa disso.
function mountLabPractice() {
    return mount(LabPractice, {
        global: {
            plugins: [[PrimeVue, primeVueOptions]],
            stubs: { RouterLink: RouterLinkStub },
        },
    })
}

describe("LabPractice do lab mount-props", () => {
    it("mostra o título do lab vindo do registry", () => {
        const wrapper = mountLabPractice()

        expect(wrapper.get(".lab-shell__title").text()).toBe("mount() e props")
    })

    it("renderiza a etiqueta com o valor inicial da prop", () => {
        const wrapper = mountLabPractice()

        expect(wrapper.findComponent(BaseTag).props("value")).toBe("Vitest")
    })

    it("atualiza a etiqueta quando a prop muda pelo campo de texto", async () => {
        const wrapper = mountLabPractice()

        await wrapper.get(".lab-practice__input").setValue("Playwright")

        expect(wrapper.findComponent(BaseTag).props("value")).toBe("Playwright")
        expect(wrapper.get(".base-tag").text()).toContain("Playwright")
    })

    it("oferece o link para os casos de uso", () => {
        const wrapper = mountLabPractice()

        const destinos = wrapper.findAllComponents(RouterLinkStub).map((link) => link.props("to"))

        expect(wrapper.get(".lab-shell__switch").text()).toBe("Casos de uso")
        expect(destinos).toContain("/labs/mount-props/cases")
    })
})

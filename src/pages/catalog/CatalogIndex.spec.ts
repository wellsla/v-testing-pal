import { mount, RouterLinkStub } from "@vue/test-utils"
import PrimeVue from "primevue/config"
import { describe, expect, it } from "vitest"

import CatalogIndex from "@/pages/catalog/CatalogIndex.vue"
import BaseCard from "@/components/BaseCard/BaseCard.vue"
import { primeVueOptions } from "@/plugins/primevue.ts"
import { LABS } from "@/shared/variables/LabsVariables.ts"

function mountCatalogIndex() {
    return mount(CatalogIndex, {
        global: {
            plugins: [[PrimeVue, primeVueOptions]],
            stubs: { RouterLink: RouterLinkStub },
        },
    })
}

describe("CatalogIndex", () => {
    it("renderiza exatamente um card por lab do registry", () => {
        const wrapper = mountCatalogIndex()

        expect(wrapper.findAllComponents(BaseCard)).toHaveLength(LABS.length)
    })

    it("mostra o título e o resumo de cada lab", () => {
        const texto = mountCatalogIndex().text()

        for (const lab of LABS) {
            expect(texto).toContain(lab.title)
            expect(texto).toContain(lab.summary)
        }
    })

    it("agrupa os cards sob o rótulo do tema", () => {
        const wrapper = mountCatalogIndex()

        expect(wrapper.get(".catalog-index__section-title").text()).toBe("Vue Test Utils")
    })

    it("aponta cada card para a rota do seu lab", () => {
        const wrapper = mountCatalogIndex()

        const paresRenderizados = wrapper.findAllComponents(RouterLinkStub).map((link) => ({
            to: link.props("to"),
            texto: link.text(),
        }))

        for (const lab of LABS) {
            const par = paresRenderizados.find((item) => item.to === `/labs/${lab.slug}`)

            expect(par, `nenhum link aponta para /labs/${lab.slug}`).toBeDefined()
            expect(par?.texto).toContain(lab.title)
        }
    })
})

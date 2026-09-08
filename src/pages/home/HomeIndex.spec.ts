import { mount, RouterLinkStub } from "@vue/test-utils"
import { createPinia } from "pinia"
import PrimeVue from "primevue/config"
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest"

import HomeIndex from "@/pages/home/HomeIndex.vue"
import LabStatusSelect from "@/features/lab/components/LabStatusSelect.vue"
import { primeVueOptions } from "@/plugins/primevue.ts"
import { matchMediaStub } from "@/shared/testing/matchMediaStub.ts"
import { useLabProgressStore } from "@/store/pinia/modules/labProgress.ts"
import { LabStatusEnum } from "@/services/lab/enums/index.ts"
import { LABS } from "@/shared/variables/LabsVariables.ts"

// A página usa <router-link>. RouterLinkStub troca o componente por um dublê,
// evitando montar um router inteiro só por causa disso.
function mountHomeIndex() {
    return mount(HomeIndex, {
        global: {
            plugins: [createPinia(), [PrimeVue, primeVueOptions]],
            stubs: { RouterLink: RouterLinkStub },
        },
    })
}

describe("HomeIndex", () => {
    // Sem isto, o "done" gravado num teste sobrevive no localStorage e o resumo
    // de progresso do teste seguinte começa sujo.
    // O Select do PrimeVue consulta window.matchMedia no mounted; ver
    // src/shared/testing/matchMediaStub.ts.
    beforeAll(() => {
        vi.stubGlobal("matchMedia", matchMediaStub)
    })

    afterAll(() => {
        vi.unstubAllGlobals()
    })

    beforeEach(() => {
        localStorage.clear()
    })

    it("lista um seletor de status por lab", () => {
        const wrapper = mountHomeIndex()

        expect(wrapper.findAllComponents(LabStatusSelect)).toHaveLength(LABS.length)
    })

    it("começa com zero labs concluídos", () => {
        const wrapper = mountHomeIndex()

        expect(wrapper.get(".home-index__progress-summary").text()).toContain(`0/${LABS.length}`)
    })

    it("recalcula o resumo quando um lab é concluído", async () => {
        const wrapper = mountHomeIndex()

        useLabProgressStore().setStatus("mount-props", LabStatusEnum.DONE)
        await wrapper.vm.$nextTick()

        expect(wrapper.get(".home-index__progress-summary").text()).toContain(`1/${LABS.length}`)
    })

    it("aponta cada item da lista para a rota do seu lab", () => {
        const wrapper = mountHomeIndex()

        const destinos = wrapper.findAllComponents(RouterLinkStub).map((link) => link.props("to"))

        for (const lab of LABS) {
            expect(destinos).toContain(`/labs/${lab.slug}`)
        }
    })

    it("mostra o passo a passo para criar um lab novo", () => {
        const wrapper = mountHomeIndex()

        expect(wrapper.get(".home-index__guide-title").text()).toBe("Como adicionar um lab")
    })
})

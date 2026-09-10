import { mount } from "@vue/test-utils"
import { createPinia } from "pinia"
import PrimeVue from "primevue/config"
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest"

import LabStatusSelect from "@/features/lab/components/LabStatusSelect.vue"
import BaseSelect from "@/components/BaseSelect/BaseSelect.vue"
import { primeVueOptions } from "@/plugins/primevue.ts"
import { matchMediaStub } from "@/shared/testing/matchMediaStub.ts"
import { useLabProgressStore } from "@/store/pinia/modules/labProgress.ts"
import { LabStatusEnum } from "@/services/lab/enums/index.ts"

function mountLabStatusSelect(props: Record<string, unknown> = {}) {
    return mount(LabStatusSelect, {
        props: { slug: "mount-props", ...props },
        global: {
            plugins: [createPinia(), [PrimeVue, primeVueOptions]],
        },
    })
}

describe("LabStatusSelect", () => {
    // A store lê o localStorage ao nascer. Sem limpar, o status gravado por um
    // teste vaza para o próximo e a ordem de execução passa a importar.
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

    it("começa no status atual do lab na store", () => {
        const wrapper = mountLabStatusSelect()

        expect(wrapper.findComponent(BaseSelect).props("modelValue")).toBe(LabStatusEnum.TODO)
    })

    it("grava na store o status escolhido", async () => {
        const wrapper = mountLabStatusSelect()

        await wrapper.findComponent(BaseSelect).vm.$emit("update:modelValue", LabStatusEnum.DONE)

        expect(useLabProgressStore().statusOf("mount-props")).toBe(LabStatusEnum.DONE)
    })

    it("oferece as três opções de status em pt-BR", () => {
        const wrapper = mountLabStatusSelect()

        expect(wrapper.findComponent(BaseSelect).props("options")).toEqual([
            { label: "A fazer", value: "todo" },
            { label: "Estudando", value: "doing" },
            { label: "Concluído", value: "done" },
        ])
    })
})

import { enableAutoUnmount, mount } from "@vue/test-utils"
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest"

import BaseSelect from "@/components/BaseSelect/BaseSelect.vue"
import { createAppVuetify } from "@/plugins/vuetify.ts"
import { matchMediaStub } from "@/shared/testing/matchMediaStub.ts"
import { LAB_STATUS_OPTIONS } from "@/services/lab/enums/options.ts"

function mountBaseSelect(props: Record<string, unknown> = {}) {
    return mount(BaseSelect, {
        props: { modelValue: "todo", options: LAB_STATUS_OPTIONS, ariaLabel: "Status do lab", ...props },
        global: {
            plugins: [createAppVuetify()],
        },
        // O menu do Vuetify é teleportado para o document.
        attachTo: document.body,
    })
}

// Sem desmontar, o overlay do teste anterior fica no document e a contagem de
// opções do teste seguinte vem dobrada.
enableAutoUnmount(afterEach)

// O overlay do Select é teleportado para fora do wrapper, então a busca é no
async function selecionarOpcao(indice: number): Promise<void> {
    // O overlay entra depois do ciclo de renderização do menu.
    await new Promise((resolve) => setTimeout(resolve, 0))

    const opcao = document.querySelectorAll("[role=\"option\"]")[indice] as HTMLElement

    opcao.dispatchEvent(new MouseEvent("click", { bubbles: true }))
}

async function abrirLista(wrapper: ReturnType<typeof mountBaseSelect>): Promise<void> {
    await wrapper.get(".v-field").trigger("mousedown")
}

describe("BaseSelect", () => {
    // Ver o porquê do stub em src/shared/testing/matchMediaStub.ts.
    beforeAll(() => {
        vi.stubGlobal("matchMedia", matchMediaStub)
    })

    afterAll(() => {
        vi.unstubAllGlobals()
    })

    it("exibe o rótulo da opção selecionada", () => {
        const wrapper = mountBaseSelect()

        expect(wrapper.get(".base-select").text()).toContain("A fazer")
    })

    it("expõe o rótulo acessível recebido por prop", () => {
        const wrapper = mountBaseSelect()
        const combobox = wrapper.get("input[role=\"combobox\"]")
        const labelId = combobox.attributes("aria-labelledby")

        expect(labelId).toBeTruthy()
        expect(wrapper.get(`#${labelId}`).text()).toBe("Status do lab")
    })

    it("lista uma opção por item recebido ao abrir", async () => {
        const wrapper = mountBaseSelect()

        await abrirLista(wrapper)

        expect(document.querySelectorAll("[role=\"option\"]")).toHaveLength(LAB_STATUS_OPTIONS.length)
    })

    it("emite update:modelValue com o valor da opção escolhida", async () => {
        const wrapper = mountBaseSelect()

        await abrirLista(wrapper)
        await selecionarOpcao(2)

        expect(wrapper.emitted("update:modelValue")).toEqual([["done"]])
    })

    it("não emite nada quando a lista apenas abre", async () => {
        const wrapper = mountBaseSelect()

        await abrirLista(wrapper)

        expect(wrapper.emitted("update:modelValue")).toBeUndefined()
    })
})

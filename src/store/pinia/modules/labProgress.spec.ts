import { createPinia, setActivePinia } from "pinia"
import { beforeEach, describe, expect, it, vi } from "vitest"

import { LAB_PROGRESS_STORAGE_KEY, useLabProgressStore } from "@/store/pinia/modules/labProgress.ts"
import { LabStatusEnum } from "@/services/lab/enums/index.ts"

describe("useLabProgressStore", () => {
    beforeEach(() => {
        localStorage.clear()
        setActivePinia(createPinia())
    })

    it("considera um lab desconhecido como a fazer", () => {
        const store = useLabProgressStore()

        expect(store.statusOf("mount-props")).toBe(LabStatusEnum.TODO)
    })

    it("guarda o status definido para um lab", () => {
        const store = useLabProgressStore()

        store.setStatus("mount-props", LabStatusEnum.DOING)

        expect(store.statusOf("mount-props")).toBe(LabStatusEnum.DOING)
    })

    it("não mistura o status entre labs diferentes", () => {
        const store = useLabProgressStore()

        store.setStatus("mount-props", LabStatusEnum.DONE)
        store.setStatus("emits", LabStatusEnum.DOING)

        expect(store.statusOf("mount-props")).toBe(LabStatusEnum.DONE)
        expect(store.statusOf("emits")).toBe(LabStatusEnum.DOING)
    })

    it("conta apenas os labs concluídos", () => {
        const store = useLabProgressStore()

        store.setStatus("a", LabStatusEnum.DONE)
        store.setStatus("b", LabStatusEnum.DOING)
        store.setStatus("c", LabStatusEnum.DONE)

        expect(store.doneCount(["a", "b", "c"])).toBe(2)
    })

    it("persiste no localStorage a cada mudança", () => {
        const spy = vi.spyOn(Storage.prototype, "setItem")
        const store = useLabProgressStore()

        store.setStatus("mount-props", LabStatusEnum.DONE)

        expect(spy).toHaveBeenCalledWith(LAB_PROGRESS_STORAGE_KEY, JSON.stringify({ "mount-props": "done" }))
        spy.mockRestore()
    })

    it("recupera o progresso salvo ao iniciar", () => {
        localStorage.setItem(LAB_PROGRESS_STORAGE_KEY, JSON.stringify({ "mount-props": "done" }))
        setActivePinia(createPinia())

        const store = useLabProgressStore()

        expect(store.statusOf("mount-props")).toBe(LabStatusEnum.DONE)
    })

    it("ignora um localStorage corrompido em vez de quebrar", () => {
        localStorage.setItem(LAB_PROGRESS_STORAGE_KEY, "isto nao e json")
        setActivePinia(createPinia())

        const store = useLabProgressStore()

        expect(store.statusOf("mount-props")).toBe(LabStatusEnum.TODO)
    })
})

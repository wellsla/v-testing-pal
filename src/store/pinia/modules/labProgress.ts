import { ref, watch } from "vue"
import { defineStore } from "pinia"

import { LabStatusEnum } from "@/services/lab/enums/index.ts"

export const LAB_PROGRESS_STORAGE_KEY = "v-testing-pal:lab-progress"

export type LabProgressMap = Record<string, LabStatusEnum>

function readFromStorage(): LabProgressMap {
    try {
        const raw = localStorage.getItem(LAB_PROGRESS_STORAGE_KEY)

        return raw ? (JSON.parse(raw) as LabProgressMap) : {}
    } catch {
        // localStorage indisponível ou conteúdo corrompido: começar zerado é
        // preferível a derrubar a aplicação por causa do progresso de estudo.
        return {}
    }
}

export const useLabProgressStore = defineStore("labProgress", () => {
    const statusBySlug = ref<LabProgressMap>(readFromStorage())

    function statusOf(slug: string): LabStatusEnum {
        return statusBySlug.value[slug] ?? LabStatusEnum.TODO
    }

    function setStatus(slug: string, status: LabStatusEnum): void {
        statusBySlug.value = { ...statusBySlug.value, [slug]: status }
    }

    function doneCount(slugs: string[]): number {
        return slugs.filter((slug) => statusOf(slug) === LabStatusEnum.DONE).length
    }

    // flush "sync" mantém o teste determinístico: a escrita acontece dentro da
    // mesma tarefa da chamada a setStatus, sem precisar de await nextTick().
    watch(
        statusBySlug,
        (value) => {
            localStorage.setItem(LAB_PROGRESS_STORAGE_KEY, JSON.stringify(value))
        },
        { deep: true, flush: "sync" }
    )

    return { statusBySlug, statusOf, setStatus, doneCount }
})

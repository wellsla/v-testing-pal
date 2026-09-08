import { LabGroupEnum } from "@/services/lab/enums/index.ts"
import type { LabInterface } from "@/services/lab/interfaces/index.ts"

/**
 * Fonte única dos labs. Adicionar uma entrada aqui alimenta o catálogo, a
 * sidebar e o progresso. A rota correspondente é declarada à mão em
 * `src/router/routes/Labs.ts` — `Labs.spec.ts` falha se você esquecer.
 */
export const LABS: LabInterface[] = [
    {
        slug: "mount-props",
        title: "mount() e props",
        summary: "Montar um componente e passar props com o Vue Test Utils.",
        group: LabGroupEnum.TEST_UTILS,
        docSection: "Vue Test Utils › Mounting & props",
    },
]

import type { LabGroupEnum } from "@/services/lab/enums/index.ts"

export interface LabInterface {
    /** Usado na URL, no nome da rota e como chave do progresso. */
    slug: string
    title: string
    summary: string
    group: LabGroupEnum
    docSection: string
}

export interface LabGroupSectionInterface {
    group: LabGroupEnum
    label: string
    labs: LabInterface[]
}

export interface LabListParams {
    group?: LabGroupEnum
}

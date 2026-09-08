import { describe, expect, it } from "vitest"

import { groupLabs } from "@/shared/helpers/labGroupHelper.ts"
import { LabGroupEnum } from "@/services/lab/enums/index.ts"
import type { LabInterface } from "@/services/lab/interfaces/index.ts"

function fakeLab(slug: string, group: LabGroupEnum): LabInterface {
    return { slug, title: slug, summary: "", group, docSection: "" }
}

describe("groupLabs", () => {
    it("agrupa os labs por tema", () => {
        const sections = groupLabs([
            fakeLab("a", LabGroupEnum.VITEST),
            fakeLab("b", LabGroupEnum.TEST_UTILS),
            fakeLab("c", LabGroupEnum.VITEST),
        ])

        expect(sections).toHaveLength(2)
        expect(sections[0]?.labs.map((lab) => lab.slug)).toEqual(["b"])
        expect(sections[1]?.labs.map((lab) => lab.slug)).toEqual(["a", "c"])
    })

    it("mantém a ordem fixa dos temas, independente da ordem de entrada", () => {
        const sections = groupLabs([fakeLab("a", LabGroupEnum.MSW), fakeLab("b", LabGroupEnum.TEST_UTILS)])

        expect(sections.map((section) => section.group)).toEqual([LabGroupEnum.TEST_UTILS, LabGroupEnum.MSW])
    })

    it("omite temas sem nenhum lab", () => {
        const sections = groupLabs([fakeLab("a", LabGroupEnum.VITEST)])

        expect(sections.map((section) => section.group)).toEqual([LabGroupEnum.VITEST])
    })

    it("devolve lista vazia quando não há labs", () => {
        expect(groupLabs([])).toEqual([])
    })

    it("expõe um rótulo legível para cada tema", () => {
        const sections = groupLabs([fakeLab("a", LabGroupEnum.TEST_UTILS)])

        expect(sections[0]?.label).toBe("Vue Test Utils")
    })
})

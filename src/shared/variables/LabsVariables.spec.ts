import { describe, expect, it } from "vitest"

import { LABS } from "@/shared/variables/LabsVariables.ts"

describe("registry de labs", () => {
    it("não tem slugs repetidos", () => {
        const slugs = LABS.map((lab) => lab.slug)

        expect(new Set(slugs).size).toBe(slugs.length)
    })

    it("usa slug em kebab-case, seguro para URL", () => {
        for (const lab of LABS) {
            expect(lab.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
        }
    })

    it("preenche título, resumo e seção da doc em todos os labs", () => {
        for (const lab of LABS) {
            expect(lab.title.length).toBeGreaterThan(0)
            expect(lab.summary.length).toBeGreaterThan(0)
            expect(lab.docSection.length).toBeGreaterThan(0)
        }
    })

    it("tem ao menos um lab cadastrado", () => {
        expect(LABS.length).toBeGreaterThan(0)
    })
})

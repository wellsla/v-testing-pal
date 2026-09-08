import { describe, expect, it } from "vitest"

import labsRoutes from "@/router/routes/Labs.ts"
import { LABS } from "@/shared/variables/LabsVariables.ts"

const paths = labsRoutes.map((route) => route.path)

describe("rotas dos labs", () => {
    it("declara a rota de prática de cada lab do registry", () => {
        for (const lab of LABS) {
            expect(paths, `falta a rota de prática de ${lab.slug}`).toContain(`/labs/${lab.slug}`)
        }
    })

    it("declara a rota de casos de uso de cada lab do registry", () => {
        for (const lab of LABS) {
            expect(paths, `falta a rota de casos de ${lab.slug}`).toContain(`/labs/${lab.slug}/cases`)
        }
    })

    it("não deixa rota órfã, sem lab correspondente no registry", () => {
        const slugsNoRegistry = LABS.map((lab) => lab.slug)

        for (const path of paths) {
            const slug = path.split("/")[2]

            expect(slugsNoRegistry, `a rota ${path} não tem lab no registry`).toContain(slug)
        }
    })

    it("nomeia as rotas no padrão modulo.feature.acao", () => {
        for (const route of labsRoutes) {
            expect(String(route.name)).toMatch(/^labs\.[a-z][A-Za-z]+\.(practice|cases)$/)
        }
    })

    it("declara exatamente duas rotas por lab", () => {
        expect(labsRoutes).toHaveLength(LABS.length * 2)
    })
})

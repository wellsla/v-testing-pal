import { describe, expect, it } from "vitest"
import { http as mswHttp, HttpResponse } from "msw"

import LabService from "@/services/lab/LabService.ts"
import { server } from "@/mocks/server.ts"
import { LabGroupEnum } from "@/services/lab/enums/index.ts"
import { LABS } from "@/shared/variables/LabsVariables.ts"

describe("LabService", () => {
    it("devolve a coleção de labs desembrulhada do envelope", async () => {
        const response = await LabService.list()

        expect(response.data.map((lab) => lab.slug)).toEqual(LABS.map((lab) => lab.slug))
    })

    it("repassa o filtro de tema como query string", async () => {
        const response = await LabService.list({ group: LabGroupEnum.PLAYWRIGHT })

        expect(response.data).toEqual([])
    })

    it("devolve um lab pelo slug", async () => {
        const lab = await LabService.get("mount-props")

        expect(lab.title).toBe("mount() e props")
    })

    it("propaga o erro quando o lab não existe", async () => {
        await expect(LabService.get("lab-inexistente")).rejects.toMatchObject({
            response: { status: 404 },
        })
    })

    it("propaga a falha quando a API responde erro de servidor", async () => {
        // Handler pontual: sobrescreve o padrão só neste teste, e resetHandlers()
        // no afterEach global desfaz a troca.
        server.use(mswHttp.get("/api/labs", () => new HttpResponse(null, { status: 500 })))

        await expect(LabService.list()).rejects.toMatchObject({ response: { status: 500 } })
    })
})

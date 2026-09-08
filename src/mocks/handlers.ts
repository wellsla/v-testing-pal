import { http as mswHttp, HttpResponse } from "msw"

import { LABS } from "@/shared/variables/LabsVariables.ts"

const API_BASE_URL = import.meta.env.VITE_API_URL ?? "/api/"

/**
 * Handlers compartilhados pelo worker do navegador e pelo server dos testes.
 * Espelham o envelope da API do PipeRun: coleção em `data`, item também em `data`.
 */
export const handlers = [
    mswHttp.get(`${API_BASE_URL}labs`, ({ request }) => {
        const group = new URL(request.url).searchParams.get("group")
        const labs = group ? LABS.filter((lab) => lab.group === group) : LABS

        return HttpResponse.json({ data: labs, meta: { total: labs.length, current_page: 1, per_page: 15 } })
    }),

    mswHttp.get(`${API_BASE_URL}labs/:slug`, ({ params }) => {
        const lab = LABS.find((item) => item.slug === params.slug)

        if (!lab) {
            return HttpResponse.json({ message: "Não foi possível encontrar este lab" }, { status: 404 })
        }

        return HttpResponse.json({ data: lab })
    }),
]

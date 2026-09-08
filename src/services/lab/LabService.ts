import { http } from "@/plugins/http/index.ts"
import type { LabInterface, LabListParams } from "@/services/lab/interfaces/index.ts"
import type { CollectionResponseInterface } from "@/shared/interfaces/api.ts"

async function list(
    params: LabListParams = {},
    signal?: AbortSignal
): Promise<CollectionResponseInterface<LabInterface[]>> {
    const { data } = await http.get("labs", { params, signal })

    return data
}

async function get(slug: string, signal?: AbortSignal): Promise<LabInterface> {
    const {
        data: { data },
    } = await http.get(`labs/${slug}`, { signal })

    return data
}

export default {
    list,
    get,
}

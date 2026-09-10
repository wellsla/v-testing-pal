import axios, { type AxiosInstance } from "axios"

const DEFAULT_BASE_URL = "/api/"

/**
 * Instância única de Axios usada por toda a camada de services.
 *
 * A instância é criada na carga do módulo, e não instalada por um plugin no boot
 * da aplicação, para que um spec possa importar um service sem subir o app.
 */
export function createInstance(): AxiosInstance {
    return axios.create({
        baseURL: import.meta.env.VITE_API_URL ?? DEFAULT_BASE_URL,
        headers: { "X-Application-Id": "v-testing-pal" },
    })
}

export const http: AxiosInstance = createInstance()

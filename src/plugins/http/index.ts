import axios, { type AxiosInstance } from "axios"

const DEFAULT_BASE_URL = "/api/"

/**
 * Instância única de Axios usada por toda a camada de services.
 *
 * No piperun-dev o `http` é criado por um plugin instalado no boot da aplicação
 * (`plugins/http`), e os services importam a instância já pronta. Aqui a criação
 * é imediata para que um spec possa importar um service sem subir o app — o
 * ponto de importação (`import { http } from "@/plugins/http/index.ts"`) é o mesmo.
 */
export function createInstance(): AxiosInstance {
    return axios.create({
        baseURL: import.meta.env.VITE_API_URL ?? DEFAULT_BASE_URL,
        headers: { "X-Application-Id": "v-testing-pal" },
    })
}

export const http: AxiosInstance = createInstance()

/// <reference types="vite/client" />

interface ImportMetaEnv {
    /** baseURL do cliente HTTP. Sem valor, o padrao e "/api/", servido pelo MSW. */
    readonly VITE_API_URL?: string
}

interface ImportMeta {
    readonly env: ImportMetaEnv
}

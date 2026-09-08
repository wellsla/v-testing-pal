/// <reference types="vite/client" />

interface ImportMetaEnv {
    /** Token de licenca do PrimeVue 5. Ver .env.example. */
    readonly VITE_PRIMEUI_LICENSE?: string
    /** baseURL do cliente HTTP. Sem valor, o padrao e "/api/", servido pelo MSW. */
    readonly VITE_API_URL?: string
}

interface ImportMeta {
    readonly env: ImportMetaEnv
}

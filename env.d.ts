/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Token de licenca do PrimeVue 5. Ver .env.example. */
  readonly VITE_PRIMEUI_LICENSE?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

import { setupWorker } from "msw/browser"

import { handlers } from "@/mocks/handlers.ts"

/** Usado no navegador (dev e Storybook), a partir de `public/mockServiceWorker.js`. */
export const worker = setupWorker(...handlers)

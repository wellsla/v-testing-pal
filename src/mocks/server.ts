import { setupServer } from "msw/node"

import { handlers } from "@/mocks/handlers.ts"

/** Usado pelos specs de Vitest. O ciclo de vida fica em `src/mocks/vitest.setup.ts`. */
export const server = setupServer(...handlers)

import { afterAll, afterEach, beforeAll } from "vitest"

import { server } from "@/mocks/server.ts"

// Registrado em vitest.config.ts (projeto jsdom). `onUnhandledRequest: "error"`
// transforma uma chamada de rede sem handler em falha de teste, em vez de deixá-la
// vazar para a rede real e falhar por timeout muito depois.
beforeAll(() => server.listen({ onUnhandledRequest: "error" }))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

import { afterAll, afterEach, beforeAll } from "vitest"

import { server } from "@/mocks/server.ts"

// O jsdom não implementa Visual Viewport. Os overlays do Vuetify observam essa
// API para recalcular a posição do menu quando a viewport muda.
if (!("visualViewport" in globalThis)) {
    Object.defineProperty(globalThis, "visualViewport", {
        configurable: true,
        value: {
            width: window.innerWidth,
            height: window.innerHeight,
            offsetLeft: 0,
            offsetTop: 0,
            pageLeft: 0,
            pageTop: 0,
            scale: 1,
            onresize: null,
            onscroll: null,
            addEventListener: () => {},
            removeEventListener: () => {},
            dispatchEvent: () => false,
        } satisfies Partial<VisualViewport>,
    })
}

if (!("ResizeObserver" in globalThis)) {
    Object.defineProperty(globalThis, "ResizeObserver", {
        configurable: true,
        value: class ResizeObserverStub {
            observe(): void {}
            unobserve(): void {}
            disconnect(): void {}
        },
    })
}

// Registrado em vitest.config.ts (projeto jsdom). `onUnhandledRequest: "error"`
// transforma uma chamada de rede sem handler em falha de teste, em vez de deixá-la
// vazar para a rede real e falhar por timeout muito depois.
beforeAll(() => server.listen({ onUnhandledRequest: "error" }))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

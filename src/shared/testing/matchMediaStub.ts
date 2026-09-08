/**
 * O jsdom não implementa window.matchMedia, e vários componentes do PrimeVue
 * (Select entre eles) chamam essa API no mounted para se adaptar ao viewport.
 * O stub responde sempre "não casa": nenhum teste deste projeto depende de
 * breakpoint.
 *
 * Use com `vi.stubGlobal("matchMedia", matchMediaStub)` em `beforeAll` e
 * `vi.unstubAllGlobals()` em `afterAll` — nunca atribuindo direto em `window`,
 * que o Vitest não consegue restaurar.
 */
export function matchMediaStub(query: string): MediaQueryList {
    return {
        matches: false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
    } as MediaQueryList
}

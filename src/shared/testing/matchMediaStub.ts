/**
 * O jsdom não implementa window.matchMedia, usado pelo tema "system" do
 * Vuetify. O stub responde sempre "não casa", portanto os testes usam o tema
 * claro; nenhum deles depende do tema ou de breakpoint.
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

/**
 * O jsdom nao implementa window.matchMedia, e componentes do PrimeVue chamam
 * essa API para se adaptar ao viewport. Sem o stub, qualquer mount que
 * renderize um Select quebra com "matchMedia is not a function".
 * O stub responde sempre "nao casa" — nenhum teste depende de breakpoint.
 */
export function installJsdomShims(): void {
  if (typeof window === 'undefined' || typeof window.matchMedia === 'function') return

  window.matchMedia = (query: string): MediaQueryList =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList
}

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Estado atual

Scaffold `create-vue` (Vue 3 + TS + Pinia + Vue Router) recém-inicializado, com Storybook 10 e MSW adicionados. `src/App.vue` ainda é o placeholder "You did it!", `src/router/index.ts` tem `routes: []` e `src/stories/*` é o conteúdo de exemplo do Storybook. Não há código de domínio ainda — os testes existentes (`src/__tests__/App.spec.ts`, `e2e/vue.spec.ts`) validam o placeholder e quebram assim que `App.vue` mudar.

## Comandos

Gerenciador: **pnpm** (`pnpm-lock.yaml` + `pnpm-workspace.yaml`).

```sh
pnpm dev                      # Vite dev server :5173
pnpm build                    # type-check + build em paralelo (run-p)
pnpm type-check               # vue-tsc --build (solution-style, 3 projetos)
pnpm lint                     # oxlint --fix, depois eslint --fix (ambos AUTOFIX)
pnpm format                   # prettier --write só em src/
pnpm storybook                # Storybook dev :6006

pnpm test:unit                # roda AMBOS os projetos vitest (ver abaixo)
pnpm test:unit --project=storybook            # só as stories, em Chromium real
pnpm test:unit src/__tests__/App.spec.ts      # arquivo único
pnpm test:unit -t "mounts renders"            # por nome do teste

npx playwright install        # obrigatório antes do primeiro e2e
pnpm test:e2e                 # sobe o dev server sozinho (webServer)
pnpm test:e2e --project=chromium
pnpm test:e2e e2e/vue.spec.ts --debug
```

## Arquitetura de testes (o ponto não óbvio)

`vitest.config.ts` define **dois projetos** no mesmo comando:

1. Projeto sem nome — `environment: 'jsdom'`, exclui `e2e/**`. Pega os specs em `src/**/__tests__/*`.
2. Projeto `storybook` — plugin `@storybook/addon-vitest/vitest-plugin` transforma cada `*.stories.ts` em teste e roda em **Chromium real** via `@vitest/browser-playwright` (headless). Isso significa que `pnpm test:unit` exige os browsers do Playwright instalados; sem eles esse projeto falha.

Escrever uma story é escrever um smoke test. Use `--project` para isolar quando o browser não estiver disponível.

E2E (`playwright.config.ts`) tem `webServer` próprio: local usa `pnpm dev` (:5173), CI usa `pnpm preview` (:4173) e por isso exige `pnpm build` antes. Chromium + Firefox habilitados; `headless` só em CI.

## Convenções que o tooling impõe

- **Alias `@` → `src/`**, definido em `vite.config.ts` e espelhado em `tsconfig.app.json`. Ao mexer em um, mexa no outro.
- **`noUncheckedIndexedAccess: true`** em `tsconfig.app.json` — acesso por índice retorna `T | undefined`. Trate ou faça narrowing; não silencie com `!` sem motivo.
- **TS solution-style**: `tsconfig.app.json` (app, exclui `src/**/__tests__/*`), `tsconfig.vitest.json` (só os testes, `types: ["node", "jsdom"]`), `tsconfig.node.json` (arquivos de config). Teste novo fora de `src/**/__tests__/` não é type-checkado.
- **Prettier**: sem ponto e vírgula, aspas simples, largura 100. `pnpm format` só toca `src/` — configs na raiz ficam de fora.
- **Lint em duas camadas**: oxlint (`.oxlintrc.json`, `correctness: error`) roda primeiro e o ESLint importa suas regras via `pluginOxlint.buildFromOxlintConfigFile` para não duplicar. Regra nova de correctness vai no `.oxlintrc.json`.

## MSW

`msw` está instalado e o worker gerado em `public/mockServiceWorker.js`, mas **não há handlers nem `setupWorker`/`setupServer` em lugar nenhum** — a integração está pela metade. `pnpm-workspace.yaml` tem `allowBuilds.msw: false`, ou seja o postinstall do MSW não roda: ao atualizar a versão, regenere o worker manualmente com `pnpm dlx msw init public`.

## Antes de commitar

`pnpm lint && pnpm type-check && pnpm test:unit` — nesta ordem, porque `lint` altera arquivos.

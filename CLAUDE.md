# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Propósito

Laboratório para praticar **Vitest, Playwright e MSW** num ambiente que espelha o front do
`piperun-dev`. O que se aprende aqui tem que colar lá sem tradução: por isso a estrutura de
pastas, o estilo de código, as convenções de teste e o tooling seguem
`piperun-dev/.github/instructions/front.*.instructions.md`. Ao alterar este projeto, confira
antes o que aquelas instruções dizem — elas são a fonte de verdade, não o hábito do scaffold
`create-vue` que originou o repositório.

**Divergências deliberadas** (o piperun-dev não tem nenhuma das duas hoje):

- **Playwright** para E2E — não existe no piperun-dev; é o pilar de estudo.
- **MSW** para mock de rede — não existe no piperun-dev, que mocka services com `vi.mock`.
  Pratique os dois caminhos: MSW aqui, `vi.mock` do service quando for para lá.

Outras diferenças (Tailwind, Feature-Sliced Design, `src/app/`, wrappers `Custom*`) foram
removidas justamente por não existirem no destino.

## Comandos

Gerenciador: **pnpm**.

```sh
pnpm dev                      # Vite dev server :5173 (o MSW sobe junto)
pnpm build                    # type-check + build em paralelo (run-p)
pnpm type-check               # vue-tsc --build (solution-style, 3 projetos)
pnpm lint                     # oxlint --fix, depois eslint --fix — TAMBÉM É O FORMATADOR
pnpm storybook                # Storybook dev :6006

pnpm test:unit                # roda AMBOS os projetos vitest (ver abaixo)
pnpm test:unit --project=unit                 # só os .spec.ts, em jsdom
pnpm test:unit --project=storybook            # só as stories, em Chromium real
pnpm test:unit src/components/PipeTag/PipeTag.spec.ts
pnpm test:unit -t "emite update"              # por nome do teste

pnpm exec playwright install  # obrigatório antes do primeiro e2e
pnpm test:e2e                 # sobe o dev server sozinho (webServer)
pnpm test:e2e --project=chromium
```

## Estrutura (espelha `piperun-dev/front/src`)

```
src/
├── pages/          # componentes de rota; a pasta espelha a URL
├── features/       # {feature}/components|composables|helpers
├── components/     # reutilizáveis cross-feature, uma pasta por componente
├── layouts/        # DefaultLayout + layouts/components/
├── services/       # {entity}/ no singular: Service + enums/ + interfaces/
├── shared/         # helpers/, interfaces/, variables/, testing/
├── store/pinia/modules/   # stores Pinia
├── plugins/        # http (axios) e primevue
├── router/routes/  # um arquivo por módulo
├── mocks/          # MSW — exclusivo deste projeto
└── assets/styles/
```

Camadas **não** são hierárquicas como no FSD: a organização é por responsabilidade. `pages/`
não guarda componente reutilizável; `components/` não guarda código de uma feature só.

## Convenções que o tooling impõe

- **4 espaços, aspas duplas, sem ponto e vírgula, LF.** Não há Prettier: o `@stylistic` dentro
  do ESLint formata, e é ele que garante **kebab-case** no template e **1 atributo por linha**
  (o Prettier colapsava os atributos e brigava com a regra — por isso saiu).
- **Extensão explícita em todo import local** (`.ts`, `.vue`), como o `import-x` exige lá.
  Habilitado por `allowImportingTsExtensions` em `tsconfig.app.json`.
- **Alias `@` → `src/`**, definido em `vite.config.ts` e espelhado em `tsconfig.app.json`.
  Ao mexer em um, mexa no outro.
- **`noUncheckedIndexedAccess: true`** — acesso por índice retorna `T | undefined`. Trate ou
  faça narrowing; não silencie com `!` sem motivo.
- **Nomes:** `{Entity}Service.ts`, `XxxInterface`/`XxxParams`/`XxxData`, `XxxEnum`,
  `XXX_LABEL_MAP` em `enums/maps.ts`, `XXX_OPTIONS` em `enums/options.ts`, helper puro com
  sufixo `Helper` em `shared/helpers/`, rota nomeada `{módulo}.{feature}.{ação}`.
- **CSS:** `<style scoped>` com classes **BEM** e design tokens `var(--p-*)`. Sem Tailwind,
  sem hex/px cravado quando existe token.
- **Componentes:** `<script setup lang="ts">`, props para baixo, emits para cima. Sem Options
  API, sem mixins, sem `provide`/`inject` entre componentes de aplicação.

## Testes

`vitest.config.ts` define **dois projetos** no mesmo comando:

1. `unit` — `environment: "jsdom"`, pega `src/**/*.spec.ts`. Carrega
   `src/mocks/vitest.setup.ts`, que sobe o MSW com `onUnhandledRequest: "error"`.
2. `storybook` — o plugin `@storybook/addon-vitest/vitest-plugin` transforma cada
   `*.stories.ts` em teste e roda em **Chromium real**. Sem os browsers do Playwright
   instalados, esse projeto falha; use `--project=unit` para isolar.

Regras de escrita (idênticas às de `front.testing.instructions.md`):

- Spec **colocado** ao lado do arquivo testado, sufixo `.spec.ts`. Nunca `__tests__/`,
  `tests/` ou qualquer árvore espelhando `src/`. Nunca `.test.ts`.
- Uma **factory de mount** no topo do arquivo; cada teste chama a factory e sobrescreve só o
  que precisa. `mount` sempre — nunca `shallowMount`.
- Registre a infraestrutura por `global.plugins`: **PrimeVue sempre**; **Pinia real** quando o
  componente lê ou escreve store. Nunca stubar a store.
- Selecione por **classe BEM** (`wrapper.get(".pipe-select")`), a mesma do `<style scoped>`.
  `pipe-test-id` é para o Playwright (o `testIdAttribute` já aponta para ele), não para o unit.
- `describe` único por unidade; `it` em português descrevendo comportamento observável;
  Arrange → Act → Assert com linha em branco entre as fases.
- Mocke **só I/O**. Globais que faltam no jsdom vão com `vi.stubGlobal` em `beforeAll` e
  `vi.unstubAllGlobals()` em `afterAll` — ver `src/shared/testing/matchMediaStub.ts`.
- Não asserte em `wrapper.vm.*`, em estilos computados nem no interior de componentes filhos.

## Adicionar um lab

1. Entrada nova em `src/shared/variables/LabsVariables.ts`.
2. Duas rotas em `src/router/routes/Labs.ts`, nomeadas `labs.<camelCase>.practice` e `.cases`.
3. `src/pages/labs/<camelCase>/` com `LabPractice.vue` e `LabCases.vue`.
4. O `.spec.ts` ao lado, usando `pages/labs/mountProps/` como gabarito.

`src/router/routes/Labs.spec.ts` falha se registry e rotas saírem de sincronia.

## Mensagens de commit

Padrão do repositório: <https://github.com/iuricode/padroes-de-commits> — código de emoji,
tipo, dois pontos e descrição. **A descrição é em inglês**, no imperativo e em minúscula, como
o histórico do repositório. É a única coisa em inglês aqui: comentários, specs e stories
continuam em português.

```
:building_construction: feat: write the message here
```

Emojis já em uso no histórico: `:sparkles:` (recurso novo), `:building_construction:` (mudança
estrutural ou de arquitetura), `:recycle:` (refatoração), `:bug:` (correção), `:books:`
(documentação), `:white_check_mark:` (testes), `:heavy_plus_sign:` / `:heavy_minus_sign:`
(dependência adicionada ou removida), `:wrench:` (configuração), `:wastebasket:` (remoção de
arquivo). A tabela completa está no link acima.

## Antes de commitar

`pnpm lint && pnpm type-check && pnpm test:unit --run && pnpm test:e2e` — nesta ordem, porque
`lint` altera arquivos.

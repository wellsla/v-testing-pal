# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Propósito

Laboratório para praticar **Vitest, Playwright e MSW** num app Vue 3 montado como um app de
produção: camadas por responsabilidade, camada de services, store Pinia, design system próprio
e Storybook. O objetivo é que o que se aprende aqui valha em qualquer código real, e não só
num exemplo de tutorial — por isso as convenções abaixo são rígidas e o tooling as cobra.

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
pnpm test:unit src/components/BaseTag/BaseTag.spec.ts
pnpm test:unit -t "emite update"              # por nome do teste

pnpm exec playwright install  # obrigatório antes do primeiro e2e
pnpm test:e2e                 # sobe o dev server sozinho (webServer)
pnpm test:e2e --project=chromium
```

## Estrutura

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
├── mocks/          # handlers do MSW
└── assets/styles/  # variables.less, utilities.less, main.less
```

A organização é por responsabilidade, não por hierarquia de camadas: não há regra de
importação "só para baixo". `pages/` não guarda componente reutilizável; `components/` não
guarda código de uma feature só.

## Convenções que o tooling impõe

- **4 espaços, aspas duplas, sem ponto e vírgula, LF.** Não há Prettier: o `@stylistic` dentro
  do ESLint formata, e é ele que garante **kebab-case** no template e **1 atributo por linha**
  (o Prettier colapsava os atributos e brigava com a regra — por isso saiu).
- **Extensão explícita em todo import local** (`.ts`, `.vue`), habilitada por
  `allowImportingTsExtensions` em `tsconfig.app.json`.
- **Alias `@` → `src/`**, definido em `vite.config.ts` e espelhado em `tsconfig.app.json`.
  Ao mexer em um, mexa no outro.
- **`noUncheckedIndexedAccess: true`** — acesso por índice retorna `T | undefined`. Trate ou
  faça narrowing; não silencie com `!` sem motivo.
- **Nomes:** componentes reutilizáveis com prefixo `Base`, `{Entity}Service.ts`,
  `XxxInterface`/`XxxParams`/`XxxData`, `XxxEnum`, `XXX_LABEL_MAP` em `enums/maps.ts`,
  `XXX_OPTIONS` em `enums/options.ts`, helper puro com sufixo `Helper` em `shared/helpers/`,
  rota nomeada `{módulo}.{feature}.{ação}`.
- **CSS:** `<style lang="less" scoped>` com classes **BEM** e design tokens `var(--p-*)`.
  Sem Tailwind, sem hex/px cravado quando existe token.
- **Utilitários primeiro:** espaçamento, flexbox, tipografia de apoio e as formas reusadas
  (`surface-card`, `surface-subtle`, `rounded-*`) vêm de `src/assets/styles/utilities.less`.
  Só o que é pontual daquele componente — pseudo-elemento, media query própria, um valor que
  só aquela tela tem — vai para o `<style lang="less" scoped>`. Não recrie no scoped o que já
  existe como utilitário.
- **Tema claro e escuro:** a aplicação segue o `prefers-color-scheme` do sistema, e é o tema
  Aura que troca os tokens. Use só tokens semânticos (`--p-content-background`,
  `--p-content-hover-background`, `--p-text-color`, `--p-text-muted-color`,
  `--p-content-border-color`). **Nunca** `--p-surface-N` nem `--p-primary-N`: aquelas escalas
  alternam entre paletas, não entre claro e escuro, e produzem texto ilegível no tema escuro.
  Para um fundo tingido pela cor primária, derive com `color-mix`.
- **Componentes:** `<script setup lang="ts">`, props para baixo, emits para cima. Sem Options
  API, sem mixins, sem `provide`/`inject` entre componentes de aplicação.

## Testes

`vitest.config.ts` define **dois projetos** no mesmo comando:

1. `unit` — `environment: "jsdom"`, pega `src/**/*.spec.ts`. Carrega
   `src/mocks/vitest.setup.ts`, que sobe o MSW com `onUnhandledRequest: "error"`.
2. `storybook` — o plugin `@storybook/addon-vitest/vitest-plugin` transforma cada
   `*.stories.ts` em teste e roda em **Chromium real**. Sem os browsers do Playwright
   instalados, esse projeto falha; use `--project=unit` para isolar.

Regras de escrita:

- Spec **colocado** ao lado do arquivo testado, sufixo `.spec.ts`. Nunca `__tests__/`,
  `tests/` ou qualquer árvore espelhando `src/`. Nunca `.test.ts`.
- Uma **factory de mount** no topo do arquivo; cada teste chama a factory e sobrescreve só o
  que precisa. `mount` sempre — nunca `shallowMount`.
- Registre a infraestrutura por `global.plugins`: **PrimeVue sempre**; **Pinia real** quando o
  componente lê ou escreve store. Nunca stubar a store.
- Selecione por **classe BEM** (`wrapper.get(".base-select")`), a mesma do `<style>`.
  `data-testid` é para o Playwright, não para o unit.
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

## Documentação pública

`README.md` (inglês) é a versão principal e `README.pt-BR.md` a tradução. Ao mudar uma, mude a
outra no mesmo commit: as duas trazem o mesmo conteúdo e cada uma linka para a outra no topo.

## Versões travadas de propósito

Três pacotes ficam abaixo do `latest` porque a versão nova conflita com o resto da árvore.
Revise quando o bloqueio cair:

| Pacote | Preso em | Motivo |
| --- | --- | --- |
| `vitest` (+ `@vitest/browser-playwright`, `@vitest/coverage-v8`) | 4.1.11 | `@storybook/addon-vitest` aceita `vitest ^3 \|\| ^4` e `@vitest/browser-playwright ^4`. Subir para 5 quebra o projeto `storybook` do Vitest. |
| `typescript` | 6.0.3 | `typescript-eslint` (via `@vue/eslint-config-typescript`) declara `typescript >=4.8.4 <6.1.0`. O TS 7 estoura o peer. |
| `jsdom` (+ `@types/jsdom` 28) | 29.1.1 | O jsdom 30 exige Node `^22.22.2 \|\| ^24.15.0 \|\| >=26`, acima do piso declarado em `engines`. |

## Mensagens de commit

Padrão do repositório: <https://github.com/iuricode/padroes-de-commits> — código de emoji,
tipo, dois pontos e descrição. **A descrição é em inglês**, no imperativo e em minúscula, como
o histórico do repositório.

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

# v-testing-pal

[English](README.md) · **Português**

Laboratório para praticar **Vitest**, **Playwright** e **MSW** num app Vue 3 montado como um
app de produção: camadas por responsabilidade, camada de services, store Pinia, um pequeno
design system e Storybook. O que se aprende aqui vale em código real, e não só num exemplo de
tutorial — por isso as convenções abaixo são rígidas e o tooling as cobra.

Stack: Vue 3.5, Vue Router 5, Pinia 4, PrimeVue 5, Vite 8, TypeScript 6, Vitest 4,
Storybook 10, Playwright 1.63, MSW 2, Axios, Less.

## Instalação

Requer Node `^22.18.0 || >=24.12.0` e pnpm.

```sh
pnpm install
pnpm exec playwright install   # usado pelo projeto storybook do Vitest e pelo E2E
cp .env.example .env.local     # cole aqui o seu token do PrimeVue
```

O PrimeVue 5 verifica um token de licença no boot. Sem ele, registra
`[PrimeUI] license is not configured` a cada mount **e injeta um banner vermelho fixo na
aplicação**. Um token de comunidade é emitido por desenvolvedor em
[primevue.org](https://primevue.org); `.env.local` é ignorado pelo git, então cada um usa o
seu. O token é lido uma vez em `src/plugins/primevue.ts` e reaproveitado pelo app, pelos testes
e pelo Storybook.

## Comandos

```sh
pnpm dev              # Vite :5173 (o worker do MSW sobe junto)
pnpm build            # type-check + build
pnpm type-check       # vue-tsc --build
pnpm lint             # oxlint --fix, depois eslint --fix — é também o formatador
pnpm storybook        # Storybook :6006
pnpm test:unit        # os dois projetos Vitest
pnpm test:e2e         # Playwright (sobe o servidor sozinho)
```

## Estrutura

A organização é por **responsabilidade**. Não há hierarquia de camadas nem regra de importação
só "para baixo".

```
src/
  main.ts                    # boot: sobe o MSW em dev e monta o app
  App.vue
  assets/styles/             # variables.less, utilities.less, main.less
  components/                # reutilizáveis cross-feature, uma pasta por componente
    BaseButton/              #   BaseButton.vue + .spec.ts + .stories.ts
    BaseCard/ BaseProgressBar/ BaseSelect/ BaseTag/
  features/
    lab/components/          # LabShell, LabStatusSelect
  layouts/
    DefaultLayout.vue
    components/AppSidebar.vue
  pages/                     # componentes de rota; a pasta espelha a URL
    home/HomeIndex.vue
    catalog/CatalogIndex.vue
    labs/mountProps/         #   LabPractice.vue e LabCases.vue
  plugins/
    http/                    # instância Axios usada por toda a camada de services
    primevue.ts              # opções compartilhadas por app, testes e Storybook
  router/routes/             # Home.ts, Catalog.ts, Labs.ts
  services/
    lab/                     # LabService.ts + enums/{index,maps,options}.ts + interfaces/
  shared/
    helpers/ interfaces/ variables/ testing/
  store/pinia/modules/       # labProgress.ts
  mocks/                     # MSW: handlers, worker (browser) e server (Vitest)
e2e/                         # specs do Playwright
```

`@` é alias de `src/` em `vite.config.ts` e em `tsconfig.app.json` — mantenha os dois em
sincronia. Todo import local carrega a extensão (`.ts`, `.vue`).

## Testes unitários

`vitest.config.ts` declara **dois projetos**, e `pnpm test:unit` roda os dois:

| Projeto     | Ambiente          | O que pega                                      |
| ----------- | ----------------- | ----------------------------------------------- |
| `unit`      | jsdom             | `src/**/*.spec.ts`, colocados ao lado do código |
| `storybook` | Chromium headless | todo `*.stories.ts` sob `src/`                  |

O projeto `unit` carrega `src/mocks/vitest.setup.ts`, que sobe o MSW com
`onUnhandledRequest: "error"` — requisição sem handler vira falha de teste, não timeout.

O projeto `storybook` passa pelo `@vitest/browser-playwright`, então exige os browsers do
Playwright instalados. Para isolar quando eles não estiverem disponíveis:

```sh
pnpm test:unit --project=unit
pnpm test:unit --project=storybook
pnpm test:unit src/components/BaseSelect/BaseSelect.spec.ts
pnpm test:unit -t "emite update"
```

### Como escrever um spec

- Spec colocado ao lado do arquivo, sufixo `.spec.ts`. Nunca pastas espelhadas nem `.test.ts`.
- Uma factory de mount no topo do arquivo; cada teste sobrescreve só o que precisa.
- `mount` sempre, nunca `shallowMount`. PrimeVue sempre em `global.plugins`; Pinia **real**
  quando houver store.
- Seletor por classe BEM, a mesma do `<style lang="less" scoped>`.
- `describe` único, `it` descrevendo comportamento observável, Arrange/Act/Assert.
- Mocke só I/O. Global faltando no jsdom vai com `vi.stubGlobal` — ver
  `src/shared/testing/matchMediaStub.ts`.

`src/components/BaseSelect/BaseSelect.spec.ts` é o gabarito mais completo: stub de global,
overlay teleportado, `attachTo` e `enableAutoUnmount`.

## Storybook

Stories ficam em `src/**/*.stories.ts`, ao lado do componente, em CSF3 com
`tags: ["autodocs"]` e `argTypes` documentando cada prop. Escrever uma story é escrever um
smoke test — o addon do Vitest roda todas em Chromium real.

```sh
pnpm storybook
pnpm build-storybook
```

## E2E

O Playwright sobe o próprio servidor: `pnpm dev` (`:5173`) local, `pnpm preview` (`:4173`) no
CI — por isso o CI precisa de `pnpm build` antes. Chromium e Firefox habilitados; headless só
no CI. Os elementos são marcados com o `data-testid` padrão.

```sh
pnpm test:e2e
pnpm test:e2e --project=chromium
pnpm test:e2e e2e/labNavigation.spec.ts --debug
```

## MSW

Não há backend neste projeto: o MSW responde por toda a API.

- `src/mocks/handlers.ts` — handlers compartilhados, no envelope da API (`data`/`meta`).
- `src/mocks/browser.ts` — worker do navegador, iniciado por `src/main.ts` em desenvolvimento.
- `src/mocks/server.ts` + `vitest.setup.ts` — `setupServer` para o projeto `unit`.

`src/services/lab/LabService.spec.ts` mostra o ciclo completo: resposta padrão, filtro por
query string, 404 e sobrescrita pontual com `server.use()`.

`pnpm-workspace.yaml` define `allowBuilds.msw: false`, então o postinstall do MSW não roda. Ao
atualizar a versão, regenere o worker manualmente:

```sh
pnpm dlx msw init public
```

## Estilos

- `<style lang="less" scoped>` com classes **BEM** e design tokens (`var(--p-*)`).
- Espaçamento, flexbox, tipografia de apoio e as formas reusadas (`surface-card`,
  `surface-subtle`, `rounded-*`) vêm de `src/assets/styles/utilities.less`. Use primeiro o
  utilitário; o bloco scoped é para o que é específico daquele componente.
- A aplicação segue o `prefers-color-scheme` do sistema. Use só tokens semânticos
  (`--p-content-background`, `--p-text-color`, `--p-text-muted-color`, …). Nunca
  `--p-surface-N` ou `--p-primary-N`: aquelas escalas alternam entre paletas, não entre claro e
  escuro, e ficam ilegíveis no tema escuro. Para um fundo tingido pela cor primária, derive com
  `color-mix`.

## Lint e formatação

Não há Prettier. O `pnpm lint` roda oxlint e depois ESLint, ambos com `--fix`, e o ESLint é
também o formatador — via `@stylistic`: 4 espaços, aspas duplas, sem ponto e vírgula,
kebab-case no template e 1 atributo por linha. O Prettier foi removido justamente porque
colapsava esses atributos numa linha só.

Regras novas de correctness vão no `.oxlintrc.json`; o ESLint as importa via
`pluginOxlint.buildFromOxlintConfigFile` para não duplicar o relatório.

## Adicionar um lab

1. Adicione a entrada em `src/shared/variables/LabsVariables.ts`.
2. Declare as duas rotas em `src/router/routes/Labs.ts` (`labs.<camelCase>.practice` e
   `.cases`).
3. Crie `src/pages/labs/<camelCase>/` com `LabPractice.vue` e `LabCases.vue`.
4. Escreva o `.spec.ts` ao lado, usando `pages/labs/mountProps/` como gabarito.

O card do catálogo e o item da sidebar aparecem sozinhos.
`src/router/routes/Labs.spec.ts` falha se o registry e as rotas saírem de sincronia.

## Versões travadas

Três pacotes ficam abaixo do `latest` porque a versão nova conflita com o resto da árvore.
Revise quando o bloqueio cair:

| Pacote | Preso em | Motivo |
| --- | --- | --- |
| `vitest` (+ `@vitest/browser-playwright`, `@vitest/coverage-v8`) | 4.1.11 | `@storybook/addon-vitest` aceita `vitest ^3 \|\| ^4` e `@vitest/browser-playwright ^4`. Subir para 5 quebra o projeto `storybook` do Vitest. |
| `typescript` | 6.0.3 | `typescript-eslint` (via `@vue/eslint-config-typescript`) declara `typescript >=4.8.4 <6.1.0`. O TS 7 estoura o peer. |
| `jsdom` (+ `@types/jsdom` 28) | 29.1.1 | O jsdom 30 exige Node `^22.22.2 \|\| ^24.15.0 \|\| >=26`, acima do piso declarado em `engines`. |

## Antes de commitar

```sh
pnpm lint && pnpm type-check && pnpm test:unit --run && pnpm test:e2e
```

Nesta ordem — `lint` altera arquivos.

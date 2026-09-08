# v-testing-pal

Laboratório para praticar **Vitest**, **Playwright** e **MSW** num ambiente que espelha o front
do CRM PipeRun. A ideia é estudar aqui e aplicar lá sem tradução: estrutura de pastas, estilo de
código, convenções de teste e tooling seguem as instruções do `piperun-dev`.

Stack: Vue 3.5, Vue Router 5, Pinia 4, PrimeVue 5, Vite 8, TypeScript 6, Vitest 4,
Storybook 10, Playwright 1.63, MSW 2, Axios.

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
[primevue.org](https://primevue.org); `.env.local` é ignorado pelo git, então cada um usa o seu.
O token é lido uma vez em `src/plugins/primevue.ts` e reaproveitado pelo app, pelos testes e
pelo Storybook.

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

A organização é por **responsabilidade**, igual à de `piperun-dev/front/src`. Não é
Feature-Sliced Design: não há hierarquia de camadas nem regra de importação só "para baixo".

```
src/
  main.ts                    # boot: sobe o MSW em dev e monta o app
  App.vue
  assets/styles/             # CSS global mínimo; o resto é <style scoped>
  components/                # reutilizáveis cross-feature, uma pasta por componente
    PipeButton/              #   PipeButton.vue + .spec.ts + .stories.ts
    PipeCard/ PipeProgressBar/ PipeSelect/ PipeTag/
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

`@` é alias de `src/` em `vite.config.ts` e em `tsconfig.app.json` — mantenha os dois em sincronia.
Todo import local carrega a extensão (`.ts`, `.vue`), como no `piperun-dev`.

## Testes unitários

`vitest.config.ts` declara **dois projetos**, e `pnpm test:unit` roda os dois:

| Projeto     | Ambiente          | O que pega                                  |
| ----------- | ----------------- | ------------------------------------------- |
| `unit`      | jsdom             | `src/**/*.spec.ts`, colocados ao lado do código |
| `storybook` | Chromium headless | todo `*.stories.ts` sob `src/`               |

O projeto `unit` carrega `src/mocks/vitest.setup.ts`, que sobe o MSW com
`onUnhandledRequest: "error"` — requisição sem handler vira falha de teste, não timeout.

O projeto `storybook` passa pelo `@vitest/browser-playwright`, então exige os browsers do
Playwright instalados. Para isolar quando eles não estiverem disponíveis:

```sh
pnpm test:unit --project=unit
pnpm test:unit --project=storybook
pnpm test:unit src/components/PipeSelect/PipeSelect.spec.ts
pnpm test:unit -t "emite update"
```

### Como escrever um spec

As regras são as de `front.testing.instructions.md` do `piperun-dev`:

- Spec colocado ao lado do arquivo, sufixo `.spec.ts`. Nunca pastas espelhadas nem `.test.ts`.
- Uma factory de mount no topo do arquivo; cada teste sobrescreve só o que precisa.
- `mount` sempre, nunca `shallowMount`. PrimeVue sempre em `global.plugins`; Pinia **real**
  quando houver store.
- Seletor por classe BEM, a mesma do `<style scoped>`.
- `describe` único, `it` em português descrevendo comportamento observável, Arrange/Act/Assert.
- Mocke só I/O. Global faltando no jsdom vai com `vi.stubGlobal` — ver
  `src/shared/testing/matchMediaStub.ts`.

`src/components/PipeSelect/PipeSelect.spec.ts` é o gabarito mais completo: stub de global,
overlay teleportado, `attachTo` e `enableAutoUnmount`.

## Storybook

Stories ficam em `src/**/*.stories.ts`, ao lado do componente, em CSF3 com `tags: ["autodocs"]`
e `argTypes` documentando cada prop. Escrever uma story é escrever um smoke test — o addon do
Vitest roda todas em Chromium real.

```sh
pnpm storybook
pnpm build-storybook
```

## E2E

O Playwright sobe o próprio servidor: `pnpm dev` (`:5173`) local, `pnpm preview` (`:4173`) no
CI — por isso o CI precisa de `pnpm build` antes. Chromium e Firefox habilitados; headless só
no CI.

`testIdAttribute` aponta para **`pipe-test-id`**, o atributo que o `piperun-dev` adotou
(ADR-0004), e não para `data-testid`. Assim `page.getByTestId("nav-catalog")` encontra
`pipe-test-id="nav-catalog"`, e o seletor escrito aqui é o mesmo que se escreve lá.

```sh
pnpm test:e2e
pnpm test:e2e --project=chromium
pnpm test:e2e e2e/labNavigation.spec.ts --debug
```

## MSW

Não há backend neste projeto: o MSW responde por toda a API.

- `src/mocks/handlers.ts` — handlers compartilhados, no envelope da API do PipeRun (`data`/`meta`).
- `src/mocks/browser.ts` — worker do navegador, iniciado por `src/main.ts` em desenvolvimento.
- `src/mocks/server.ts` + `vitest.setup.ts` — `setupServer` para o projeto `unit`.

`src/services/lab/LabService.spec.ts` mostra o ciclo completo: resposta padrão, filtro por query
string, 404 e sobrescrita pontual com `server.use()`.

`pnpm-workspace.yaml` define `allowBuilds.msw: false`, então o postinstall do MSW não roda. Ao
atualizar a versão, regenere o worker manualmente:

```sh
pnpm dlx msw init public
```

> O `piperun-dev` **não** usa MSW: lá os testes mockam o service com `vi.mock`. Pratique os dois
> caminhos — o service continua sendo a fronteira que se mocka, muda só a ferramenta.

## Lint e formatação

Não há Prettier. O `pnpm lint` roda oxlint e depois ESLint, ambos com `--fix`, e o ESLint é
também o formatador — via `@stylistic`, com as mesmas regras do `piperun-dev`: 4 espaços, aspas
duplas, sem ponto e vírgula, kebab-case no template e 1 atributo por linha. O Prettier foi
removido justamente porque colapsava os atributos numa linha só.

Regras novas de correctness vão no `.oxlintrc.json`; o ESLint as importa via
`pluginOxlint.buildFromOxlintConfigFile` para não duplicar o relatório.

## Adicionar um lab

1. Adicione a entrada em `src/shared/variables/LabsVariables.ts`.
2. Declare as duas rotas em `src/router/routes/Labs.ts` (`labs.<camelCase>.practice` e `.cases`).
3. Crie `src/pages/labs/<camelCase>/` com `LabPractice.vue` e `LabCases.vue`.
4. Escreva o `.spec.ts` ao lado, usando `pages/labs/mountProps/` como gabarito.

O card do catálogo e o item da sidebar aparecem sozinhos.
`src/router/routes/Labs.spec.ts` falha se o registry e as rotas saírem de sincronia.

## Antes de commitar

```sh
pnpm lint && pnpm type-check && pnpm test:unit --run && pnpm test:e2e
```

Nesta ordem — `lint` altera arquivos.

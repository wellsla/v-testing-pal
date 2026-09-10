# v-testing-pal

**English** · [Português](README.pt-BR.md)

A hands-on lab for practising **Vitest**, **Playwright** and **MSW** in a Vue 3 app wired the
way a production app is: layers by responsibility, a service layer, a Pinia store, a small
design system and Storybook. What you learn here is meant to hold up in real code, not only in
a tutorial — which is why the conventions below are strict and the tooling enforces them.

Stack: Vue 3.5, Vue Router 5, Pinia 4, PrimeVue 5, Vite 8, TypeScript 6, Vitest 4,
Storybook 10, Playwright 1.63, MSW 2, Axios, Less.

## Setup

Requires Node `^22.18.0 || >=24.12.0` and pnpm.

```sh
pnpm install
pnpm exec playwright install   # used by the Vitest storybook project and by E2E
cp .env.example .env.local     # then paste your PrimeVue license token
```

PrimeVue 5 checks a license token at startup. Without one it logs
`[PrimeUI] license is not configured` on every mount **and injects a fixed red banner into the
running app**. A free community token is issued per developer at
[primevue.org](https://primevue.org); `.env.local` is git-ignored, so each developer supplies
their own. The token is read once in `src/plugins/primevue.ts` and reused by the app, the tests
and Storybook.

## Commands

```sh
pnpm dev              # Vite on :5173 (the MSW worker starts with it)
pnpm build            # type-check + build
pnpm type-check       # vue-tsc --build
pnpm lint             # oxlint --fix, then eslint --fix — this is also the formatter
pnpm storybook        # Storybook on :6006
pnpm test:unit        # both Vitest projects
pnpm test:e2e         # Playwright (starts its own server)
```

## Project structure

Files are grouped by **responsibility**. There is no layer hierarchy and no "imports only go
down" rule.

```
src/
  main.ts                    # boot: starts MSW in dev, then mounts the app
  App.vue
  assets/styles/             # variables.less, utilities.less, main.less
  components/                # cross-feature reusables, one folder per component
    BaseButton/              #   BaseButton.vue + .spec.ts + .stories.ts
    BaseCard/ BaseProgressBar/ BaseSelect/ BaseTag/
  features/
    lab/components/          # LabShell, LabStatusSelect
  layouts/
    DefaultLayout.vue
    components/AppSidebar.vue
  pages/                     # route components; the folder mirrors the URL
    home/HomeIndex.vue
    catalog/CatalogIndex.vue
    labs/mountProps/         #   LabPractice.vue and LabCases.vue
  plugins/
    http/                    # the Axios instance every service uses
    primevue.ts              # options shared by app, tests and Storybook
  router/routes/             # Home.ts, Catalog.ts, Labs.ts
  services/
    lab/                     # LabService.ts + enums/{index,maps,options}.ts + interfaces/
  shared/
    helpers/ interfaces/ variables/ testing/
  store/pinia/modules/       # labProgress.ts
  mocks/                     # MSW handlers, browser worker and Vitest server
e2e/                         # Playwright specs
```

`@` is aliased to `src/` in both `vite.config.ts` and `tsconfig.app.json` — keep the two in
sync. Every local import carries its extension (`.ts`, `.vue`).

## Unit tests

`vitest.config.ts` declares **two projects**, and `pnpm test:unit` runs both:

| Project     | Environment       | What it picks up                                |
| ----------- | ----------------- | ----------------------------------------------- |
| `unit`      | jsdom             | `src/**/*.spec.ts`, co-located with the code    |
| `storybook` | headless Chromium | every `*.stories.ts` under `src/`               |

The `unit` project loads `src/mocks/vitest.setup.ts`, which starts MSW with
`onUnhandledRequest: "error"` — a request without a handler fails the test instead of timing
out later.

The `storybook` project runs through `@vitest/browser-playwright`, so it needs the Playwright
browsers installed. To isolate when they are not available:

```sh
pnpm test:unit --project=unit
pnpm test:unit --project=storybook
pnpm test:unit src/components/BaseSelect/BaseSelect.spec.ts
pnpm test:unit -t "emite update"
```

### How to write a spec

- Co-locate the spec next to the file, suffix `.spec.ts`. Never mirrored folders, never
  `.test.ts`.
- One mount factory at the top of the file; each test overrides only what it needs.
- Always `mount`, never `shallowMount`. PrimeVue always in `global.plugins`; a **real** Pinia
  whenever a store is involved.
- Select by BEM class, the same one used in `<style lang="less" scoped>`.
- A single `describe`, `it` descriptions stating observable behaviour, Arrange/Act/Assert.
- Mock I/O only. A global missing from jsdom goes through `vi.stubGlobal` — see
  `src/shared/testing/matchMediaStub.ts`.

`src/components/BaseSelect/BaseSelect.spec.ts` is the most complete template: global stub,
teleported overlay, `attachTo` and `enableAutoUnmount`.

## Storybook

Stories live in `src/**/*.stories.ts`, next to the component, in CSF3 with
`tags: ["autodocs"]` and `argTypes` documenting every prop. Writing a story is writing a smoke
test — the Vitest addon runs all of them in a real Chromium.

```sh
pnpm storybook
pnpm build-storybook
```

## E2E

Playwright starts its own server: `pnpm dev` (`:5173`) locally, `pnpm preview` (`:4173`) on CI
— which is why CI needs `pnpm build` first. Chromium and Firefox are enabled; headless only on
CI. Elements are marked with the standard `data-testid`.

```sh
pnpm test:e2e
pnpm test:e2e --project=chromium
pnpm test:e2e e2e/labNavigation.spec.ts --debug
```

## MSW

There is no backend in this project: MSW answers the whole API.

- `src/mocks/handlers.ts` — shared handlers, using the API envelope (`data`/`meta`).
- `src/mocks/browser.ts` — the browser worker, started by `src/main.ts` in development.
- `src/mocks/server.ts` + `vitest.setup.ts` — `setupServer` for the `unit` project.

`src/services/lab/LabService.spec.ts` shows the full cycle: default response, query-string
filter, 404 and a one-off override with `server.use()`.

`pnpm-workspace.yaml` sets `allowBuilds.msw: false`, so the MSW postinstall does not run. After
bumping the package, regenerate the worker by hand:

```sh
pnpm dlx msw init public
```

## Styles

- `<style lang="less" scoped>` with **BEM** class names and design tokens (`var(--p-*)`).
- Spacing, flexbox, supporting typography and the reused shapes (`surface-card`,
  `surface-subtle`, `rounded-*`) come from `src/assets/styles/utilities.less`. Reach for a
  utility first; the scoped block is for what is specific to that one component.
- The app follows the system's `prefers-color-scheme`. Use semantic tokens only
  (`--p-content-background`, `--p-text-color`, `--p-text-muted-color`, …). Never
  `--p-surface-N` or `--p-primary-N`: those scales swap palettes, not light for dark, and turn
  unreadable in the dark theme. For a tint of the primary colour, derive it with `color-mix`.

## Lint and formatting

There is no Prettier. `pnpm lint` runs oxlint and then ESLint, both with `--fix`, and ESLint is
also the formatter — through `@stylistic`: 4 spaces, double quotes, no semicolons, kebab-case
in templates and one attribute per line. Prettier was removed precisely because it collapsed
those attributes onto a single line.

New correctness rules go in `.oxlintrc.json`; ESLint imports them via
`pluginOxlint.buildFromOxlintConfigFile` so nothing is reported twice.

## Adding a lab

1. Add an entry to `src/shared/variables/LabsVariables.ts`.
2. Declare both routes in `src/router/routes/Labs.ts` (`labs.<camelCase>.practice` and
   `.cases`).
3. Create `src/pages/labs/<camelCase>/` with `LabPractice.vue` and `LabCases.vue`.
4. Write the `.spec.ts` beside them, using `pages/labs/mountProps/` as the template.

The catalog card and the sidebar entry appear on their own.
`src/router/routes/Labs.spec.ts` fails if the registry and the routes drift apart.

## Pinned versions

Three packages sit below `latest` because the newer version conflicts with the rest of the
tree. Revisit when the block is lifted:

| Package | Pinned at | Reason |
| --- | --- | --- |
| `vitest` (+ `@vitest/browser-playwright`, `@vitest/coverage-v8`) | 4.1.11 | `@storybook/addon-vitest` accepts `vitest ^3 \|\| ^4` and `@vitest/browser-playwright ^4`. Moving to 5 breaks the Vitest `storybook` project. |
| `typescript` | 6.0.3 | `typescript-eslint` (via `@vue/eslint-config-typescript`) declares `typescript >=4.8.4 <6.1.0`. TS 7 breaks that peer. |
| `jsdom` (+ `@types/jsdom` 28) | 29.1.1 | jsdom 30 requires Node `^22.22.2 \|\| ^24.15.0 \|\| >=26`, above the floor declared in `engines`. |

## Before committing

```sh
pnpm lint && pnpm type-check && pnpm test:unit --run && pnpm test:e2e
```

In that order — `lint` rewrites files.

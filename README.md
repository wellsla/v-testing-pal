# v-testing-pal

Vue 3 + Vite + TypeScript playground wired with a full testing stack: Vitest (jsdom), Storybook 10 with story-as-test in a real browser, Playwright for E2E, and MSW for network mocking.

Stack: Vue 3.5, Vue Router 5, Pinia 4, Vite 8, TypeScript 6, Storybook 10, Vitest 4, Playwright 1.61.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

Requires Node `^22.18.0 || >=24.12.0` and pnpm.

```sh
pnpm install
npx playwright install   # required by both the Storybook test project and E2E
cp .env.example .env.local   # then paste your PrimeVue license token
```

PrimeVue 5 verifies a license token at startup. Without one it logs
`[PrimeUI] license is not configured` on every mount **and injects a fixed red
"Invalid PrimeUI License" banner into the running app**. A free community token is issued
per developer at [primevue.org](https://primevue.org); `.env.local` is git-ignored, so each
developer supplies their own. The token is read once in `src/app/providers/primevue.ts` and
reused by the app, the tests and Storybook.

### Compile and Hot-Reload for Development

```sh
pnpm dev
```

### Type-Check, Compile and Minify for Production

```sh
pnpm build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

`vitest.config.ts` declares **two projects**, and `pnpm test:unit` runs both:

| Project     | Environment       | What it picks up                                         |
| ----------- | ----------------- | -------------------------------------------------------- |
| _(default)_ | jsdom             | `*.spec.ts` co-located across `src/` (`e2e/**` excluded) |
| `storybook` | headless Chromium | every `*.stories.ts` under `src/`                        |

The `storybook` project runs through `@vitest/browser-playwright`, so Playwright browsers must be installed or it will fail.

```sh
# Runs both projects
pnpm test:unit

# Only the Storybook project
pnpm test:unit --project=storybook

# A specific file, or a specific test by name
pnpm test:unit src/shared/ui/custom-button/CustomButton.spec.ts
pnpm test:unit -t "mounts renders"
```

### Develop Components with [Storybook](https://storybook.js.org/)

Stories live in `src/**/*.stories.@(js|jsx|mjs|ts|tsx)` and docs in `src/**/*.mdx`. Addons enabled: docs, a11y, Vitest, Chromatic.

```sh
pnpm storybook          # dev server on :6006
pnpm build-storybook    # static build
```

Every story doubles as a smoke test through the Vitest addon — see the table above.

### Run End-to-End Tests with [Playwright](https://playwright.dev)

Playwright starts its own server: `pnpm dev` (`:5173`) locally, `pnpm preview` (`:4173`) on CI. Runs on Chromium and Firefox; headless only on CI.

```sh
# When testing on CI, must build the project first
pnpm build

# Runs the end-to-end tests
pnpm test:e2e
# Runs the tests only on Chromium
pnpm test:e2e --project=chromium
# Runs the tests of a specific file
pnpm test:e2e e2e/vue.spec.ts
# Runs the tests in debug mode
pnpm test:e2e --debug
```

### API Mocking with [MSW](https://mswjs.io/)

MSW is installed and the browser worker is generated at `public/mockServiceWorker.js`, but **no handlers are wired up yet** — pick where they belong (browser worker for dev/Storybook, `setupServer` for Vitest, or both) before writing them.

`pnpm-workspace.yaml` sets `allowBuilds.msw: false`, so the MSW postinstall does not run. After bumping the package, regenerate the worker manually:

```sh
pnpm dlx msw init public
```

### Lint and Format

`pnpm lint` runs oxlint then ESLint, **both with `--fix`**, so it rewrites files. ESLint imports the oxlint rules from `.oxlintrc.json` to avoid duplicate reports — add new correctness rules there.

```sh
pnpm lint      # oxlint --fix, then eslint --fix
pnpm format    # prettier --write, src/ only
```

Prettier: no semicolons, single quotes, 100 columns.

### Before Committing

```sh
pnpm lint && pnpm type-check && pnpm test:unit --run && pnpm test:e2e
```

In that order — `lint` modifies files.

## Project Structure

The codebase follows [Feature-Sliced Design](https://feature-sliced.design/).

```
src/
  main.ts              # Vite entrypoint; delegates to app/providers
  app/                 # composition: router, providers, styles, shell
    router/            #   routes derived from the lab registry
    providers/         #   installs Pinia and PrimeVue
    styles/            #   Tailwind entrypoint
    tests/             #   mountWithApp and jsdom shims
    App.vue            #   sidebar + <RouterView>
  pages/               # one slice per screen
    home/              #   study progress panel
    catalog/           #   lab cards, grouped by topic
    labs/<slug>/       #   PracticePage and CasesPage for each lab
  widgets/             # composed UI blocks
    app-sidebar/       #   side navigation
    lab-shell/         #   chrome around every lab screen
  features/            # user actions
    set-lab-status/    #   change a lab's study status
  entities/            # domain
    lab/               #   types, registry (single source), grouping
    lab-progress/      #   Pinia store + persistence
  shared/              # generic, domain-free
    ui/                #   PrimeVue wrappers + barrel
e2e/                   # Playwright specs
```

`@` is aliased to `src/` in both `vite.config.ts` and `tsconfig.app.json` — keep the two in sync.

**Imports only go down:** `app → pages → widgets → features → entities → shared`. A layer never
imports from a layer above it, nor from a sibling slice in the same layer. The one exception:
`.spec.ts` files may import `@/app/tests/mountWithApp`, the shared mount helper.

Specs sit next to what they test (`CustomButton.vue` beside `CustomButton.spec.ts`). Global test
helpers live in `src/app/tests/`.

### Adding a lab

1. Add an entry to `src/entities/lab/model/labs.registry.ts`.
2. Create `src/pages/labs/<slug>/ui/` with `PracticePage.vue` and `CasesPage.vue`.
3. Write the `.spec.ts` beside them, using `pages/labs/mount-props/` as the template.

The route, the catalog card and the sidebar entry all appear on their own —
`src/app/router/routes.spec.ts` fails if you forget either side.

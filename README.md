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
```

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

| Project     | Environment              | What it picks up                          |
| ----------- | ------------------------ | ----------------------------------------- |
| _(default)_ | jsdom                    | `src/**/__tests__/*` (`e2e/**` excluded)   |
| `storybook` | headless Chromium        | every `*.stories.ts` under `src/`          |

The `storybook` project runs through `@vitest/browser-playwright`, so Playwright browsers must be installed or it will fail.

```sh
# Runs both projects
pnpm test:unit

# Only the Storybook project
pnpm test:unit --project=storybook

# A specific file, or a specific test by name
pnpm test:unit src/__tests__/App.spec.ts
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
pnpm lint && pnpm type-check && pnpm test:unit
```

In that order — `lint` modifies files.

## Project Structure

```
src/
  App.vue            # still the create-vue placeholder
  main.ts            # app bootstrap: Pinia + Router
  router/index.ts    # routes: [] — nothing registered yet
  stores/            # Pinia stores
  stories/           # Storybook sample components (Button, Header, Page)
  __tests__/         # Vitest specs (jsdom)
e2e/                 # Playwright specs
.storybook/          # Storybook config
```

`@` is aliased to `src/` in both `vite.config.ts` and `tsconfig.app.json` — keep the two in sync.

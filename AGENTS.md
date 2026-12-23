# AGENTS.md

This file provides guidance to AI coding agents when working with code in this repository.

`@atlasconsulting/nuxt-bedita` is a Nuxt module that integrates the [BEdita API](https://github.com/bedita/bedita) through `@atlasconsulting/bedita-sdk`. User documentation is in `docs/content/`.

## Commands

```bash
npm install
npm run dev:prepare      # stub build + generated types; run after install, before lint/type check/tests
npm run dev              # playground app (copy playground/.env.sample to playground/.env)
npm run lint             # lint:fix to autofix
npm run test:types       # vue-tsc on the module and on the playground
npm run test             # all tests

npx vitest run test/module-config.test.ts    # single file
npx vitest run -t "merges module options"    # single test by name
```

CI (`.github/workflows/javascript.yml`) runs `dev:prepare`, `lint`, `test:types` and `test` on Node 22, 24 and 26.

Do not run the `release*` / `pre-release*` scripts to check a build: they push to git and publish to npm. Use `npm run prepack`. Releases are made by the `release` workflow, from `release:*` labels on merged PRs or a manual run.

`docs/` is a separate Nuxt 3 / Docus project with its own dependencies and lockfile. It is not an npm workspace; run its commands from `docs/`. It deploys on every push to `main`.

## Architecture

### Build time and runtime

`src/module.ts` runs at build time. It maps the `bedita` options to runtime config and registers handlers, middleware and imports explicitly. Code in `src/runtime/` ships to the consumer app and reads only runtime config, never the module options.

- `runtimeConfig.bedita` is private: API URL and key, `projects`, session, proxy rules, reCAPTCHA secret.
- `runtimeConfig.public.bedita.auth` and `runtimeConfig.public.recaptcha` reach the browser. Never put secrets there.
- Existing runtime config wins over module options (`defu`), and `NUXT_*` variables override values at runtime.

Adding things under `src/runtime/`:

- **Option**: update the types in `src/runtime/types.ts`, then `defaults` and the runtime config mapping in `src/module.ts`, then `docs/content/1.getting-started/2.configuration.md`.
- **Server handler**: add it to `endpointsEnabled` in `src/module.ts`. The HTTP method comes from the filename suffix (`login.post`).
- **Server util**: add it to `addServerImports` to auto-import it in consumer apps. Only `runtime/composables` and `runtime/utils` are scanned automatically.
- **Public type**: add it to the export list in the `addTypeTemplate` call.

Runtime code imports Nuxt APIs from `#imports` and h3 functions from `h3`, and uses relative paths for module files.

Code bundled into the Nuxt app (`middleware`, `composables`, `states`, `utils`, `sdk.ts`) must not import `@atlasconsulting/bedita-sdk` or `axios` as values, not even through other files. They are CommonJS and break the Vue SSR bundle. Type-only imports are fine, and so is `@atlasconsulting/bedita-sdk/dist/api-helpers.js`, which has no imports. `test/app-bundle.test.ts` enforces this.

Consumer apps reach the SDK through two package subpaths: `/sdk` (`src/runtime/sdk.ts`, safe everywhere) and `/sdk/server` (`src/runtime/server/sdk.ts`, the whole SDK). `src/server-sdk-guard.ts` is a Vite plugin that stops the build if the Vue app imports the second. The package root exposes types only, because Nuxt forbids importing a module entry point at runtime. The playground maps the subpaths to the sources with aliases.

### Request flow

The browser never calls BEdita directly. Composables call `/api/bedita/*` on the Nuxt server, and handlers create a client per request with `beditaApiClient(event)`. That function:

1. opens the h3 session, a sealed cookie configured by `getSessionConfig`;
2. resolves the project configuration: `projects[session._project]` over the base `bedita` config. `POST /api/bedita/_project` sets the active project;
3. passes the SDK a `SessionStorageAdapter`, so API tokens and the `user` entry live in the session cookie. Keys are namespaced: code that reads the session without the SDK must use `sessionStorageKey` from `src/runtime/server/utils/session-storage.ts`;
4. adds the SDK interceptors for `removeLinksMember`, `flattenResources` and `replaceTranslations` (the latter uses the `lang` query parameter).

Handlers that call BEdita wrap their body in `try/catch` and return `handleBeditaApiError(event, error)`, which forwards the API status and payload.

### API proxy

The `/api/bedita/**` handlers forward any request not matched by a specific route. For example, `GET /api/bedita/auth/user` has no dedicated handler and goes through the proxy. `src/runtime/server/utils/api-proxy.ts` is the security boundary: it normalizes the path, rejects encoded slashes, and only then checks it against `proxyEndpoints`. Keep checking and forwarding the same normalized path. The default rule allows only `GET`, excluding `users` and `profiles`.

### Authentication state

User data lives in two places that must stay in sync: the `user` entry in the session (server) and `useUserState()` (client). Both are written through `filterUserDataToStore`, which keeps a minimal set of fields plus `auth.sessionUserProps`, because the session must fit in a cookie.

- `beditaAuth` middleware (global by default, prepended to the app's middleware) fills the user state from the session during SSR, then applies `publicRoutes`, `required` and the path-prefix `rolesGuard`.
- `beditaRolesGuard` middleware is opt-in per page and reads the roles from `definePageMeta({ beditaRolesGuard: { roles: [...] } })`.

### reCAPTCHA

An action is protected on both sides with the same `RecaptchaActions` constant: `executeRecaptcha` in the composable and `recaptchaVerifyToken` in the handler. When reCAPTCHA is disabled, verification returns `true`.

## Tests

`module-config.test.ts` and `basic.test.ts` load the module from `src/module` through the app in `test/fixtures/basic`: the first checks the resolved runtime config with `loadNuxt`, the second builds and serves the app with `@nuxt/test-utils/e2e`. The other tests import runtime files directly, so `#imports` must be mocked with `vi.mock` when the code under test uses it (see `api-proxy.test.ts`).

## Conventions

- Semicolons and `1tbs` braces are enforced by ESLint. The active config is `eslint.config.mjs`; `.eslintrc` is legacy.
- Commits follow Conventional Commits (`feat:`, `fix:`, `docs:`, `deps:`). `changelogen` generates `CHANGELOG.md` from them, so do not edit it by hand.

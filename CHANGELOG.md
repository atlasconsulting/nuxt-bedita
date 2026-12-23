# Changelog


## v1.3.0

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v1.2.2...v1.3.0)

### 🚀 Enhancements

- Improve export of `@atlasconsulting/bedita-sdk` stuff from module ([#67](https://github.com/atlasconsulting/nuxt-bedita/pull/67))

### 🩹 Fixes

- **module:** Add getProjectConfig to server imports ([f26750f](https://github.com/atlasconsulting/nuxt-bedita/commit/f26750f))

### 📖 Documentation

- Update README and AGENTS ([f1a0a4b](https://github.com/atlasconsulting/nuxt-bedita/commit/f1a0a4b))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](https://github.com/batopa))

## v1.2.2

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v1.2.1...v1.2.2)

### 🩹 Fixes

- **proxy:** Stop forwarding client Content-Length ([#66](https://github.com/atlasconsulting/nuxt-bedita/pull/66))

### ❤️ Contributors

- Xho ([@xho](https://github.com/xho))

## v1.2.1

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v1.2.0...v1.2.1)

### 🩹 Fixes

- **auth:** Read session user without the SDK in the auth middleware ([#65](https://github.com/atlasconsulting/nuxt-bedita/pull/65))

### ❤️ Contributors

- Xho ([@xho](https://github.com/xho))

## v1.2.0

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v1.1.1...v1.2.0)

### 🚀 Enhancements

- Add maxAge and cookie sameSite configuration ([#63](https://github.com/atlasconsulting/nuxt-bedita/pull/63))

### 📖 Documentation

- Documentation for session configuration ([f27cbfd](https://github.com/atlasconsulting/nuxt-bedita/commit/f27cbfd))

### ✅ Tests

- Introducing basic tests for module configuration ([#64](https://github.com/atlasconsulting/nuxt-bedita/pull/64))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](https://github.com/batopa))

## v1.1.1

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v1.1.0...v1.1.1)

### 🩹 Fixes

- Make path of api proxy safe ([#61](https://github.com/atlasconsulting/nuxt-bedita/pull/61))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](https://github.com/batopa))

## v1.1.0

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v1.0.0...v1.1.0)

### 🚀 Enhancements

- Add FetchAuthUserOptions type ([#60](https://github.com/atlasconsulting/nuxt-bedita/pull/60))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](https://github.com/batopa))

## v1.0.0

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v1.0.0-alpha.4...v1.0.0)

### 🚀 Enhancements

- Update bedita-sdk and deps ([#51](https://github.com/atlasconsulting/nuxt-bedita/pull/51))
- Add `flattenResources` configuration ([#56](https://github.com/atlasconsulting/nuxt-bedita/pull/56))
- Add `fetchUserData` to `useBeditaAuth` composable ([#58](https://github.com/atlasconsulting/nuxt-bedita/pull/58))

### 📖 Documentation

- Add documentation of `flattenResources` ([#57](https://github.com/atlasconsulting/nuxt-bedita/pull/57))
- Add fetchUserData documentation ([#59](https://github.com/atlasconsulting/nuxt-bedita/pull/59))
- Fix title code style ([d9b91ed](https://github.com/atlasconsulting/nuxt-bedita/commit/d9b91ed))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](https://github.com/batopa))

## v1.0.0-alpha.4

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v1.0.0-alpha.3...v1.0.0-alpha.4)

### 🩹 Fixes

- Ensure that auth middleware is prepended to app middlewares ([3cee107](https://github.com/atlasconsulting/nuxt-bedita/commit/3cee107))

### 📦 Build

- **deps:** Bump actions/upload-pages-artifact in the gh-actions group ([#50](https://github.com/atlasconsulting/nuxt-bedita/pull/50))
- **deps:** Bump the gh-actions group across 1 directory with 2 updates ([#53](https://github.com/atlasconsulting/nuxt-bedita/pull/53))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](https://github.com/batopa))

## v1.0.0-alpha.3

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v1.0.0-alpha.2...v1.0.0-alpha.3)

### 🩹 Fixes

- Set accept header in api proxy ([#49](https://github.com/atlasconsulting/nuxt-bedita/pull/49))

### 📦 Build

- **deps:** Bump actions/deploy-pages in the gh-actions group ([#48](https://github.com/atlasconsulting/nuxt-bedita/pull/48))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](https://github.com/batopa))

## v1.0.0-alpha.2

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v1.0.0-alpha.1...v1.0.0-alpha.2)

### 🤖 CI

- Fix npm publish ([50533f6](https://github.com/atlasconsulting/nuxt-bedita/commit/50533f6))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](https://github.com/batopa))

## v1.0.0-alpha.1

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v1.0.0-alpha.0...v1.0.0-alpha.1)

### 🩹 Fixes

- Add 'Accept' header to proxy request options ([#47](https://github.com/atlasconsulting/nuxt-bedita/pull/47))

### 📦 Build

- **deps:** Bump actions/checkout from 4 to 5 in the gh-actions group ([#41](https://github.com/atlasconsulting/nuxt-bedita/pull/41))
- **deps:** Bump actions/upload-pages-artifact in the gh-actions group ([#42](https://github.com/atlasconsulting/nuxt-bedita/pull/42))
- **deps:** Bump actions/setup-node from 4 to 5 in the gh-actions group ([#43](https://github.com/atlasconsulting/nuxt-bedita/pull/43))
- **deps:** Bump actions/setup-node from 5 to 6 in the gh-actions group ([#44](https://github.com/atlasconsulting/nuxt-bedita/pull/44))
- **deps:** Bump actions/checkout from 5 to 6 in the gh-actions group ([#45](https://github.com/atlasconsulting/nuxt-bedita/pull/45))

### 🤖 CI

- Update release workflow for support oidc ([acd457e](https://github.com/atlasconsulting/nuxt-bedita/commit/acd457e))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](https://github.com/batopa))
- Stefano Rosanelli <stefano.rosanelli@gmail.com>

## v1.0.0-alpha.0

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v0.6.3...v1.0.0-alpha.0)

### 🚀 Enhancements

- Support nuxt4 ([#40](https://github.com/atlasconsulting/nuxt-bedita/pull/40))

### 🩹 Fixes

- Better check on endpoints enabled info logged ([dca7a01](https://github.com/atlasconsulting/nuxt-bedita/commit/dca7a01))

### 📖 Documentation

- Add info about Nuxt 4 ([3490a00](https://github.com/atlasconsulting/nuxt-bedita/commit/3490a00))

### 📦 Build

- Update package.json for  compatibility with @nuxt/module-builder ([03d0833](https://github.com/atlasconsulting/nuxt-bedita/commit/03d0833))

### 🤖 CI

- Handle pre-release ([#39](https://github.com/atlasconsulting/nuxt-bedita/pull/39))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](https://github.com/batopa))

## v0.6.3

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v0.6.2...v0.6.3)

### 🩹 Fixes

- Update bedita sdk to avoid errors removing links ([7f988f3](https://github.com/atlasconsulting/nuxt-bedita/commit/7f988f3))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](http://github.com/batopa))

## v0.6.2

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v0.6.1...v0.6.2)

### 🩹 Fixes

- **deps:** Use bedita-sdk 3.2.2 ([b7570da](https://github.com/atlasconsulting/nuxt-bedita/commit/b7570da))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](http://github.com/batopa))

## v0.6.1

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v0.6.0...v0.6.1)

### 🚀 Enhancements

- Option to remove links from BEdita API response ([#38](https://github.com/atlasconsulting/nuxt-bedita/pull/38))

### 📖 Documentation

- Documentation for removeLinksMember ([4052c3d](https://github.com/atlasconsulting/nuxt-bedita/commit/4052c3d))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](http://github.com/batopa))

## v0.6.0

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v0.5.0...v0.6.0)

### 🚀 Enhancements

- ⚠️  Allow to configure proxy endpoints with regexp ([#37](https://github.com/atlasconsulting/nuxt-bedita/pull/37))

### 🤖 CI

- Update dependabot config ([#36](https://github.com/atlasconsulting/nuxt-bedita/pull/36))

#### ⚠️ Breaking Changes

- ⚠️  Allow to configure proxy endpoints with regexp ([#37](https://github.com/atlasconsulting/nuxt-bedita/pull/37))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](http://github.com/batopa))
- Dante Di Domenico ([@didoda](http://github.com/didoda))

## v0.5.0

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v0.4.2...v0.5.0)

### 💅 Refactors

- Pass event to useRuntimeConfig() in server side ([#35](https://github.com/atlasconsulting/nuxt-bedita/pull/35))

### 🏡 Chore

- Fix lint ([bac6b01](https://github.com/atlasconsulting/nuxt-bedita/commit/bac6b01))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](http://github.com/batopa))

## v0.4.2

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v0.4.1...v0.4.2)

### 🚀 Enhancements

- Support multi project switching client between them ([#34](https://github.com/atlasconsulting/nuxt-bedita/pull/34))

### 📖 Documentation

- Documentation about switching API projects ([1c196f6](https://github.com/atlasconsulting/nuxt-bedita/commit/1c196f6))

### 🏀 Examples

- **playground:** Add example of switching projects ([517d7e8](https://github.com/atlasconsulting/nuxt-bedita/commit/517d7e8))
- **chore:** Coding style in playground ([702ba5e](https://github.com/atlasconsulting/nuxt-bedita/commit/702ba5e))

### 🤖 CI

- Testwith  node 20 and 22 ([b6927c8](https://github.com/atlasconsulting/nuxt-bedita/commit/b6927c8))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](http://github.com/batopa))

## v0.4.1

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v0.4.0...v0.4.1)

### 🩹 Fixes

- Add missing import for `createError` ([#33](https://github.com/atlasconsulting/nuxt-bedita/pull/33))

### ❤️ Contributors

- Stefano Rosanelli <stefano.rosanelli@gmail.com>

## v0.4.0

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v0.3.8...v0.4.0)

### 🩹 Fixes

- Handle body in proxy upload ([21df7c1](https://github.com/atlasconsulting/nuxt-bedita/commit/21df7c1))
- Wrong import type ([3a3cbb6](https://github.com/atlasconsulting/nuxt-bedita/commit/3a3cbb6))

### 📖 Documentation

- **playground:** Add example of upload ([859acc1](https://github.com/atlasconsulting/nuxt-bedita/commit/859acc1))

### 🏡 Chore

- **playground:** Fix configuration ([2b602ed](https://github.com/atlasconsulting/nuxt-bedita/commit/2b602ed))

### 🎨 Styles

- Eslint fix ([b56e99b](https://github.com/atlasconsulting/nuxt-bedita/commit/b56e99b))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](http://github.com/batopa))

## v0.3.8

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v0.3.7...v0.3.8)

### 🩹 Fixes

- Import useRuntimeConfig ([e9a766f](https://github.com/atlasconsulting/nuxt-bedita/commit/e9a766f))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](http://github.com/batopa))

## v0.3.7

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v0.3.6...v0.3.7)

### 🚀 Enhancements

- Ability to customize user properties saved in session ([116331d](https://github.com/atlasconsulting/nuxt-bedita/commit/116331d))

### 📖 Documentation

- **README:** Add replaceTranslations to conf example ([a244a67](https://github.com/atlasconsulting/nuxt-bedita/commit/a244a67))
- **playground:** Print all user properties saved in session ([10a3936](https://github.com/atlasconsulting/nuxt-bedita/commit/10a3936))
- Document sessionUserProps key ([0fdd843](https://github.com/atlasconsulting/nuxt-bedita/commit/0fdd843))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](http://github.com/batopa))

## v0.3.6

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v0.3.5...v0.3.6)

### 🚀 Enhancements

- Add replace translations conf ([#32](https://github.com/atlasconsulting/nuxt-bedita/pull/32))

### 📖 Documentation

- Add beditaRolesGuard middleware ([bbe52a0](https://github.com/atlasconsulting/nuxt-bedita/commit/bbe52a0))
- Logo component ([0ac1ebf](https://github.com/atlasconsulting/nuxt-bedita/commit/0ac1ebf))
- Improve list of features ([9caf9f5](https://github.com/atlasconsulting/nuxt-bedita/commit/9caf9f5))
- Change title ([9906e23](https://github.com/atlasconsulting/nuxt-bedita/commit/9906e23))
- Fix image src ([1dc4403](https://github.com/atlasconsulting/nuxt-bedita/commit/1dc4403))
- Update configuration page with replaceTranslations option ([6bccb1b](https://github.com/atlasconsulting/nuxt-bedita/commit/6bccb1b))

### 🏡 Chore

- Fix tabs spaces ([1319903](https://github.com/atlasconsulting/nuxt-bedita/commit/1319903))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](http://github.com/batopa))

## v0.3.5

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v0.3.4...v0.3.5)

### 🚀 Enhancements

- Introduce roles guard middleware ([#31](https://github.com/atlasconsulting/nuxt-bedita/pull/31))

### 📖 Documentation

- Add POST, PATCH, DELETE api proxy routes ([994d388](https://github.com/atlasconsulting/nuxt-bedita/commit/994d388))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](http://github.com/batopa))

## v0.3.4

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v0.3.3...v0.3.4)

### 🚀 Enhancements

- Enable API proxy for POST, PATCH and DELETE methods ([#30](https://github.com/atlasconsulting/nuxt-bedita/pull/30))

### 📖 Documentation

- Add section about "redirect" query string ([21fd6f3](https://github.com/atlasconsulting/nuxt-bedita/commit/21fd6f3))

### 🏀 Examples

- **playground:** Protect profile page to test redirect query string ([1d5d63b](https://github.com/atlasconsulting/nuxt-bedita/commit/1d5d63b))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](http://github.com/batopa))

## v0.3.3

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v0.3.2...v0.3.3)

### 🚀 Enhancements

- Add dependabot.yml ([#28](https://github.com/atlasconsulting/nuxt-bedita/pull/28))
- Add "redirect" query string on sign-in redirect ([#29](https://github.com/atlasconsulting/nuxt-bedita/pull/29))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](http://github.com/batopa))
- Dante Di Domenico ([@didoda](http://github.com/didoda))

## v0.3.2

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v0.3.1...v0.3.2)

### 🚀 Enhancements

- Introduce routes guard ([#27](https://github.com/atlasconsulting/nuxt-bedita/pull/27))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](http://github.com/batopa))

## v0.3.1

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v0.3.0...v0.3.1)

### 🩹 Fixes

- Auto import SSR utility functions ([#26](https://github.com/atlasconsulting/nuxt-bedita/pull/26))

### 📖 Documentation

- Link documentation in readme ([4b84500](https://github.com/atlasconsulting/nuxt-bedita/commit/4b84500))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](http://github.com/batopa))

## v0.3.0

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v0.2.4...v0.3.0)

### 💅 Refactors

- ⚠️  Rename useRecaptcha composable ([#25](https://github.com/atlasconsulting/nuxt-bedita/pull/25))

### 🤖 CI

- Add workflow dispatch for manual releases ([9fb5f1f](https://github.com/atlasconsulting/nuxt-bedita/commit/9fb5f1f))

#### ⚠️ Breaking Changes

- ⚠️  Rename useRecaptcha composable ([#25](https://github.com/atlasconsulting/nuxt-bedita/pull/25))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](http://github.com/batopa))
- Batopa ([@batopa](http://github.com/batopa))

## v0.2.4

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v0.2.3...v0.2.4)

### 🩹 Fixes

- Missing useFtech import ([#22](https://github.com/atlasconsulting/nuxt-bedita/pull/22))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](http://github.com/batopa))

## v0.2.3

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v0.2.2...v0.2.3)

### 🚀 Enhancements

- Add patch user profile ([#19](https://github.com/atlasconsulting/nuxt-bedita/pull/19))

### 🩹 Fixes

- Improve typing ([#21](https://github.com/atlasconsulting/nuxt-bedita/pull/21))

### 📖 Documentation

- Introduce documentation ([#18](https://github.com/atlasconsulting/nuxt-bedita/pull/18))
- Fix baseURL ([5870382](https://github.com/atlasconsulting/nuxt-bedita/commit/5870382))
- Add update user documentation ([#20](https://github.com/atlasconsulting/nuxt-bedita/pull/20))

### 🏡 Chore

- Remove ' ([25002fc](https://github.com/atlasconsulting/nuxt-bedita/commit/25002fc))
- Remove unused parameter ([910ace2](https://github.com/atlasconsulting/nuxt-bedita/commit/910ace2))

### 🏀 Examples

- **playground:** Add user profile ([f283177](https://github.com/atlasconsulting/nuxt-bedita/commit/f283177))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](http://github.com/batopa))
- Batopa ([@batopa](http://github.com/batopa))

## v0.2.2

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v0.2.1...v0.2.2)

### 🏡 Chore

- Move log recaptcha ([#16](https://github.com/atlasconsulting/nuxt-bedita/pull/16))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](http://github.com/batopa))

## v0.2.1

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v0.2.0...v0.2.1)

### 🩹 Fixes

- Add filterUserDataToStore to server imports ([#15](https://github.com/atlasconsulting/nuxt-bedita/pull/15))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](http://github.com/batopa))

## v0.2.0

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v0.1.3...v0.2.0)

### 💅 Refactors

- ⚠️  Move beditaClient to beditaApiClient ([#14](https://github.com/atlasconsulting/nuxt-bedita/pull/14))

#### ⚠️ Breaking Changes

- ⚠️  Move beditaClient to beditaApiClient ([#14](https://github.com/atlasconsulting/nuxt-bedita/pull/14))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](http://github.com/batopa))

## v0.1.3

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v0.1.2...v0.1.3)

### 🚀 Enhancements

- Allow to enable/disable auth and signup endpoints ([#11](https://github.com/atlasconsulting/nuxt-bedita/pull/11))
- Add BEdita API proxy for GET requests ([#12](https://github.com/atlasconsulting/nuxt-bedita/pull/12))

### 🏡 Chore

- **release:** V0.1.2 ([ed6899a](https://github.com/atlasconsulting/nuxt-bedita/commit/ed6899a))

### 🤖 CI

- Fix release script to avoid info about previous release ([bdadd34](https://github.com/atlasconsulting/nuxt-bedita/commit/bdadd34))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](http://github.com/batopa))
- Batopa ([@batopa](http://github.com/batopa))

## v0.1.2

[compare changes](https://github.com/atlasconsulting/nuxt-bedita/compare/v0.1.1...v0.1.2)

### 🚀 Enhancements

- Add reset, change password endopints and optout endpoint ([#9](https://github.com/atlasconsulting/nuxt-bedita/pull/9))

### 🏡 Chore

- **release:** V0.1.1 ([f696428](https://github.com/atlasconsulting/nuxt-bedita/commit/f696428))
- Update changelog ([a222f73](https://github.com/atlasconsulting/nuxt-bedita/commit/a222f73))

### 🤖 CI

- Fix git log deep history ([#10](https://github.com/atlasconsulting/nuxt-bedita/pull/10))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](http://github.com/batopa))
- Batopa ([@batopa](http://github.com/batopa))

## v0.1.1


### 🚀 Enhancements

- Customize recaptcha options ([#8](https://github.com/atlasconsulting/nuxt-bedita/pull/8))
- Add server option in signupActivation() ([f99a2ed](https://github.com/atlasconsulting/nuxt-bedita/commit/f99a2ed))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](http://github.com/batopa))

## v0.1.0


### 🚀 Enhancements

- Add signup and signup activation endpoints and related composable ([#7](https://github.com/atlasconsulting/nuxt-bedita/pull/7))
- Add type template to having access to types in nuxt app ([5f3ec63](https://github.com/atlasconsulting/nuxt-bedita/commit/5f3ec63))
- Allow to disable recaptcha ([#6](https://github.com/atlasconsulting/nuxt-bedita/pull/6))

### 🩹 Fixes

- **build:** Transpile tslib ([1455168](https://github.com/atlasconsulting/nuxt-bedita/commit/1455168))

### 💅 Refactors

- ⚠️  Replace vue-recaptcha-v3 ([#5](https://github.com/atlasconsulting/nuxt-bedita/pull/5))
- Remove enum and use "as const" ([d3b8758](https://github.com/atlasconsulting/nuxt-bedita/commit/d3b8758))
- By default verifyRecaptcha throws error ([5a07361](https://github.com/atlasconsulting/nuxt-bedita/commit/5a07361))

### 🏡 Chore

- Add console log using useRecaptcha composable when recaptcha is disabled ([e594ce7](https://github.com/atlasconsulting/nuxt-bedita/commit/e594ce7))

#### ⚠️ Breaking Changes

- ⚠️  Replace vue-recaptcha-v3 ([#5](https://github.com/atlasconsulting/nuxt-bedita/pull/5))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](http://github.com/batopa))

## v0.0.2


### 🤖 CI

- **release:** Handle package registry and commit bot ([#4](https://github.com/atlasconsulting/nuxt-bedita/pull/4))

### ❤️ Contributors

- Alberto Pagliarini ([@batopa](http://github.com/batopa))

## v0.0.1


### 🚀 Enhancements

- First commit 🎉️ (2d30f27)

### ❤️ Contributors

- Batopa ([@batopa](http://github.com/batopa))


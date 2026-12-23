import { fileURLToPath } from 'node:url';

export default defineNuxtConfig({
  modules: ['../src/module'],

  devtools: { enabled: true },

  runtimeConfig: {
    public: {
      projects: ['project_1', 'project_2'], // in .env you should configure NUXT_BEDITA_PROJECTS with these keys
    },
  },

  // The playground loads the module from sources: map the package subpaths to them
  alias: {
    '@atlasconsulting/nuxt-bedita/sdk/server': fileURLToPath(new URL('../src/runtime/server/sdk', import.meta.url)),
    '@atlasconsulting/nuxt-bedita/sdk': fileURLToPath(new URL('../src/runtime/sdk', import.meta.url)),
  },
  compatibilityDate: 'latest',

  bedita: {
    apiBaseUrl: '',
    apiKey: '',
    projects: {},
    auth: {
      unauthenticatedRedirect: '/login',
      rolesGuard: {
        '/profile': ['*'],
      },
      sessionUserProps: ['created', 'description'],
    },
    recaptcha: {
      enabled: true,
      siteKey: '',
      secretKey: '',
      hideBadge: false,
      useRecaptchaNet: true,
    },
    session: {
      name: '',
      secret: '',
    },
    proxyEndpoints: [
      {
        regExp: '^/(?!users|profiles).*$',
        methods: ['GET'],
      },
      {
        path: '/documents',
        methods: ['*'],
      },
      {
        path: '/files/upload',
        methods: ['POST'],
      },
    ],
    removeLinksMember: true,
  },
});

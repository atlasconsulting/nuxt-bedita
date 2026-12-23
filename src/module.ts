import {
  defineNuxtModule,
  addServerHandler,
  addImportsDir,
  createResolver,
  addServerImports,
  addRouteMiddleware,
  logger,
  addTypeTemplate,
  addImports,
  addVitePlugin,
} from '@nuxt/kit';
import type { NitroEventHandler } from 'nitropack';
import { defu } from 'defu';
import type { BeditaModuleOptions, EndpointConf } from './runtime/types';
import { serverSdkGuard } from './server-sdk-guard';

export default defineNuxtModule<BeditaModuleOptions>({
  meta: {
    name: '@atlasconsulting/nuxt-bedita',
    configKey: 'bedita',
    compatibility: {
      nuxt: '^4.0.0',
    },
  },

  // Default configuration options of the Nuxt module
  defaults: {
    apiBaseUrl: '',
    apiKey: '',
    auth: {
      global: true,
      required: false,
      publicRoutes: [],
      unauthenticatedRedirect: '/sign-in',
      rolesGuard: {},
      sessionUserProps: [],
    },
    flattenResources: false,
    recaptcha: {
      enabled: false,
      hideBadge: false,
      useRecaptchaNet: false,
    },
    removeLinksMember: false,
    replaceTranslations: false,
    resetPasswordPath: '/reset-password',
    session: {
      name: 'bedita',
      secret: '',
      maxAge: undefined,
      cookie: {
        sameSite: 'lax',
      },
    },
  },

  setup(options, nuxt) {
    logger.start('Setting up nuxt-bedita...');

    options.auth.publicRoutes?.push(options.auth.unauthenticatedRedirect as string);

    const runtimeConfig = nuxt.options.runtimeConfig;
    runtimeConfig.bedita = defu(runtimeConfig.bedita || {}, {
      apiBaseUrl: options.apiBaseUrl,
      apiKey: options.apiKey,
      projects: options?.projects || null,
      proxyEndpoints: options.proxyEndpoints || [{ regExp: '^/(?!users|profiles).*$', methods: ['GET'] }],
      flattenResources: options.flattenResources,
      recaptchaSecretKey: options.recaptcha.secretKey,
      removeLinksMember: options.removeLinksMember,
      replaceTranslations: options.replaceTranslations,
      resetPasswordPath: options.resetPasswordPath,
      session: options.session,
    });

    runtimeConfig.public = defu(runtimeConfig.public || {}, {
      bedita: {
        auth: {
          unauthenticatedRedirect: options.auth.unauthenticatedRedirect,
          required: options.auth.required,
          publicRoutes: options.auth.publicRoutes,
          rolesGuard: options.auth.rolesGuard,
          sessionUserProps: options.auth.sessionUserProps,
        },
      },
      recaptcha: {
        enabled: options.recaptcha.enabled,
        siteKey: options.recaptcha.siteKey,
        hideBadge: options.recaptcha.hideBadge,
        useRecaptchaNet: options.recaptcha.useRecaptchaNet,
      },
    });

    logger.info(`Recaptcha ${options.recaptcha.enabled ? 'enabled' : 'disabled'}`);

    const resolver = createResolver(import.meta.url);

    // Transpile runtime
    nuxt.options.build.transpile.push(
      resolver.resolve('./runtime'),
      resolver.resolve('../node_modules/tslib'), // transpile tslib used by @atlasconsulting/bedita-sdk
    );

    addVitePlugin(serverSdkGuard(resolver.resolve('./runtime/server/sdk')), { prepend: true });

    // default endpoints
    const endpoints: EndpointConf[] = options?.endpoints || ['auth', 'signup'];

    /*
     ****************
     * Server utils *
     ****************
     */
    // addServerImportsDir(resolver.resolve('./runtime/server/utils'));
    addServerImports([
      {
        from: resolver.resolve('./runtime/server/utils/bedita-api-client'),
        name: 'beditaApiClient',
      },
      {
        from: resolver.resolve('./runtime/server/utils/bedita-api-client'),
        name: 'handleBeditaApiError',
      },
      {
        from: resolver.resolve('./runtime/server/utils/bedita-api-client'),
        name: 'getProjectConfig',
      },
      {
        from: resolver.resolve('./runtime/server/utils/recaptcha'),
        name: 'recaptchaVerifyToken',
      },
      {
        from: resolver.resolve('./runtime/server/utils/session'),
        name: 'getSessionConfig',
      },
      {
        from: resolver.resolve('./runtime/utils/user-data-store'),
        name: 'filterUserDataToStore',
      },
    ]);

    /*
     **************
     * Server API *
     **************
     */
    const endpointsEnabled: NitroEventHandler[] = [];
    // auth endpoints
    if (endpoints.includes('auth')) {
      endpointsEnabled.push(
        {
          route: '/api/bedita/auth',
          handler: resolver.resolve('./runtime/server/api/bedita/auth/login.post'),
        },
        {
          route: '/api/bedita/auth/user',
          handler: resolver.resolve('./runtime/server/api/bedita/auth/user.patch'),
        },
        {
          route: '/api/bedita/auth/logout',
          handler: resolver.resolve('./runtime/server/api/bedita/auth/logout'),
        },
        {
          route: '/api/bedita/auth/reset',
          handler: resolver.resolve('./runtime/server/api/bedita/auth/reset.post'),
        },
        {
          route: '/api/bedita/auth/change',
          handler: resolver.resolve('./runtime/server/api/bedita/auth/change.patch'),
        },
        {
          route: '/api/bedita/auth/optout',
          handler: resolver.resolve('./runtime/server/api/bedita/auth/optout.post'),
        },
      );
    }

    // signup endpoints
    if (endpoints.includes('signup')) {
      endpointsEnabled.push(
        {
          route: '/api/bedita/signup',
          handler: resolver.resolve('./runtime/server/api/bedita/signup/signup.post'),
        },
        {
          route: '/api/bedita/signup/activation',
          handler: resolver.resolve('./runtime/server/api/bedita/signup/activation.post'),
        },
      );
    }

    // BEdita API proxy
    endpointsEnabled.push(
      {
        route: '/api/bedita/**',
        handler: resolver.resolve('./runtime/server/api/bedita/api-proxy.get'),
      },
      {
        route: '/api/bedita/**',
        handler: resolver.resolve('./runtime/server/api/bedita/api-proxy.post'),
      },
      {
        route: '/api/bedita/**',
        handler: resolver.resolve('./runtime/server/api/bedita/api-proxy.patch'),
      },
      {
        route: '/api/bedita/**',
        handler: resolver.resolve('./runtime/server/api/bedita/api-proxy.delete'),
      },
    );

    // Special API endpoint to setup project name.
    // Useful working with multiple API projects (`bedita.projects` option).
    endpointsEnabled.push({
      route: '/api/bedita/_project',
      handler: resolver.resolve('./runtime/server/api/bedita/_project.post'),
    });

    endpointsEnabled.forEach((endpoint) => {
      addServerHandler(endpoint);
      const methodMatch = endpoint.handler.match(/\.(get|post|patch|delete)/);
      const method = methodMatch && methodMatch?.[1] ? `${methodMatch[1].toUpperCase()} ` : '';
      logger.info(`API endpoint ${method}${endpoint.route} added.`);
    });

    /*
     ***************
     * Middlewares *
     ***************
     */
    addRouteMiddleware({
      name: 'beditaAuth',
      path: resolver.resolve('./runtime/middleware/auth'),
      global: options.auth.global,
    }, { prepend: true });
    addRouteMiddleware({
      name: 'beditaRolesGuard',
      path: resolver.resolve('./runtime/middleware/roles-guard'),
      global: false,
    });

    /*
     ********************************
     * Composables and SSR utils    *
     ********************************
     */
    addImportsDir(resolver.resolve('./runtime/utils'));
    addImportsDir(resolver.resolve('./runtime/composables'));
    // imports to use for example in route middlewares (server side)
    addImports([
      {
        from: resolver.resolve('./runtime/server/utils/session'),
        name: 'getSessionConfig',
      },
      // At the moment using beditaApiClient with Nuxt >= 4.7
      // in SSR context (vue server-side rendering), for example in route middlewares, will throw
      // "ReferenceError: require is not defined in ES module scope"
      // In a next major version it could be removed from addImports
      {
        from: resolver.resolve('./runtime/server/utils/bedita-api-client'),
        name: 'beditaApiClient',
      },
    ]);

    // warning about using beditaApiClient in SSR context with Nuxt >= 4.7
    logger.warn('Avoid using beditaApiClient in SSR context with Nuxt >= 4.7. It may throw "ReferenceError: require is not defined in ES module scope".');

    /*
     *****************
     * Type template *
     *****************
     */
    addTypeTemplate({
      filename: 'types/nuxt-bedita.d.ts',
      getContents: () => [
        `declare module '@atlasconsulting/nuxt-bedita' {`,
        // TypeScript skips absolute paths inside `declare module` unless `import()` loads them
        `  import('${resolver.resolve('./runtime/types')}')`,
        `  import('${resolver.resolve('./runtime/sdk')}')`,
        `  export type { BeditaModuleOptions, UserAuth, UserDataStore, ApiResponseBodyResource, ApiResponseBodyList, SignupBeditaBody, FetchAuthUserOptions } from '${resolver.resolve('./runtime/types')}'`,
        `  export type * from '${resolver.resolve('./runtime/sdk')}'`,
        `  export {}`,
        `}`,
      ].join('\n'),
    }, { shared: true, nuxt: true, nitro: true });

    logger.success('nuxt-bedita ready');
  },
});

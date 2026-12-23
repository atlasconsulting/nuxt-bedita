const SERVER_SDK = '@atlasconsulting/nuxt-bedita/sdk/server';

/**
 * Vite plugin that stops the app build when the server SDK entry is imported in the Vue app.
 * `serverSdkPath` is the entry file without extension: aliases can replace the package path before the plugin runs.
 */
export const serverSdkGuard = (serverSdkPath: string) => ({
  name: 'nuxt-bedita:server-sdk-guard',
  enforce: 'pre' as const,
  resolveId(id: string, importer?: string) {
    if (id !== SERVER_SDK && id.replace(/\.(?:ts|js)$/, '') !== serverSdkPath) {
      return;
    }

    throw new Error(
      `[nuxt-bedita] "${SERVER_SDK}" can be used only in server code${importer ? `, but it is imported by "${importer}"` : ''}. `
      + 'Use "@atlasconsulting/nuxt-bedita/sdk" or `import type` instead.',
    );
  },
});

import type { UploadResourceType as SdkUploadResourceType } from '@atlasconsulting/bedita-sdk';

/**
 * SDK parts safe in the Vue app, on the server and in shared code: every type and the helpers that do not need axios.
 * The full SDK is in `./server/sdk`.
 */
export type * from '@atlasconsulting/bedita-sdk';

// Deep import: the SDK index also loads axios, which breaks the Vue SSR bundle
export { isJsonApiResourceObject, flattenJsonApiResource, expandJsonApiResource } from '@atlasconsulting/bedita-sdk/dist/api-helpers.js';

// Copied because the SDK module that defines it imports axios; test/sdk.test.ts checks that they match
export const UploadResourceType = {
  streams: 'streams',
  images: 'images',
  audio: 'audio',
  video: 'videos',
  files: 'files',
} as const satisfies Record<string, SdkUploadResourceType>;

export type UploadResourceType = SdkUploadResourceType;

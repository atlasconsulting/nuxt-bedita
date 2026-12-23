import { describe, it, expect } from 'vitest';
import * as sdk from '@atlasconsulting/bedita-sdk';
import * as commonEntry from '../src/runtime/sdk';
import * as serverEntry from '../src/runtime/server/sdk';
import { serverSdkGuard } from '../src/server-sdk-guard';

describe('sdk entries', () => {
  it('server entry exposes the whole SDK', () => {
    expect({ ...serverEntry }).toEqual({ ...sdk });
  });

  it('common entry matches the SDK', () => {
    expect(Object.keys(commonEntry).sort()).toEqual([
      'UploadResourceType',
      'expandJsonApiResource',
      'flattenJsonApiResource',
      'isJsonApiResourceObject',
    ]);
    expect(sdk).toMatchObject({ ...commonEntry });
  });
});

describe('server sdk guard', () => {
  const guard = serverSdkGuard('/module/runtime/server/sdk');

  it.each([
    '@atlasconsulting/nuxt-bedita/sdk/server',
    '/module/runtime/server/sdk',
    '/module/runtime/server/sdk.js',
  ])('blocks %s', (id) => {
    expect(() => guard.resolveId(id, '/app/pages/index.vue')).toThrow('/app/pages/index.vue');
  });

  it.each([
    '@atlasconsulting/nuxt-bedita/sdk',
    '/module/runtime/sdk',
    '/module/runtime/server/utils/session',
  ])('allows %s', (id) => {
    expect(guard.resolveId(id, '/app/pages/index.vue')).toBeUndefined();
  });
});

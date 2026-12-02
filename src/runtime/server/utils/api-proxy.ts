import { type H3Event, readBody, readRawBody, getQuery, getRequestURL, getHeader, setResponseStatus, createError, assertMethod, type HTTPMethod } from 'h3';
import type { BEditaClientRequestConfig } from '@atlasconsulting/bedita-sdk';
import type { ProxyEndpointConf } from '../../types';
import { beditaApiClient } from './bedita-api-client';
import { useRuntimeConfig } from '#imports';

const isEndpointAllowed = (event: H3Event, path: string, method: HTTPMethod) => {
  const config = useRuntimeConfig(event);
  const allowedEndpoints: ProxyEndpointConf[] = (config.bedita.proxyEndpoints as ProxyEndpointConf[])
    .filter((e: ProxyEndpointConf) => e.methods.includes('*') || e.methods.includes(method as 'GET' | 'POST' | 'PATCH' | 'DELETE'));

  return allowedEndpoints.length && allowedEndpoints.filter((endpoint) => {
    if (endpoint?.path) {
      return endpoint.path === '*' || path === endpoint.path || path.startsWith(`${endpoint.path}/`);
    }

    if (endpoint?.regExp) {
      return new RegExp(endpoint.regExp).test(path);
    }

    return false;
  }).length > 0;
};

/**
 * Get the normalized API path from the request.
 * `getRequestURL` returns a parsed URL, so `.`, `..` (also if percent-encoded) and backslashes are already resolved;
 * repeated slashes are collapsed and the proxy prefix removed.
 * The query string is not part of the path: it is forwarded using `getQuery`.
 */
const normalizePath = (event: H3Event): string => {
  const { pathname } = getRequestURL(event);
  if (/%(?:2f|5c)/i.test(pathname)) { // reject percent-encoded slashes and backslashes
    throw createError({ statusCode: 400, statusMessage: 'Bad Request', message: 'Invalid API path' });
  }

  return pathname.replace(/\/{2,}/g, '/').replace(/^\/api\/bedita(?=\/|$)/, '') || '/';
};

/**
 * Check if the requested API endpoint is allowed to be proxied and return the API path.
 * If the endpoint is not allowed, an error is thrown.
 */
export const getBeditaApiPath = (event: H3Event): string => {
  const apiMethods: Partial<HTTPMethod>[] = ['GET', 'POST', 'PATCH', 'DELETE'];
  assertMethod(event, apiMethods);

  const path = normalizePath(event);
  if (isEndpointAllowed(event, path, event.method)) {
    return path;
  }

  const otherMethods = apiMethods.filter(method => method !== event.method);
  for (const method of otherMethods) {
    if (isEndpointAllowed(event, path, method)) {
      throw createError({
        statusCode: 405,
        statusMessage: 'Method Not Allowed',
        message: `Method ${event.method} not allowed for the requested API endpoint.`,
      });
    }
  }

  throw createError({
    statusCode: 404,
    statusMessage: 'Not Found',
    message: 'API endpoint not found',
  });
};

/**
 * Execute a proxy request to BEdita API.
 */
export const apiProxyRequest = async (event: H3Event) => {
  const options: BEditaClientRequestConfig = {
    url: getBeditaApiPath(event),
    method: event.method.toLowerCase(),
    params: getQuery(event),
  };

  if (event.method !== 'GET') {
    const body = event.method === 'POST' && event.path.includes('/upload/') ? await readRawBody(event, false) : await readBody(event);
    options.data = body;
    // no Content-Length: a parsed JSON body is serialized again and its length can change
    options.headers = {
      'Content-Type': getHeader(event, 'Content-Type'),
    };
  }

  // add Accept header only if specified by client
  const accept = getHeader(event, 'Accept');
  if (accept && accept.search(/\*\/\*/) === -1) {
    options.headers = {
      ...(options.headers || {}),
      Accept: accept,
    };
  }

  const client = await beditaApiClient(event);
  const response = await client.request(options);
  setResponseStatus(event, response.status);

  return response;
};

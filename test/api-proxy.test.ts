import { createServer, request, type IncomingHttpHeaders, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { createApp, eventHandler, toNodeListener } from 'h3';
import { BEditaApiClient } from '@atlasconsulting/bedita-sdk';
import { apiProxyRequest } from '../src/runtime/server/utils/api-proxy';
import SessionStorageAdapter, { type SessionManager } from '../src/runtime/server/services/adapters/session-storage-adapter';

vi.mock('#imports', () => ({
  useRuntimeConfig: () => ({ bedita: { proxyEndpoints: [{ path: '/news', methods: ['PATCH'] }, { path: '/streams', methods: ['POST'] }] } }),
}));

let apiBaseUrl = '';
vi.mock('../src/runtime/server/utils/bedita-api-client', () => ({
  beditaApiClient: async () => {
    const session = { id: 'test', data: {}, update: async () => session, clear: async () => session } as SessionManager;

    return new BEditaApiClient({ baseUrl: apiBaseUrl, storageAdapter: new SessionStorageAdapter(session) });
  },
}));

interface Received {
  headers: IncomingHttpHeaders;
  body: Buffer;
}

const listen = async (server: Server): Promise<string> => {
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve));

  return `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
};

describe('api proxy', () => {
  let received: Received;
  let api: Server;
  let proxy: Server;
  let proxyUrl: string;

  beforeAll(async () => {
    // Fake BEdita API: answers on request end, or after a short wait when the declared length never arrives
    api = createServer((req, res) => {
      const chunks: Buffer[] = [];
      const reply = () => {
        if (res.headersSent) {
          return;
        }
        received = { headers: req.headers, body: Buffer.concat(chunks) };
        res.writeHead(200, { 'Content-Type': 'application/json' }).end('{}');
      };
      req.on('data', (chunk: Buffer) => chunks.push(chunk));
      req.on('end', reply);
      setTimeout(reply, 500);
    });
    apiBaseUrl = await listen(api);

    const app = createApp();
    app.use('/api/bedita', eventHandler(async event => (await apiProxyRequest(event)).data));
    proxy = createServer(toNodeListener(app));
    proxyUrl = await listen(proxy);
  });

  afterAll(() => {
    api.closeAllConnections();
    api.close();
    proxy.close();
  });

  const send = (method: string, path: string, contentType: string, body: Buffer) => new Promise<number>((resolve, reject) => {
    const req = request(`${proxyUrl}${path}`, {
      method,
      headers: { 'Content-Type': contentType, 'Content-Length': body.length },
    }, (res) => {
      res.resume();
      res.on('end', () => resolve(res.statusCode || 0));
    });
    req.on('error', reject);
    req.end(body);
  });

  it.each([
    ['formatted', JSON.stringify({ data: { id: '1', type: 'news', attributes: { title: 'Caffè' } } }, null, 2)],
    ['escaped unicode', '{"data":{"id":"1","type":"news","attributes":{"title":"Caff\\u00e8"}}}'],
  ])('forwards a %s JSON body with its real length', async (_, json) => {
    const status = await send('PATCH', '/api/bedita/news/1', 'application/json', Buffer.from(json));

    expect(status).toBe(200);
    expect(Number(received.headers['content-length'])).toBe(received.body.length);
    expect(JSON.parse(received.body.toString())).toEqual(JSON.parse(json));
  });

  it('forwards an upload body unchanged', async () => {
    const file = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x00, 0xFF, 0x10, 0x0A]);
    const status = await send('POST', '/api/bedita/streams/upload/image.png', 'image/png', file);

    expect(status).toBe(200);
    expect(received.headers['content-type']).toBe('image/png');
    expect(Number(received.headers['content-length'])).toBe(file.length);
    expect(received.body.equals(file)).toBe(true);
  });
});

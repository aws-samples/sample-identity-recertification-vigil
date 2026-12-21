import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

let server;
let EmptyDiscoveryRow;

before(async () => {
  server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
  ({ EmptyDiscoveryRow } = await server.ssrLoadModule('/src/pages/EmptyDiscoveryRow.jsx'));
});

after(async () => {
  await server?.close();
});

const render = (cycle) => renderToStaticMarkup(createElement(EmptyDiscoveryRow, { cycle }));

test('explains a completed discovery with no resources', () => {
  for (const status of ['ACTIVE', 'COMPLETED', 'COMPLETED_WITH_OVERDUE']) {
    const html = render({ status, totalResources: 0 });
    assert.match(html, /No resources with an/);
    assert.match(html, /owner=&lt;email&gt;/);
    assert.match(html, /discovery scope/);
    assert.match(html, /colSpan="11"/);
  }
});

test('does not show the notice while discovery is starting or for unknown results', () => {
  for (const cycle of [
    { status: 'INITIATING', totalResources: 0 },
    { status: 'FAILED', totalResources: 0 },
    { status: 'ACTIVE' },
    { status: 'ACTIVE', totalResources: null },
    { status: 'ACTIVE', totalResources: 1 },
  ]) {
    assert.equal(render(cycle), '');
  }
});

/**
 * Copyright (c) Microsoft Corporation.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { test, expect } from './fixtures';

test('browser_get_inner_html', async ({ client, server }) => {
  server.setContent('/', `
    <!DOCTYPE html>
    <html>
      <body>
        <div id="container">
          <h1>Hello, Playwright!</h1>
          <p>This is a <span>test</span> paragraph.</p>
        </div>
      </body>
    </html>
  `, 'text/html');

  await client.callTool({
    name: 'browser_navigate',
    arguments: { url: server.PREFIX },
  });

  const response = await client.callTool({
    name: 'browser_get_inner_html',
    arguments: { selector: '#container' },
  });

  expect(response).toHaveResponse({
    result: expect.stringContaining('<h1>Hello, Playwright!</h1>\n          <p>This is a <span>test</span> paragraph.</p>'),
  });
  expect(response).toHaveResponse({
    code: `await tab.page.locator('#container').innerHTML();`,
  });
});

test('browser_get_inner_html (non-existent selector)', async ({ client, server }) => {
  server.setContent('/', `
    <!DOCTYPE html>
    <html>
      <body>
        <h1>Hello, Playwright!</h1>
      </body>
    </html>
  `, 'text/html');

  await client.callTool({
    name: 'browser_navigate',
    arguments: { url: server.PREFIX },
  });

  const response = await client.callTool({
    name: 'browser_get_inner_html',
    arguments: { selector: '#non-existent' },
  });

  expect(response).toHaveResponse({
    result: "",
  });
  expect(response).toHaveResponse({
    code: `await tab.page.locator('#non-existent').innerHTML();`,
  });
});

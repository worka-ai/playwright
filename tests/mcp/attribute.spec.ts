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

test('browser_get_attribute', async ({ client, server }) => {
  server.setContent('/', `
    <!DOCTYPE html>
    <html>
      <body>
        <a id="myLink" href="https://example.com">Link</a>
        <img id="myImage" src="image.png" alt="My Image">
      </body>
    </html>
  `, 'text/html');

  await client.callTool({
    name: 'browser_navigate',
    arguments: { url: server.PREFIX },
  });

  // Test for href attribute
  let response = await client.callTool({
    name: 'browser_get_attribute',
    arguments: { selector: '#myLink', name: 'href' },
  });
  expect(response).toHaveResponse({
    result: 'https://example.com',
  });
  expect(response).toHaveResponse({
    code: `await tab.page.locator('#myLink').getAttribute('href');`,
  });

  // Test for src attribute
  response = await client.callTool({
    name: 'browser_get_attribute',
    arguments: { selector: '#myImage', name: 'src' },
  });
  expect(response).toHaveResponse({
    result: 'image.png',
  });
  expect(response).toHaveResponse({
    code: `await tab.page.locator('#myImage').getAttribute('src');`,
  });

  // Test for non-existent attribute
  response = await client.callTool({
    name: 'browser_get_attribute',
    arguments: { selector: '#myLink', name: 'nonexistent' },
  });
  expect(response).toHaveResponse({
    result: "",
  });
  expect(response).toHaveResponse({
    code: `await tab.page.locator('#myLink').getAttribute('nonexistent');`,
  });

  // Test for non-existent selector
  response = await client.callTool({
    name: 'browser_get_attribute',
    arguments: { selector: '#nonexistent', name: 'href' },
  });
  expect(response).toHaveResponse({
    result: "",
  });
  expect(response).toHaveResponse({
    code: `await tab.page.locator('#nonexistent').getAttribute('href');`,
  });
});

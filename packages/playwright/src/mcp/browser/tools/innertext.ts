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

import { z } from '../../sdk/bundle';
import { defineTabTool } from './tool';
import * as javascript from '../codegen';

const getInnerText = defineTabTool({
  capability: 'core',

  schema: {
    name: 'browser_get_inner_text',
    title: 'Get element inner text',
    description: 'Returns the inner text of an element identified by a selector, respecting rendered text.',
    inputSchema: z.object({
      selector: z.string().describe('CSS selector for the element'),
    }),
    type: 'readOnly',
  },

  handle: async (tab, params, response) => {
    const locator = tab.page.locator(params.selector);
    const count = await locator.count();
    if (count === 0) {
      response.addResult(null);
    } else {
      const innerText = await locator.innerText();
      response.addResult(innerText === "" ? null : innerText.replace(/\s+/g, ' ').trim());
    }
    response.addCode(`await tab.page.locator(${javascript.quote(params.selector)}).innerText();`);
  },
});

export default [
  getInnerText,
];

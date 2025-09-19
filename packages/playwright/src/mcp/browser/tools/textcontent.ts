/**
 * Copyright (c) Microsoft Corporation.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-20.0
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

const getTextContent = defineTabTool({
  capability: 'core',

  schema: {
    name: 'browser_get_text_content',
    title: 'Get element text content',
    description: 'Returns the text content of an element identified by a selector.',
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
      const textContent = await locator.textContent();
      response.addResult(textContent === "" ? null : textContent.replace(/\s+/g, ' ').trim());
    }
    response.addCode(`await tab.page.locator(${javascript.quote(params.selector)}).textContent();`);
  },
});

export default [
  getTextContent,
];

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

const getAttribute = defineTabTool({
  capability: 'core',

  schema: {
    name: 'browser_get_attribute',
    title: 'Get element attribute',
    description: 'Returns the value of a specified attribute for an element.',
    inputSchema: z.object({
      selector: z.string().describe('CSS selector for the element'),
      name: z.string().describe('Name of the attribute to retrieve'),
    }),
    type: 'readOnly',
  },

  handle: async (tab, params, response) => {
    try {
      const attributeValue = await tab.page.locator(params.selector).getAttribute(params.name);
      response.addResult(attributeValue === "" ? null : attributeValue);
    } catch (e: any) {
      response.addResult(null);
    }
    response.addCode(`await tab.page.locator(${javascript.quote(params.selector)}).getAttribute(${javascript.quote(params.name)});`);
  },
});

export default [
  getAttribute,
];

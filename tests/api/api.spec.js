import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
import apiData from '../../testdata/apiData.json' with { type: 'json' };

const ajv = new Ajv({ allErrors: true, strict: false });
const apiBaseUrl = process.env.API_BASE_URL || apiData.baseUrl;

async function executeRequest(request, data) {
  const options = data.payload ? { data: data.payload } : undefined;
  const startedAt = performance.now();
  const response = await request[data.method.toLowerCase()](`${apiBaseUrl}${data.path}`, options);
  return { response, responseTimeMs: performance.now() - startedAt };
}

test.describe('JSON-driven API automation', () => {
  for (const data of apiData.cases) {
    test(data.name, async ({ request }, testInfo) => {
      const { response, responseTimeMs } = await executeRequest(request, data);
      const body = await response.json();

      await testInfo.attach('API response metadata', {
        body: Buffer.from(JSON.stringify({
          method: data.method,
          path: data.path,
          status: response.status(),
          responseTimeMs
        }, null, 2)),
        contentType: 'application/json'
      });

      expect(response.status()).toBe(data.expectedStatus);
      expect(response.headers()['content-type']).toContain(apiData.contentType);
      expect(responseTimeMs).toBeLessThan(apiData.maxResponseTimeMs);
      expect(body).toEqual(expect.objectContaining(data.expectedBody));

      const validate = ajv.compile(data.schema);
      expect(validate(body), JSON.stringify(validate.errors)).toBeTruthy();
    });
  }
});

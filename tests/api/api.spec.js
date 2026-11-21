import { test, expect } from '@playwright/test';

const apiBaseUrl = process.env.API_BASE_URL || 'https://jsonplaceholder.typicode.com';

test.describe('API automation', () => {
  test('GET retrieves a resource and validates its body', async ({ request }) => {
    const response = await request.get(`${apiBaseUrl}/posts/1`);
    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();
    expect(response.headers()['content-type']).toContain('application/json');
    expect(await response.json()).toEqual(expect.objectContaining({ id: 1, userId: 1 }));
  });

  test('POST creates a resource', async ({ request }) => {
    const payload = { title: 'Playwright API test', body: 'Created by the test suite', userId: 1 };
    const response = await request.post(`${apiBaseUrl}/posts`, { data: payload });
    expect(response.status()).toBe(201);
    expect(await response.json()).toEqual(expect.objectContaining(payload));
  });

  test('PUT updates a resource', async ({ request }) => {
    const payload = { id: 1, title: 'Updated by Playwright', body: 'Updated body', userId: 1 };
    const response = await request.put(`${apiBaseUrl}/posts/1`, { data: payload });
    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual(payload);
  });

  test('DELETE removes a resource', async ({ request }) => {
    const response = await request.delete(`${apiBaseUrl}/posts/1`);
    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual({});
  });
});

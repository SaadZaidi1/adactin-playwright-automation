export async function waitForVisible(locator, options = {}) {
  const { timeout = 10_000 } = options;
  await locator.waitFor({ state: 'visible', timeout });
  return locator;
}

export async function waitForHidden(locator, options = {}) {
  const { timeout = 10_000 } = options;
  await locator.waitFor({ state: 'hidden', timeout });
}

export async function waitForUrl(page, url, options = {}) {
  const { timeout = 30_000, waitUntil = 'domcontentloaded' } = options;
  await page.waitForURL(url, { timeout, waitUntil });
}

export async function waitForInputValue(page, selector, options = {}) {
  const { timeout = 10_000 } = options;
  await page.waitForFunction(
    (target) => Boolean(document.querySelector(target)?.value?.trim()),
    selector,
    { timeout }
  );
}

export async function waitForSuccessfulResponse(page, urlPattern, action, options = {}) {
  const { timeout = 30_000 } = options;
  const [response] = await Promise.all([
    page.waitForResponse(
      (candidate) => urlPattern.test(candidate.url()) && candidate.ok(),
      { timeout }
    ),
    action()
  ]);
  return response;
}

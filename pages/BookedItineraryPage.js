export default class BookedItineraryPage {
  constructor(page) {
    this.page = page;
    this.orderSearch = page.locator('#order_id_text');
    this.searchButton = page.locator('#search_hotel_id');
    this.cancelSelectedButton = page.locator('input[name="cancelall"]');
    this.searchHotelButton = page.locator('#search_hotel');
  }

  async search(orderNumber) {
    await Promise.all([
      this.page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
      this.page.evaluate((orderId) => {
        const form = document.createElement('form');
        form.method = 'post';
        form.action = '/BookedItinerary.php';

        const order = document.createElement('input');
        order.name = 'order_id_text';
        order.value = orderId;
        form.appendChild(order);

        const submit = document.createElement('input');
        submit.name = 'search_hotel_id';
        submit.value = 'Go';
        form.appendChild(submit);

        document.body.appendChild(form);
        form.submit();
      }, orderNumber)
    ]);
  }

  rowFor(orderNumber) {
    return this.page
      .locator(`input[name^="order_id_"][value="${orderNumber}"]`)
      .locator('xpath=ancestor::tr[1]');
  }

  async bookingIdFor(orderNumber) {
    const response = await this.page.request.post('/BookedItinerary.php', {
      form: { order_id_text: orderNumber, search_hotel_id: 'Go' },
      timeout: 90_000
    });
    if (!response.ok()) {
      throw new Error(`Targeted itinerary lookup failed with HTTP ${response.status()}`);
    }

    const html = await response.text();
    const match = html.match(new RegExp(`id="order_id_(\\d+)"[^>]*value="${orderNumber}"`));
    if (!match) {
      throw new Error(`Could not find booking ${orderNumber} for cleanup`);
    }
    return match[1];
  }

  async cancelByOrderNumber(orderNumber) {
    const bookingId = await this.bookingIdFor(orderNumber);
    const status = await this.page.evaluate(async (id) => {
      const controller = new AbortController();
      const response = await fetch(`/BookedItinerary.php?cancel_order=${encodeURIComponent(id)}`, {
        signal: controller.signal
      });
      const responseStatus = response.status;
      controller.abort();
      return responseStatus;
    }, bookingId);

    if (status !== 200) {
      throw new Error(`Cancellation failed with HTTP ${status}`);
    }
  }

  async cancel(orderNumber) {
    const row = this.rowFor(orderNumber);
    await row.waitFor({ state: 'visible' });
    const bookingId = await row.locator('input[type="checkbox"]').inputValue();
    const response = await this.page.request.get(
      `/BookedItinerary.php?cancel_order=${encodeURIComponent(bookingId)}`,
      { timeout: 90_000 }
    );
    if (!response.ok()) {
      throw new Error(`Cancellation failed with HTTP ${response.status()}`);
    }
  }
}

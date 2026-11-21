export default class BookingConfirmationPage {
  constructor(page) {
    this.page = page;
    this.heading = page.locator('.login_title');
    this.orderNumber = page.locator('#order_no');
    this.hotelName = page.locator('#hotel_name');
    this.location = page.locator('#location');
    this.roomType = page.locator('#room_type');
    this.totalPrice = page.locator('#total_price');
    this.itineraryButton = page.locator('#my_itinerary');
    this.searchHotelButton = page.locator('#search_hotel');
    this.logoutButton = page.locator('#logout');
  }

  async waitForBooking() {
    await this.orderNumber.waitFor({ state: 'visible', timeout: 30_000 });
    await this.page.waitForFunction(() => {
      const value = document.querySelector('#order_no')?.value;
      return Boolean(value && value.trim());
    });
    return this.orderNumber.inputValue();
  }
}

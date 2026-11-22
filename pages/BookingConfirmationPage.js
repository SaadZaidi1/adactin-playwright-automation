import { waitForInputValue, waitForVisible } from '../utilities/waits.js';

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
    await waitForVisible(this.orderNumber, { timeout: 30_000 });
    await waitForInputValue(this.page, '#order_no');
    return this.orderNumber.inputValue();
  }
}

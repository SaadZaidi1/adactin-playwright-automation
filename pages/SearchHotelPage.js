export default class SearchHotelPage {
  constructor(page) {
    this.page = page;
    this.location = page.locator('#location');
    this.hotels = page.locator('#hotels');
    this.roomType = page.locator('#room_type');
    this.roomCount = page.locator('#room_nos');
    this.checkIn = page.locator('#datepick_in');
    this.checkOut = page.locator('#datepick_out');
    this.adultCount = page.locator('#adult_room');
    this.childCount = page.locator('#child_room');
    this.searchButton = page.locator('#Submit');
    this.resetButton = page.locator('#Reset');
    this.locationError = page.locator('#location_span');
    this.checkInError = page.locator('#checkin_span');
    this.checkOutError = page.locator('#checkout_span');
  }

  async search(data) {
    await this.location.selectOption({ label: data.location });
    await this.hotels.selectOption({ label: data.hotel });
    await this.roomType.selectOption({ label: data.roomType });
    await this.roomCount.selectOption(data.roomCount);
    await this.checkIn.fill(data.checkIn);
    await this.checkOut.fill(data.checkOut);
    await this.adultCount.selectOption(data.adults);
    await this.childCount.selectOption(data.children);
    await this.searchButton.click();
  }
}

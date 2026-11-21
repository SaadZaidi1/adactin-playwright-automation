export default class SelectHotelPage {
  constructor(page) {
    this.page = page;
    this.heading = page.locator('.login_title');
    this.firstHotelRadio = page.locator('#radiobutton_0');
    this.hotelName = page.locator('#hotel_name_0');
    this.location = page.locator('#location_0');
    this.roomType = page.locator('#room_type_0');
    this.continueButton = page.locator('#continue');
    this.cancelButton = page.locator('#cancel');
    this.selectionError = page.locator('#radiobutton_span');
  }

  async selectFirstAndContinue() {
    await this.firstHotelRadio.check();
    await this.continueButton.click();
  }
}

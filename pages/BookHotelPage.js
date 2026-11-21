export default class BookHotelPage {
  constructor(page) {
    this.page = page;
    this.firstName = page.locator('#first_name');
    this.lastName = page.locator('#last_name');
    this.address = page.locator('#address');
    this.cardNumber = page.locator('#cc_num');
    this.cardType = page.locator('#cc_type');
    this.expiryMonth = page.locator('#cc_exp_month');
    this.expiryYear = page.locator('#cc_exp_year');
    this.cvv = page.locator('#cc_cvv');
    this.bookNowButton = page.locator('#book_now');
    this.cancelButton = page.locator('#cancel');
    this.firstNameError = page.locator('#first_name_span');
    this.lastNameError = page.locator('#last_name_span');
    this.addressError = page.locator('#address_span');
    this.cardNumberError = page.locator('#cc_num_span');
    this.cardTypeError = page.locator('#cc_type_span');
    this.expiryError = page.locator('#cc_expiry_span');
    this.cvvError = page.locator('#cc_cvv_span');
  }

  async book(data) {
    await this.firstName.fill(data.firstName);
    await this.lastName.fill(data.lastName);
    await this.address.fill(data.address);
    await this.cardNumber.fill(data.cardNumber);
    await this.cardType.selectOption({ label: data.cardType });
    await this.expiryMonth.selectOption(data.expiryMonth);
    await this.expiryYear.selectOption(data.expiryYear);
    await this.cvv.fill(data.cvv);
    await this.bookNowButton.click();
  }
}

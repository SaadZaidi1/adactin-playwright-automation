import { test, expect } from '../../fixtures/testSetup.js';
import SearchHotelPage from '../../pages/SearchHotelPage.js';
import SelectHotelPage from '../../pages/SelectHotelPage.js';
import BookHotelPage from '../../pages/BookHotelPage.js';
import BookingConfirmationPage from '../../pages/BookingConfirmationPage.js';
import BookedItineraryPage from '../../pages/BookedItineraryPage.js';
import { attachStepScreenshot } from '../../utilities/screenshots.js';
import { guestData, hotelSearchData } from '../../utilities/testData.js';

async function reachBookingPage(page) {
  const searchPage = new SearchHotelPage(page);
  const selectPage = new SelectHotelPage(page);
  await searchPage.search(hotelSearchData());
  await selectPage.selectFirstAndContinue();
  await expect(page).toHaveURL(/BookHotel\.php/);
}

test.describe('Booking', () => {
  test('books a hotel, verifies confirmation, and cleans up the reservation', async ({ authenticatedPage: page }) => {
    test.setTimeout(90_000);
    const searchData = hotelSearchData();
    const selectPage = new SelectHotelPage(page);
    const bookPage = new BookHotelPage(page);
    const confirmationPage = new BookingConfirmationPage(page);
    const itineraryPage = new BookedItineraryPage(page);
    let orderNumber;
    let cancelled = false;

    try {
      await test.step('Search for a hotel', async () => {
        await new SearchHotelPage(page).search(searchData);
        await expect(selectPage.hotelName).toHaveValue(searchData.hotel);
        await expect(selectPage.roomType).toHaveValue(searchData.roomType);
      });

      await test.step('Select the first hotel', async () => {
        await selectPage.selectFirstAndContinue();
        await expect(page).toHaveURL(/BookHotel\.php/);
      });

      await test.step('Enter guest and payment details', async () => {
        await bookPage.book(guestData());
      });

      await test.step('Verify booking confirmation and capture order number', async () => {
        orderNumber = await confirmationPage.waitForBooking();
        expect(orderNumber).toMatch(/^[A-Z0-9]+$/);
        await expect(confirmationPage.hotelName).toHaveValue(searchData.hotel);
        await expect(confirmationPage.location).toHaveValue(searchData.location);
        await expect(confirmationPage.roomType).not.toHaveValue('');
        await expect(confirmationPage.totalPrice).not.toHaveValue('');

        const confirmedRoomType = await confirmationPage.roomType.inputValue();
        if (confirmedRoomType !== searchData.roomType) {
          test.info().annotations.push({
            type: 'known-defect',
            description: `Adactin changed room type from ${searchData.roomType} to ${confirmedRoomType} during booking.`
          });
        }
        await attachStepScreenshot(page, 'Booking confirmed');
      });

      await test.step('Cleanup the created booking without loading full itinerary history', async () => {
        await itineraryPage.cancelByOrderNumber(orderNumber);
        cancelled = true;
      });
    } finally {
      if (orderNumber && !cancelled && !page.isClosed()) {
        await test.step('Cleanup: cancel booking after a failed assertion', async () => {
          await itineraryPage.cancelByOrderNumber(orderNumber);
        });
      }
    }
  });

  test('validates all required guest and payment fields', async ({ authenticatedPage: page }) => {
    await reachBookingPage(page);
    const bookPage = new BookHotelPage(page);

    await bookPage.bookNowButton.click();

    await expect(bookPage.firstNameError).toHaveText('Please Enter your First Name');
    await expect(bookPage.lastNameError).toHaveText('Please Enter you Last Name');
    await expect(bookPage.addressError).toHaveText('Please Enter your Address');
    await expect(bookPage.cardNumberError).toHaveText('Please Enter your 16 Digit Credit Card Number');
    await expect(bookPage.cardTypeError).toHaveText('Please Select your Credit Card Type');
    await expect(bookPage.expiryError).toHaveText('Please Select your Credit Card Expiry Month');
    await expect(bookPage.cvvError).toHaveText('Please Enter your Credit Card CVV Number');
  });

  test('cancel returns from booking details to hotel selection', async ({ authenticatedPage: page }) => {
    await reachBookingPage(page);
    const bookPage = new BookHotelPage(page);

    await bookPage.cancelButton.click();

    await expect(page).toHaveURL(/SelectHotel\.php/);
    await expect(new SelectHotelPage(page).firstHotelRadio).toBeVisible();
  });
});

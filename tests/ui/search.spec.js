import { test, expect } from '../../fixtures/testSetup.js';
import SearchHotelPage from '../../pages/SearchHotelPage.js';
import SelectHotelPage from '../../pages/SelectHotelPage.js';
import { hotelSearchData } from '../../utilities/testData.js';

test.describe('Search and select hotel', () => {
  test('searches with JSON-driven criteria and displays a matching hotel', async ({ authenticatedPage: page }) => {
    const searchPage = new SearchHotelPage(page);
    const selectPage = new SelectHotelPage(page);
    const data = hotelSearchData();

    await test.step('Search for an available hotel', async () => {
      await searchPage.search(data);
    });

    await test.step('Verify the matching hotel details', async () => {
      await expect(page).toHaveURL(/SelectHotel\.php/);
      await expect(selectPage.firstHotelRadio).toBeVisible();
      await expect(selectPage.hotelName).toHaveValue(data.hotel);
      await expect(selectPage.location).toHaveValue(data.location);
      await expect(selectPage.roomType).toHaveValue(data.roomType);
    });
  });

  test('requires a hotel selection before continuing', async ({ authenticatedPage: page }) => {
    const searchPage = new SearchHotelPage(page);
    const selectPage = new SelectHotelPage(page);
    await searchPage.search(hotelSearchData());

    await selectPage.continueButton.click();

    await expect(selectPage.selectionError).toHaveText('Please Select a Hotel');
  });

  test('validates that location is required', async ({ authenticatedPage: page }) => {
    const searchPage = new SearchHotelPage(page);

    await searchPage.searchButton.click();

    await expect(searchPage.locationError).toHaveText('Please Select a Location');
  });

  test('reset restores the search form defaults', async ({ authenticatedPage: page }) => {
    const searchPage = new SearchHotelPage(page);
    const data = hotelSearchData();
    await searchPage.location.selectOption({ label: data.location });
    await searchPage.hotels.selectOption({ label: data.hotel });
    await searchPage.roomType.selectOption({ label: data.roomType });
    await searchPage.checkIn.fill(data.checkIn);

    await searchPage.resetButton.click();

    await expect(searchPage.location).toHaveValue('');
    await expect(searchPage.hotels).toHaveValue('');
    await expect(searchPage.roomType).toHaveValue('');
  });
});

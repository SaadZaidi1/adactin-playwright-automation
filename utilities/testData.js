import loginData from '../testdata/loginData.json' with { type: 'json' };
import bookingData from '../testdata/bookingData.json' with { type: 'json' };
import { futureDate } from './dates.js';

export function validUser() {
  const stored = loginData.validUsers[0];
  return {
    ...stored,
    username: process.env.ADACTIN_USERNAME || stored.username,
    password: process.env.ADACTIN_PASSWORD || stored.password
  };
}

export function hotelSearchData() {
  return {
    ...bookingData.search,
    checkIn: futureDate(1),
    checkOut: futureDate(3)
  };
}

export function guestData() {
  return {
    ...bookingData.guest,
    expiryYear: String(new Date().getFullYear() + 3)
  };
}

// IMPORTANT: If running on a device/emulator, change HOST to your machine IP.
// Example: http://192.168.1.50:8080
export const HOST = "http://localhost:8080";

export const API = {
  DESTINATIONS: `${HOST}/swipe/destinations`,
  ITINERARY: `${HOST}/itinerary`,          // GET ?destination=
  BOOKING: `${HOST}/booking`               // POST ?destination=
};

import { API } from "../config";

export type Destination = { id: number; name: string; image?: string };

export async function fetchDestinations(): Promise<Destination[]> {
  const res = await fetch(API.DESTINATIONS);
  if (!res.ok) throw new Error("Failed to load destinations");
  return res.json();
}

export async function fetchItinerary(destination: string) {
  const res = await fetch(`${API.ITINERARY}?destination=${encodeURIComponent(destination)}`);
  if (!res.ok) throw new Error("Failed to generate itinerary");
  return res.json();
}

export async function postBooking(destination: string) {
  const res = await fetch(`${API.BOOKING}?destination=${encodeURIComponent(destination)}`, {
    method: "POST"
  });
  if (!res.ok) throw new Error("Booking failed");
  return res.json();
}

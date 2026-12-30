// Turns a location into a neighbourhood name, and an address into a location.
// Uses OpenStreetMap's free Nominatim service. No key needed, but its rules are
// one request a second at most and no searching while someone is still typing.
const SERVICE = "https://nominatim.openstreetmap.org";

async function ask(path, params) {
  const query = new URLSearchParams({
    format: "jsonv2",
    addressdetails: "1",
    "accept-language": "en",
    ...params,
  });
  const response = await fetch(`${SERVICE}/${path}?${query}`);
  if (!response.ok) throw new Error(`Address lookup failed: ${response.status}`);
  return response.json();
}

export function toPlace(result, { preferStreet = false } = {}) {
  const a = result.address ?? {};
  const city = a.city ?? a.town ?? a.village ?? a.municipality ?? a.county;
  const area =
    a.neighbourhood ?? a.residential ?? a.quarter ?? a.suburb ?? a.city_district ?? city;
  const street = [a.house_number, a.road].filter(Boolean).join(" ");
  const name = area ?? result.name;
  const region = [city, a.state].filter((part) => part && part !== name).join(", ");
  const first = preferStreet && a.house_number ? street : result.name || street;
  const label = [...new Set([first, area, city, a.state].filter(Boolean))].join(", ");
  return { name, region, label, lat: Number(result.lat), lon: Number(result.lon) };
}

export async function findNeighbourhood(lat, lon) {
  // Rounded to about 100 metres: enough for a neighbourhood, not a front door.
  const result = await ask("reverse", {
    lat: lat.toFixed(3),
    lon: lon.toFixed(3),
    zoom: "16",
  });
  if (result.error) throw new Error(result.error);
  return toPlace(result);
}

export async function searchAddress(text) {
  const results = await ask("search", { q: text, limit: "5", countrycodes: "ca" });
  // Someone typing "171 East Liberty Street" wants the address, not its shops.
  const preferStreet = /^\d/.test(text);
  const places = new Map();
  for (const result of results) {
    const place = toPlace(result, { preferStreet });
    if (!places.has(place.label)) places.set(place.label, place);
  }
  return [...places.values()];
}

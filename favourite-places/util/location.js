import Constants from "expo-constants";

const GOOGLE_API_KEY = Constants.expoConfig?.extra?.GOOGLE_API_KEY;
export function getMapReview(lat, lng) {
  const imagePreviewUrl = `https://maps.googleapis.com/maps/api/staticmap?center=${lat},${lng}&zoom=13&size=400x200&maptype=roadmap
&markers=color:blue%7Clabel:S%7C${lat},${lng}&key=${GOOGLE_API_KEY}`;
  return imagePreviewUrl;
}

export async function getAddress(lat, lng) {
  let res = await fetch(
    `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${GOOGLE_API_KEY}`
  );
  if (!res.ok) throw new Error("Failed to fetch address!!");
  let data = await res.json();
  const address = data.results[0].formatted_address;
  return address;
}

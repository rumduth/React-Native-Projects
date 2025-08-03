import * as SQLite from "expo-sqlite";
import { Place } from "../models/place";

const database = SQLite.openDatabaseSync("places.db");

export async function init() {
  try {
    // Then create the table with the correct structure (TEXT id instead of INTEGER)
    await database.runAsync(`
      CREATE TABLE IF NOT EXISTS places (
          id TEXT PRIMARY KEY NOT NULL,
          title TEXT NOT NULL,
          imageUri TEXT NOT NULL,
          address TEXT NOT NULL,
          lat REAL NOT NULL,
          lng REAL NOT NULL
      )
    `);

    return true;
  } catch (error) {
    console.error("Error initializing database:", error);
    return false;
  }
}

export function insertPlace(place) {
  return database.runAsync(
    `INSERT INTO places (id, title, imageUri, address, lat, lng)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [
      place.id,
      place.title,
      place.imageUri,
      place.address,
      place.location.lat,
      place.location.lng,
    ]
  );
}

export async function fetchPlaces() {
  const result = await database.getAllAsync("SELECT * FROM places");
  const places = [];

  for (const dp of result) {
    places.push(
      new Place(
        dp.title,
        dp.imageUri,
        {
          address: dp.address,
          lat: dp.lat,
          lng: dp.lng,
        },
        dp.id
      )
    );
  }

  return places;
}

export async function fetchPlaceDetails(id) {
  const dbPlace = await database.getFirstAsync(
    "SELECT * FROM places WHERE id = ?",
    [id]
  );

  if (!dbPlace) {
    throw new Error(`Place with id ${id} not found`);
  }

  const place = new Place(
    dbPlace.title,
    dbPlace.imageUri,
    {
      lat: dbPlace.lat,
      lng: dbPlace.lng,
      address: dbPlace.address,
    },
    dbPlace.id
  );

  return place;
}

// Mapbox REST helpers (the map itself lives in MapPanel; these are plain fetch calls).
//
// const TOKEN = import.meta.env.VITE_MAPBOX_TOKEN
//
// TODO: export async function geocode(query, near)      // address text -> list of places
//   GET https://api.mapbox.com/search/geocode/v6/forward?q=...&proximity=lng,lat&access_token=...
//
// TODO: export async function getRoute(from, to)         // two [lng, lat] -> route GeoJSON
//   GET https://api.mapbox.com/directions/v5/mapbox/driving/lng,lat;lng,lat?geometries=geojson&access_token=...

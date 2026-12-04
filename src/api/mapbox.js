const TOKEN = import.meta.env.VITE_MAPBOX_TOKEN

export async function geocode(query, near) {
  const url = `https://api.mapbox.com/search/geocode/v6/forward`+`?q=${encodeURIComponent(query)}`+`&proximity=${near[0]},${near[1]}`+`&limit=5&access_token=${TOKEN}`
  const response = await fetch(url)
  const json = await response.json()
  return json.features
}

export async function getRoute(from, to) {
    const url = `https://api.mapbox.com/directions/v5/mapbox/driving/`+`${from[0]},${from[1]};${to[0]},${to[1]}`+`?geometries=geojson&access_token=${TOKEN}`
    const response = await fetch(url)
    const json = await response.json()
    return json.routes[0]
}


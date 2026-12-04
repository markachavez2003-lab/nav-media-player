# Navigation and Media Player

**Live site:** https://nav-media-player.vercel.app/

A web application that replicates a car infotainment system. Users can do two main things: play music based on their searches, and navigate to a destination of their choosing using the search bar in the map section.

## Features

### Map
- Shows the user's current location on an interactive map
- Search for an address or landmark to get nearby recommendations
- Displays the driving route to the selected destination
- Calculates the distance and estimated travel time

### Music Player
- Search for an artist or a specific song
- Songs play automatically after a search
- Controls to skip forward or backward and to play or pause the audio
- Album art and a progress bar for the current track

## Tech Stack
- React
- JavaScript
- HTML
- Tailwind CSS
- Mapbox API (map, geocoding, and directions)
- Deezer API (music search and previews)

## Setup

No setup is needed. Open the link above and start using the application.

## Limitations

- **Song length:** This application uses the Deezer API, which only provides 30-second previews of songs. Playing full-length songs would require a different API, such as Spotify's, which is more complex to implement.
- **Business search:** The map cannot search for individual businesses. Mapbox requires a separate API to locate businesses.

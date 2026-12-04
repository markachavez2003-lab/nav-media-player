// Deezer API helpers. Keep fetch logic out of components so components stay about UI.
//
// Call '/deezer/...' (NOT https://api.deezer.com/...) — vite.config.js proxies it,
// which avoids the browser's CORS block. Example endpoint: /deezer/search?q=daft%20punk
//
// TODO: export async function searchTracks(query) { ... }
export async function getMusic(song) {
    const response = await fetch(`/deezer/search?q=${encodeURIComponent(song)}`)
    const json = await response.json() 
    return json.data.filter((t) => t.preview)
}

export default getMusic
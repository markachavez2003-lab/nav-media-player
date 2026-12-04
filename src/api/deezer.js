export async function getMusic(song) {
    const response = await fetch(`/deezer/search?q=${encodeURIComponent(song)}`)
    const json = await response.json() 
    return json.data.filter((t) => t.preview)
}

export default getMusic
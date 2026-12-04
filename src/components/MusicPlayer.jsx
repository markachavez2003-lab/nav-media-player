// MusicPlayer: the media half of the dashboard.
import { useState, useRef } from "react"
import getMusic from '../api/deezer.js'



const placeholderTrack = {
    title: 'Song 1', artist: {name: 'Some artist'}, album: {cover_medium: 'https://placehold.co/250x250'}
}

function MusicPlayer() {
    const [tracks, setTracks] = useState([])
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isPlaying, setIsPlaying] =useState(false)
    const [progress, setProgress] =useState(0)
    const [query, setQuery] = useState('')
    const audioRef = useRef(null)

    const track = tracks[currentIndex] ?? placeholderTrack
    
    async function searchHandler(e) {
        e.preventDefault()
        const results = await getMusic(query)
        setTracks(results)
        setCurrentIndex(0)
    }

    function togglePlay() {
        if (isPlaying) {
            audioRef.current.pause()
        } else {
            audioRef.current.play()
        }
    }

    function NextTrack() {
        if (tracks.length === 0) return
        setCurrentIndex((i) => (i+1)% tracks.length)
    }

    function prevtrack() {
        if(tracks.length === 0) return
        setCurrentIndex((i) => (i-1 +tracks.length)% tracks.length)
    }


    return (
        <div className="bg-neutral-900 rounded-2xl p-4">
            <audio ref={audioRef}  src={track.preview} autoPlay  onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)} onTimeUpdate={(e) => setProgress(e.target.currentTime / e.target.duration || 0)} onEnded={NextTrack}/>

            <form onSubmit={searchHandler} className="flex gap-2">
                <input className="w-full rounded-lg bg-neutral-800 px-3 py-2" placeholder="Search Songs" value={query} onChange={(e) => setQuery(e.target.value)}/>
                <button>Search</button>
            </form>
            
            <img className="w-full max-w-64 mx-auto rounded-xl my-4" src={track.album.cover_medium} alt={track.title} />
            <p>{track.title}</p>
            <p>{track.artist.name}</p>

            <div className="h-2 bg-neutral-700 rounded-full mt-4">
                <div className="h-full bg-green-500 rounded-full" style={{width: `${progress * 100}%`}}/>
            </div>
            
            <div className="flex justify-center gap-6 text-3xl mt-4">
                
                <button onClick={prevtrack}>⏮</button>
                <button onClick={togglePlay}>{isPlaying ? '⏸' : '▶'}</button>
                <button onClick={NextTrack}>⏭</button>
                    
            </div>
            
        </div>

    )

   
}

export default MusicPlayer
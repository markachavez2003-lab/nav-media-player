// MusicPlayer: the media half of the dashboard.
import { useState, useRef } from "react"
import getMusic from '../api/deezer.js'
import {Play, Pause, SkipBack, SkipForward} from 'lucide-react'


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
        if (tracks.length ===0)return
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
        <div className="bg-neutral-900 rounded-2xl p-4 self-start">
            <audio ref={audioRef}  src={track.preview} autoPlay  onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)} onTimeUpdate={(e) => setProgress(e.target.currentTime / e.target.duration || 0)} onEnded={NextTrack}/>

            <form onSubmit={searchHandler} className="flex gap-2">
                <input className="w-full rounded-lg bg-neutral-800 px-3 py-2" placeholder="Search Songs" value={query} onChange={(e) => setQuery(e.target.value)}/>
                <button className="shrink-0 bg-green-600 rounded-lg px-4">Search</button>
            </form>
            
            <img className="w-full max-w-64 mx-auto rounded-xl my-4" src={track.album.cover_medium} alt={track.title} />
           <div className="text-center">
                <p className="text-lg font-semibold">{track.title}</p>
                <p className="text-neutral-400">{track.artist.name}</p>
            </div>

            <div className="h-2 bg-neutral-700 rounded-full mt-4">
                <div className="h-full bg-green-500 rounded-full" style={{width: `${progress * 100}%`}}/>
            </div>
            
            <div className="flex justify-center gap-6 mt-4 items-center">
                
                <button className="p-3 rounded-full text-neutral-300 hover:text-white hover:bg-neutral-800" aria-label="Previous Track" onClick={prevtrack}><SkipBack size={24}/></button>
                <button className="p-4 rounded-full bg-green-500 text-black hover:bg-green-400" aria-label="Play or Pause" onClick={togglePlay}>{isPlaying ? <Pause size={28} /> : <Play size={28} />}</button>
                <button className="p-3 rounded-full text-neutral-300 hover:text-white hover:bg-neutral-800" aria-label="Next Track" onClick={NextTrack}><SkipForward size={24}/></button>
                    
            </div>
            
        </div>

    )

   
}

export default MusicPlayer
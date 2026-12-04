// MusicPlayer: the media half of the dashboard.


function MusicPlayer() {
    
    const track = {
        title: 'Song 1',
        artist: {name: 'Some artist'},
        album: {cover_medium: 'https://placehold.co/250x250'}
    }
    
    return (
        <div className="bg-neutral-900 rounded-2xl p-4">
            <form className="flex gap-2">
                <input className="w-full rounded-lg bg-neutral-800 px-3 py-2" placeholder="Search Songs"/>
                <button>Search</button>
            </form>
            
            <img className="flex justify-center gap-6 text-3xl mt-4" src={track.album.cover_medium} alt={track.title} />
            <p>{track.title}</p>
            <p>{track.artist.name}</p>

            <div className="h-2 bg-neutral-700 rounded-full mt-4">
                <div className="h-full bg-green-500 rounded-full" style={{width: '40%'}}/>
            </div>
            
            <div className="flex justify-center gap-6 text-3xl mt-4">
                <form>
                    <button>⏮</button>
                    <button>▶</button>
                    <button>⏭</button>
                    
                </form>
            </div>

            
            

            
        </div>

    )
}

export default MusicPlayer
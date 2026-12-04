// Dashboard: the top-level layout that holds the map and the music player.
// Step 1: get this rendering with Tailwind classes, then swap the placeholders for
// <MapPanel /> and <MusicPlayer /> once you've built them.
import MusicPlayer from './components/MusicPlayer.jsx'
import MapPanel from './components/MapPanel.jsx'

function App() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 p-4">
      <div className="grid grid-cols lg:grid-cols-3 gap-4">
        <MapPanel/>
        <MusicPlayer/>
      </div>
      
    </div>
  )
}

export default App

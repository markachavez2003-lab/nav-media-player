import MusicPlayer from './components/MusicPlayer.jsx'
import MapPanel from './components/MapPanel.jsx'

function App() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 p-4">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <MapPanel/>
        <MusicPlayer/>
      </div>
      
    </div>
  )
}

export default App

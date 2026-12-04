// MapPanel: the GPS half of the dashboard.

import {useState, useEffect, useRef} from 'react'
import mapboxgl from 'mapbox-gl'
import { geocode, getRoute } from '../api/mapbox.js'

import 'mapbox-gl/dist/mapbox-gl.css'

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN
function MapPanel() {

    const containerRef = useRef(null)
    const mapRef = useRef(null)

    const [query, setQuery] = useState('')
    const [results, setResults] = useState([])
    const [routeInfo, setRouteInfo] = useState(null)
    const [userLocation, setuserLocation] = useState([-117.885, 33.882])


    useEffect(() => {
    const map = new mapboxgl.Map({
        container: containerRef.current,
        style: 'mapbox://styles/mapbox/dark-v11',
        center: [-117.885, 33.882],
        zoom: 13,

    })

    const geolocate = new mapboxgl.GeolocateControl({
        positionOptions: {enableHighAccuracy:true},
        trackUserLocation:true,
    })
    map.addControl(geolocate)
    map.on('load', () => geolocate.trigger())

    geolocate.on('geolocate', (e) => {
        setuserLocation([e.coords.longitude, e.coords.latitude])
    })

    mapRef.current = map
    return () => map.remove()
    },[])

    async function searchHandler(e) {
        e.preventDefault()
        const places = await geocode(query, userLocation)
        setResults(places)
    }

    async function chooseDestination(place){
        const dest = place.geometry.coordinates
        const route = await getRoute(userLocation, dest)
        const map = mapRef.current
        const data ={type: 'Feature', geometry: route.geometry}
        if (map.getSource('route')){
            
            map.getSource('route').setData(data)
        }
        else{
            map.addSource('route', {type: 'geojson', data})
            map.addLayer({
                id: 'route', type: 'line', source: 'route', paint: {'line-color': 'blue', 'line-width': 5},
            })
        }
        map.fitBounds([userLocation, dest], { padding: 60 })
        setRouteInfo({ miles: route.distance / 1609, minutes: route.duration / 60 })
        setResults([])
    }

    return (
    <div className="lg:col-span-2 flex flex-col gap-2">
        
        <form onSubmit={searchHandler} className="flex gap-2">
            <input className="w-full rounded-lg bg-neutral-800 px-3 py-2" placeholder="Search Destination" value={query} onChange={(e) => setQuery(e.target.value)}/>
            <button className="shrink-0 bg-green-600 rounded-lg px-4">Search</button>
        </form>
            
        <ul>
            {results.map((place) => (
                <li key={place.id}>
                    <button onClick={() => chooseDestination(place)}>
                        {place.properties.full_address}
                    </button>
                </li>
            ))}
           
        </ul> 
        
        {routeInfo && (
            <p className="text-sm text-neutral-300">
                {routeInfo.miles.toFixed(1)} mi -{Math.round(routeInfo.minutes)} min
            </p>
        )}

        <div ref={containerRef} className="h-[60vh] lg:h-[calc(100vh-6rem)] rounded-2xl" />
    </div>
)
}

export default MapPanel
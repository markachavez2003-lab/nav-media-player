// MapPanel: the GPS half of the dashboard.

import {useState, useEffect, useRef} from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN
function MapPanel() {

    const containerRef = useRef(null)
    const mapRef = useRef(null)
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
    return (
        <div ref={containerRef} className="h-[60vh] lg:h-[calc(100vh-2rem)] rounded-2xl lg:col-span-2" />
    )
}

export default MapPanel
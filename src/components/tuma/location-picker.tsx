import { useEffect, useRef, useState } from 'react'
import type { Map, Marker } from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'
import { Crosshair, MapPin, Search } from 'lucide-react'
import { Input } from '@/components/ui/input'

export interface PickableLocation {
  id: 'pickup' | 'dropoff'
  label: string
  lat: number
  lng: number
}

interface Suggestion {
  mapbox_id: string
  name: string
  place_formatted?: string
  full_address?: string
  coordinates?: [number, number]
}

const token = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN

export function LocationPicker({
  locations,
  activeId,
  onActiveChange,
  onLocationChange,
}: {
  locations: PickableLocation[]
  activeId: PickableLocation['id']
  onActiveChange: (id: PickableLocation['id']) => void
  onLocationChange: (id: PickableLocation['id'], point: { lat: number; lng: number }, label?: string) => void
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<Map | null>(null)
  const markersRef = useRef<Partial<Record<PickableLocation['id'], Marker>>>({})
  const sessionRef = useRef('')
  const activeIdRef = useRef(activeId)
  const changeLocationRef = useRef(onLocationChange)
  const locationsRef = useRef(locations)
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState<Suggestion[]>([])
  const [searching, setSearching] = useState(false)
  const [error, setError] = useState('')
  const [is3d, setIs3d] = useState(false)
  const active = locations.find((location) => location.id === activeId) ?? locations[0]
  const visibleSuggestions = token && query.trim().length >= 3 ? suggestions : []

  useEffect(() => {
    activeIdRef.current = activeId
    changeLocationRef.current = onLocationChange
    locationsRef.current = locations
  }, [activeId, onLocationChange, locations])

  useEffect(() => {
    if (!containerRef.current || !token) return
    let disposed = false
    let map: Map | null = null
    void import('mapbox-gl')
      .then(({ default: mapboxgl }) => {
        if (disposed || !containerRef.current) return
        mapboxgl.accessToken = token
        const initialLocations = locationsRef.current
        const initialActive = initialLocations.find((location) => location.id === activeIdRef.current) ?? initialLocations[0]
        const instance = new mapboxgl.Map({
          container: containerRef.current,
          style: 'mapbox://styles/mapbox/streets-v12',
          center: [initialActive.lng, initialActive.lat],
          zoom: 14,
          pitch: 20,
          attributionControl: true,
        })
        map = instance
        instance.addControl(new mapboxgl.NavigationControl({ showCompass: true }), 'top-right')

        // Locations are selected from address search results, not by dragging or
        // dropping map pins. The map is a visual confirmation of those results.
        for (const location of initialLocations) {
          const marker = new mapboxgl.Marker({ color: location.id === activeIdRef.current ? '#b85c38' : '#23483c' })
            .setLngLat([location.lng, location.lat])
            .addTo(instance)
          markersRef.current[location.id] = marker
        }
        mapRef.current = instance
      })
      .catch(() => setError('The interactive map could not load. Check your connection and try again.'))
    return () => {
      disposed = true
      map?.remove()
      mapRef.current = null
      markersRef.current = {}
    }
    // The map is initialized once; event handlers read the latest props through refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  useEffect(() => {
    for (const location of locations) {
      markersRef.current[location.id]?.setLngLat([location.lng, location.lat])
    }
    const markerElement = markersRef.current[activeId]?.getElement()
    if (markerElement) markerElement.style.zIndex = '2'
    for (const location of locations) {
      const element = markersRef.current[location.id]?.getElement()
      if (element && location.id !== activeId) element.style.zIndex = '1'
    }
  }, [locations, activeId])

  const activeLat = active?.lat
  const activeLng = active?.lng
  useEffect(() => {
    if (!mapRef.current || activeLat === undefined || activeLng === undefined) return
    mapRef.current.flyTo({ center: [activeLng, activeLat], zoom: Math.max(mapRef.current.getZoom(), 14), duration: 500 })
  }, [activeLat, activeLng, activeId])

  useEffect(() => {
    if (!token || query.trim().length < 3) {
      setSuggestions([])
      setSearching(false)
      return
    }
    const controller = new AbortController()
    const timeout = window.setTimeout(async () => {
      try {
        if (!sessionRef.current) sessionRef.current = crypto.randomUUID()
        const params = new URLSearchParams({
          q: query.trim(),
          access_token: token,
          session_token: sessionRef.current,
          country: 'ZM',
          language: 'en',
          limit: '5',
          types: 'address,poi,street,place,locality,neighborhood,postcode',
          proximity: `${active.lng},${active.lat}`,
        })
        const response = await fetch(`https://api.mapbox.com/search/searchbox/v1/suggest?${params}`, { signal: controller.signal })
        if (!response.ok) throw new Error('Location search is temporarily unavailable.')
        const data = (await response.json()) as { suggestions?: Suggestion[] }
        let results = data.suggestions ?? []

        // Search Box coverage can be sparse for some Zambian addresses. If it
        // returns nothing, use Mapbox's global geocoder as a second lookup path.
        if (results.length === 0) {
          const geocodeParams = new URLSearchParams({
            country: 'ZM',
            language: 'en',
            types: 'address,poi,place,locality,neighborhood,postcode',
            limit: '5',
            proximity: `${active.lng},${active.lat}`,
            access_token: token,
          })
          const geocodeResponse = await fetch(
            `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(query.trim())}.json?${geocodeParams}`,
            { signal: controller.signal },
          )
          if (geocodeResponse.ok) {
            const geocodeData = (await geocodeResponse.json()) as {
              features?: Array<{ id: string; text: string; place_name: string; center: [number, number] }>
            }
            results = (geocodeData.features ?? []).map((feature) => ({
              mapbox_id: feature.id,
              name: feature.text,
              place_formatted: feature.place_name,
              coordinates: feature.center,
            }))
          }
        }
        setSuggestions(results)
        setError(results.length ? '' : 'No matching locations found. Try a nearby landmark, road name or full address.')
      } catch (cause) {
        if (!controller.signal.aborted) setError(cause instanceof Error ? cause.message : 'Could not search locations.')
      } finally {
        if (!controller.signal.aborted) setSearching(false)
      }
    }, 350)
    return () => {
      window.clearTimeout(timeout)
      controller.abort()
    }
  }, [query, active?.lng, active?.lat])

  async function selectSuggestion(suggestion: Suggestion) {
    if (!token) return
    setSearching(true)
    setError('')
    try {
      let coordinates = suggestion.coordinates
      let label = suggestion.full_address ?? [suggestion.name, suggestion.place_formatted].filter(Boolean).join(', ')

      if (!coordinates) {
        const params = new URLSearchParams({ access_token: token, session_token: sessionRef.current, language: 'en' })
        const response = await fetch(
          `https://api.mapbox.com/search/searchbox/v1/retrieve/${encodeURIComponent(suggestion.mapbox_id)}?${params}`,
        )
        if (!response.ok) throw new Error('Could not load that address. Please choose another search result.')
        const data = (await response.json()) as {
          features?: Array<{ geometry?: { coordinates?: [number, number] }; properties?: { name?: string; full_address?: string; place_formatted?: string } }>
        }
        const feature = data.features?.[0]
        coordinates = feature?.geometry?.coordinates
        label = feature?.properties?.full_address ?? [feature?.properties?.name, feature?.properties?.place_formatted].filter(Boolean).join(', ')
      }
      if (!coordinates) throw new Error('No coordinates were returned for that address. Try another result.')
      onLocationChange(activeId, { lng: coordinates[0], lat: coordinates[1] }, label)
      setQuery('')
      setSuggestions([])
      sessionRef.current = ''
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not select that location.')
    } finally {
      setSearching(false)
    }
  }

  function useMyLocation() {
    setError('')
    if (!navigator.geolocation) {
      setError('Location access is not available in this browser.')
      return
    }
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => onLocationChange(activeId, { lat: coords.latitude, lng: coords.longitude }, 'Current location'),
      () => setError('Could not get your location. Please search for an address or nearby landmark.'),
      { enableHighAccuracy: true, timeout: 10000 },
    )
  }

  return (
    <section className="overflow-hidden rounded-2xl border bg-card" aria-label="Choose an exact location">
      <div className="space-y-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-semibold">Search for an address or place</p>
            <p className="text-xs text-muted-foreground">Type a house or street address, neighbourhood, shop, school or landmark. Choose the closest match.</p>
          </div>
          <div className="flex gap-1 rounded-full border p-1">
            {locations.map((location) => (
              <button
                key={location.id}
                type="button"
                aria-pressed={activeId === location.id}
                onClick={() => {
                  setQuery('')
                  setSuggestions([])
                  setSearching(false)
                  sessionRef.current = ''
                  onActiveChange(location.id)
                }}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${activeId === location.id ? 'bg-secondary text-secondary-foreground' : 'text-muted-foreground'}`}
              >
                {location.id === 'pickup' ? 'Pickup' : 'Drop-off'}
              </button>
            ))}
          </div>
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => {
              const next = event.target.value
              setQuery(next)
              setSuggestions([])
              setSearching(Boolean(token && next.trim().length >= 3))
            }}
            placeholder={`Search ${active?.id === 'pickup' ? 'pickup' : 'drop-off'} address or landmark`}
            className="pl-9 pr-24"
            role="combobox"
            aria-expanded={visibleSuggestions.length > 0}
            aria-controls="location-suggestions"
            aria-autocomplete="list"
          />
          <button type="button" onClick={useMyLocation} className="absolute right-2 top-1/2 inline-flex -translate-y-1/2 items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold text-secondary hover:bg-muted">
            <Crosshair className="size-3.5" /> My location
          </button>
          {visibleSuggestions.length > 0 && (
            <ul id="location-suggestions" role="listbox" className="absolute z-20 mt-1 max-h-64 w-full overflow-auto rounded-xl border bg-popover p-1 shadow-lg">
              {visibleSuggestions.map((suggestion) => (
                <li key={suggestion.mapbox_id}>
                  <button type="button" role="option" aria-selected="false" onClick={() => void selectSuggestion(suggestion)} className="flex w-full items-start gap-2 rounded-lg p-3 text-left hover:bg-muted">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span className="min-w-0"><span className="block truncate text-sm font-medium">{suggestion.name}</span><span className="block truncate text-xs text-muted-foreground">{suggestion.place_formatted}</span></span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground" aria-live="polite">
          <span>{searching ? 'Searching locations…' : active ? `${active.label} · ${active.lat.toFixed(5)}, ${active.lng.toFixed(5)}` : ''}</span>
          <button type="button" onClick={() => { const next = !is3d; setIs3d(next); mapRef.current?.easeTo({ pitch: next ? 55 : 20, duration: 500 }) }} className="rounded-full border px-3 py-1 text-xs font-semibold text-foreground hover:bg-muted">
            {is3d ? '2D view' : '3D view'}
          </button>
        </div>
        {error && <p role="status" className="text-xs text-destructive">{error}</p>}
      </div>
      {token ? (
        <div ref={containerRef} className="h-72 w-full bg-muted sm:h-96" aria-label="Map showing the searched pickup and drop-off locations." />
      ) : (
        <div className="grid h-72 place-items-center bg-muted p-6 text-center text-sm text-muted-foreground">Add <code>VITE_MAPBOX_ACCESS_TOKEN</code> to enable the interactive map.</div>
      )}
    </section>
  )
}

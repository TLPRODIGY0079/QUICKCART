import { useEffect, useRef, useState } from 'react'
import type { Map, Marker } from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'
import { MapPin } from 'lucide-react'
import type { PickableLocation } from '@/components/tuma/location-picker'

const token = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN
type Point = { lat: number; lng: number }
type MarkerSet = Partial<Record<'pickup' | 'dropoff' | 'runner', Marker>>

function distanceMeters(a: Point, b: Point) {
  const lat = ((b.lat - a.lat) * Math.PI) / 180
  const lng = ((b.lng - a.lng) * Math.PI) / 180
  const value =
    Math.sin(lat / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) *
      Math.cos((b.lat * Math.PI) / 180) *
      Math.sin(lng / 2) ** 2
  return 6371000 * 2 * Math.asin(Math.sqrt(value))
}

export function LiveRouteMap({
  pickup,
  dropoff,
  runner,
  status,
}: {
  pickup: PickableLocation
  dropoff: PickableLocation
  runner: Point | null
  status: string
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<Map | null>(null)
  const markersRef = useRef<MarkerSet>({})
  const loadedRef = useRef(false)
  const routeCoordinatesRef = useRef<number[][]>([])
  const lastRouteRef = useRef<{
    point: Point
    at: number
    target: string
  } | null>(null)
  const [is3d, setIs3d] = useState(false)
  const [mapError, setMapError] = useState('')
  const destination = status === 'in_progress' ? dropoff : pickup

  useEffect(() => {
    if (!containerRef.current || !token) return
    let disposed = false
    let map: Map | null = null
    void import('mapbox-gl')
      .then(({ default: mapboxgl }) => {
        if (disposed || !containerRef.current) return
        mapboxgl.accessToken = token
        const center = runner ?? pickup
        const instance = new mapboxgl.Map({
          container: containerRef.current,
          style: 'mapbox://styles/mapbox/streets-v12',
          center: [center.lng, center.lat],
          zoom: 13,
          pitch: 25,
        })
        map = instance
        mapRef.current = instance
        instance.addControl(new mapboxgl.NavigationControl(), 'top-right')
        const makeMarker = (
          key: keyof MarkerSet,
          point: Point,
          color: string,
          label: string,
        ) => {
          if (!markersRef.current[key])
            markersRef.current[key] = new mapboxgl.Marker({ color })
              .setLngLat([point.lng, point.lat])
              .addTo(instance)
          markersRef.current[key]!.setLngLat([point.lng, point.lat])
            .getElement()
            .setAttribute('aria-label', label)
        }
        makeMarker('pickup', pickup, '#b85c38', 'Pickup')
        makeMarker('dropoff', dropoff, '#23483c', 'Drop-off')
        if (runner)
          makeMarker('runner', runner, '#286bd6', 'Runner live location')
        instance.on('load', () => {
          if (disposed) return
          instance.addSource('delivery-route', {
            type: 'geojson',
            data: {
              type: 'Feature',
              properties: {},
              geometry: {
                type: 'LineString',
                coordinates: routeCoordinatesRef.current,
              },
            },
          })
          instance.addLayer({
            id: 'delivery-route-line',
            type: 'line',
            source: 'delivery-route',
            layout: { 'line-join': 'round', 'line-cap': 'round' },
            paint: {
              'line-color': '#b85c38',
              'line-width': 5,
              'line-opacity': 0.9,
            },
          })
          loadedRef.current = true
        })
      })
      .catch(() =>
        setMapError(
          'The live map could not load. Check the connection and Mapbox token restrictions.',
        ),
      )
    return () => {
      disposed = true
      map?.remove()
      mapRef.current = null
      markersRef.current = {}
      loadedRef.current = false
    }
    // Initialize once. Coordinate changes are synchronized by the effects below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    const syncMarker = (
      key: keyof MarkerSet,
      point: Point | null,
      color: string,
      label: string,
    ) => {
      const existing = markersRef.current[key]
      if (!point) {
        existing?.remove()
        delete markersRef.current[key]
        return
      }
      if (!existing) {
        void import('mapbox-gl').then(({ default: mapboxgl }) => {
          if (!mapRef.current || markersRef.current[key]) return
          markersRef.current[key] = new mapboxgl.Marker({ color })
            .setLngLat([point.lng, point.lat])
            .addTo(mapRef.current)
          markersRef.current[key]!.getElement().setAttribute(
            'aria-label',
            label,
          )
        })
      } else {
        existing.setLngLat([point.lng, point.lat])
      }
    }
    syncMarker('pickup', pickup, '#b85c38', 'Pickup')
    syncMarker('dropoff', dropoff, '#23483c', 'Drop-off')
    syncMarker('runner', runner, '#286bd6', 'Runner live location')
  }, [pickup, dropoff, runner])

  useEffect(() => {
    if (!runner || !token) return
    const target = status === 'in_progress' ? dropoff : pickup
    const previous = lastRouteRef.current
    if (
      previous &&
      previous.target === target.id &&
      Date.now() - previous.at < 30000 &&
      distanceMeters(previous.point, runner) < 120
    )
      return
    const controller = new AbortController()
    const timer = window.setTimeout(async () => {
      try {
        const coordinates = `${runner.lng},${runner.lat};${target.lng},${target.lat}`
        const url = `https://api.mapbox.com/directions/v5/mapbox/driving/${coordinates}?overview=full&geometries=geojson&steps=false&access_token=${encodeURIComponent(token)}`
        const response = await fetch(url, { signal: controller.signal })
        if (!response.ok)
          throw new Error('Could not refresh the delivery route.')
        const result = (await response.json()) as {
          routes?: Array<{ geometry?: { coordinates?: number[][] } }>
        }
        const route = result.routes?.[0]?.geometry?.coordinates
        if (!route?.length) throw new Error('No road route was returned.')
        routeCoordinatesRef.current = route
        const source = mapRef.current?.getSource('delivery-route')
        if (source && 'setData' in source)
          source.setData({
            type: 'Feature',
            properties: {},
            geometry: { type: 'LineString', coordinates: route },
          })
        lastRouteRef.current = {
          point: runner,
          at: Date.now(),
          target: target.id,
        }
        setMapError('')
      } catch (cause) {
        if (!controller.signal.aborted)
          setMapError(
            cause instanceof Error
              ? cause.message
              : 'The route is temporarily unavailable.',
          )
      }
    }, 700)
    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [runner, status, pickup, dropoff])

  useEffect(() => {
    const map = mapRef.current
    if (!map || runner) return
    map.fitBounds(
      [
        [Math.min(pickup.lng, dropoff.lng), Math.min(pickup.lat, dropoff.lat)],
        [Math.max(pickup.lng, dropoff.lng), Math.max(pickup.lat, dropoff.lat)],
      ],
      { padding: 60, maxZoom: 14, duration: 400 },
    )
  }, [pickup, dropoff, runner])

  if (!token)
    return (
      <div className="grid h-72 place-items-center rounded-2xl border bg-muted p-6 text-center text-sm text-muted-foreground">
        <span>
          <MapPin className="mx-auto mb-2 size-5" />
          Set VITE_MAPBOX_ACCESS_TOKEN to show the live route map.
        </span>
      </div>
    )

  return (
    <section
      className="overflow-hidden rounded-2xl border bg-muted"
      aria-label="Live runner route map"
    >
      <div className="relative">
        <div ref={containerRef} className="h-72 w-full sm:h-96" />
        <button
          type="button"
          onClick={() => {
            const next = !is3d
            setIs3d(next)
            mapRef.current?.easeTo({ pitch: next ? 55 : 25, duration: 500 })
          }}
          className="absolute bottom-3 left-3 rounded-full border bg-background/95 px-3 py-1.5 text-xs font-semibold shadow-sm"
        >
          {is3d ? '2D map' : '3D map'}
        </button>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 bg-background px-3 py-2 text-xs text-muted-foreground">
        <span>
          {runner
            ? `Road route to ${destination.label}`
            : 'Pickup and drop-off'}
        </span>
        {mapError && (
          <span role="status" className="text-destructive">
            {mapError}
          </span>
        )}
      </div>
    </section>
  )
}

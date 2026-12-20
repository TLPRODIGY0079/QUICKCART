import type { ServiceId } from '@/data/fixtures'

export interface RouteMetrics {
  km: number
  minutes: number
  source: 'mapbox' | 'estimated'
}

export interface DemandSnapshot {
  nearbyOnlineRunners: number
  waitingRequests: number
}

export interface FareBreakdown {
  baseFare: number
  distanceCharge: number
  timeCharge: number
  demandMultiplier: number
  demandAdjustment: number
  total: number
  route: RouteMetrics
  minimumApplied: boolean
}

/** Launch rates are configurable in one place and are pilot values, not market claims. */
export const launchPricing: Record<ServiceId, {
  baseFare: number
  includedKm: number
  perKm: number
  perMinute: number
  minimumFare: number
}> = {
  ride: { baseFare: 18, includedKm: 1.5, perKm: 5.5, perMinute: 0.35, minimumFare: 30 },
  shopping: { baseFare: 20, includedKm: 2, perKm: 4, perMinute: 0.25, minimumFare: 25 },
  parcel: { baseFare: 18, includedKm: 1.5, perKm: 4, perMinute: 0.25, minimumFare: 25 },
  school: { baseFare: 50, includedKm: 2, perKm: 7, perMinute: 0.5, minimumFare: 60 },
  airport: { baseFare: 70, includedKm: 3, perKm: 8, perMinute: 0.5, minimumFare: 90 },
  'car-service': { baseFare: 80, includedKm: 2, perKm: 6, perMinute: 0.5, minimumFare: 100 },
  errand: { baseFare: 25, includedKm: 1.5, perKm: 4.5, perMinute: 0.3, minimumFare: 30 },
}

/** Demand rises only when requests outnumber nearby online runners. */
export function demandMultiplier(snapshot: DemandSnapshot): number {
  const runners = Math.max(0, snapshot.nearbyOnlineRunners)
  const waiting = Math.max(0, snapshot.waitingRequests)
  if (waiting <= runners || waiting === 0) return 1
  const pressure = waiting / Math.max(1, runners)
  if (pressure >= 3) return 1.2
  if (pressure >= 2) return 1.15
  return 1.1
}

export function calculateFare(
  serviceId: ServiceId,
  route: RouteMetrics,
  demand: DemandSnapshot = { nearbyOnlineRunners: 99, waitingRequests: 0 },
): FareBreakdown {
  const rate = launchPricing[serviceId]
  const baseFare = rate.baseFare
  const distanceCharge = Math.max(0, route.km - rate.includedKm) * rate.perKm
  const timeCharge = Math.max(0, route.minutes) * rate.perMinute
  const subtotal = baseFare + distanceCharge + timeCharge
  const multiplier = demandMultiplier(demand)
  const demandAdjustment = subtotal * (multiplier - 1)
  const rawTotal = subtotal + demandAdjustment
  const minimumApplied = rawTotal < rate.minimumFare
  return {
    baseFare,
    distanceCharge,
    timeCharge,
    demandMultiplier: multiplier,
    demandAdjustment,
    total: Math.ceil(Math.max(rate.minimumFare, rawTotal)),
    route,
    minimumApplied,
  }
}

const mapboxToken = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN as string | undefined

/** Prefer Mapbox road distance and duration; explicitly mark the fallback as estimated. */
export async function getRouteMetrics(
  from: { lat: number; lng: number },
  to: { lat: number; lng: number },
  vehicle: 'driving' | 'cycling' | 'walking' = 'driving',
  signal?: AbortSignal,
): Promise<RouteMetrics> {
  if (mapboxToken) {
    try {
      const coordinates = `${from.lng},${from.lat};${to.lng},${to.lat}`
      const url = `https://api.mapbox.com/directions/v5/mapbox/${vehicle}/${coordinates}?overview=false&steps=false&access_token=${encodeURIComponent(mapboxToken)}`
      const response = await fetch(url, { signal })
      if (!response.ok) throw new Error('Route lookup failed')
      const data = await response.json() as { routes?: Array<{ distance?: number; duration?: number }> }
      const route = data.routes?.[0]
      if (route?.distance && route.duration) {
        return { km: route.distance / 1000, minutes: route.duration / 60, source: 'mapbox' }
      }
    } catch (error) {
      if (signal?.aborted) throw error
    }
  }

  const radians = (value: number) => value * Math.PI / 180
  const dLat = radians(to.lat - from.lat)
  const dLng = radians(to.lng - from.lng)
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(radians(from.lat)) * Math.cos(radians(to.lat)) * Math.sin(dLng / 2) ** 2
  const straightKm = 6371 * 2 * Math.asin(Math.sqrt(a))
  const estimatedKm = straightKm * 1.25
  return { km: estimatedKm, minutes: (estimatedKm / 24) * 60, source: 'estimated' }
}

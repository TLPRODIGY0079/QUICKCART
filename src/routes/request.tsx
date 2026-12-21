import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useMemo, useState } from 'react'
import { z } from 'zod'
import { toast } from 'sonner'
import {
  ArrowRight,
  CalendarClock,
  ImagePlus,
  Loader2,
  X,
  Zap,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  areas,
  areaById,
  services,
  storeById,
  type ServiceId,
} from '@/data/fixtures'
import { ServiceIcon } from '@/components/tuma/service-icon'
import { MiniMap, type MapPin } from '@/components/tuma/mini-map'
import {
  LocationPicker,
  type PickableLocation,
} from '@/components/tuma/location-picker'
import { JobLive } from '@/components/tuma/job-live'
import { distanceKm, formatKwacha } from '@/lib/matching'
import { calculateFare, getRouteMetrics, type RouteMetrics } from '@/lib/pricing'
import { useAuth } from '@/lib/auth'
import * as sb from '@/lib/sb'
import { cn } from '@/lib/utils'

const serviceIds = services.map((s) => s.id) as [ServiceId, ...ServiceId[]]

const searchSchema = z.object({
  service: z.enum(serviceIds).optional(),
  job: z.string().uuid().optional(),
  from: z.string().optional(),
  to: z.string().optional(),
  store: z.string().optional(),
  basket: z.number().optional(),
  items: z.number().optional(),
})

export const Route = createFileRoute('/request')({
  validateSearch: searchSchema,
  head: () => ({ meta: [{ title: 'Send a runner · Tuma' }] }),
  component: RequestPage,
})

const pickupLabel: Record<ServiceId, string> = {
  ride: 'Where should we pick you up?',
  shopping: 'Where should they shop?',
  parcel: 'Collect from',
  school: 'School location',
  airport: 'Airport',
  'car-service': 'Where is the car?',
  errand: 'Where does the errand start?',
}
const dropoffLabel: Record<ServiceId, string> = {
  ride: 'Where are you going?',
  shopping: 'Deliver to',
  parcel: 'Deliver to',
  school: 'Drop the kids at',
  airport: 'Drop passenger at',
  'car-service': 'Garage / service centre',
  errand: 'Finish at',
}
const notesPlaceholder: Record<ServiceId, string> = {
  ride: 'Passenger count, luggage and any pickup instructions.',
  shopping:
    'Shopping list, e.g. 2kg kapenta, 1 tray eggs, 5L cooking oil. Call me before any substitutions.',
  parcel: 'What is it, how big, and who receives it?',
  school:
    "Children's names, class, and the pickup PIN you've shared with the school.",
  airport: 'Flight number, passenger name, number of bags.',
  'car-service':
    'Car make & plate, booking reference, what the garage should check.',
  errand: 'Describe the errand in as much detail as you can.',
}
const paymentOptions = ['Airtel Money', 'MTN MoMo', 'Card', 'Cash'] as const

type Phase = 'details' | 'matching' | 'matched' | 'tracking'
type BookingLocation = PickableLocation & {
  areaId: string
  landmark: string
  photos: File[]
  confirmed: boolean
}

function locationFromArea(
  id: PickableLocation['id'],
  areaId: string,
): BookingLocation {
  const area = areaById(areaId) ?? areas[0]
  return {
    id,
    areaId: area.id,
    label: area.name,
    lat: area.lat,
    lng: area.lng,
    landmark: '',
    photos: [],
    confirmed: false,
  }
}

function RequestPage() {
  const search = Route.useSearch()
  const navigate = Route.useNavigate()
  const store = search.store ? storeById(search.store) : undefined
  const { user, role } = useAuth()

  const [serviceId, setServiceId] = useState<ServiceId>(
    search.service ?? 'shopping',
  )
  const [pickup, setPickup] = useState(() =>
    locationFromArea('pickup', store?.areaId ?? search.from ?? 'manda-hill'),
  )
  const [dropoff, setDropoff] = useState(() =>
    locationFromArea('dropoff', search.to ?? 'kabulonga'),
  )
  const [activePin, setActivePin] = useState<PickableLocation['id']>('pickup')
  const [notes, setNotes] = useState(
    store
      ? `Order from ${store.name}${search.items ? ` · ${search.items} items` : ''}`
      : '',
  )
  const [when, setWhen] = useState<'now' | 'later'>('now')
  const [payment, setPayment] =
    useState<(typeof paymentOptions)[number]>('Airtel Money')
  const [phase, setPhase] = useState<Phase>('details')
  const [jobId, setJobId] = useState<string | null>(search.job ?? null)
  const [jobStatus, setJobStatus] = useState('requested')
  const [submitting, setSubmitting] = useState(false)
  const [scheduledFor, setScheduledFor] = useState('')
  const viewPhase: Phase = search.job ? 'tracking' : phase

  const service = services.find((s) => s.id === serviceId)!
  const from = {
    ...areaById(pickup.areaId)!,
    name: pickup.label,
    lat: pickup.lat,
    lng: pickup.lng,
  }
  const to = {
    ...areaById(dropoff.areaId)!,
    name: dropoff.label,
    lat: dropoff.lat,
    lng: dropoff.lng,
  }
  const [routeMetrics, setRouteMetrics] = useState<RouteMetrics>(() => {
    const km = distanceKm(from, to) * 1.25
    return { km, minutes: (km / 24) * 60, source: 'estimated' }
  })

  useEffect(() => {
    const controller = new AbortController()
    void getRouteMetrics(pickup, dropoff, 'driving', controller.signal)
      .then(setRouteMetrics)
      .catch(() => undefined)
    return () => controller.abort()
  }, [pickup.lat, pickup.lng, dropoff.lat, dropoff.lng])

  const price = calculateFare(serviceId, routeMetrics)

  function updateBookingLocation(
    id: 'pickup' | 'dropoff',
    update: (current: BookingLocation) => BookingLocation,
  ) {
    const setLocation = id === 'pickup' ? setPickup : setDropoff
    setLocation(update)
    setPhase('details')
  }

  function findRunners() {
    if (!pickup.confirmed || !dropoff.confirmed) {
      toast.error('Confirm both map pins first', {
        description:
          'Search for an address or landmark, use your location, or place each pin on the map.',
      })
      return
    }
    if (
      pickup.lat === dropoff.lat &&
      pickup.lng === dropoff.lng &&
      serviceId !== 'errand'
    ) {
      toast.error('Pickup and drop-off are the same place', {
        description: 'Choose a different drop-off area.',
      })
      return
    }
    setPhase('matched')
  }

  async function confirmRequest() {
    if (!user || !sb.supabaseConfigured) {
      toast.error('Sign in to send this request', {
        description:
          'A Tuma account is needed to notify real runners and receive live updates.',
      })
      return
    }
    if (role !== 'client') {
      toast.error('Account setup required', {
        description: 'Your account needs to be configured as a client to send requests. Please sign out and create a new account with the client role.',
      })
      return
    }
    setSubmitting(true)
    try {
      const result = await sb.rpc<{
        job_id: string
        status: string
        runner_offers: number
      }>('create_job_request', {
        p_service_id: serviceId,
        p_pickup_label: pickup.label,
        p_pickup_landmark: pickup.landmark,
        p_pickup_lat: pickup.lat,
        p_pickup_lng: pickup.lng,
        p_dropoff_label: dropoff.label,
        p_dropoff_landmark: dropoff.landmark,
        p_dropoff_lat: dropoff.lat,
        p_dropoff_lng: dropoff.lng,
        p_notes: notes,
        p_price_zmw: price.total,
        p_scheduled_for:
          when === 'later' && scheduledFor
            ? new Date(scheduledFor).toISOString()
            : null,
      })
      let photosUploaded = true
      for (const [purpose, files] of [
        ['pickup', pickup.photos],
        ['dropoff', dropoff.photos],
      ] as const) {
        for (const file of files) {
          try {
            const objectPath = await sb.uploadImage(
              'job-location-photos',
              `${result.job_id}/${user.id}/${purpose}`,
              file,
            )
            await sb.insert('job_attachments', {
              job_id: result.job_id,
              uploader_id: user.id,
              purpose,
              object_path: objectPath,
            })
          } catch {
            photosUploaded = false
          }
        }
      }
      setJobId(result.job_id)
      setJobStatus(result.status)
      setPhase('tracking')
      await navigate({
        search: (previous) => ({ ...previous, job: result.job_id }),
      })
      if (!photosUploaded)
        toast.error(
          'Your request was saved, but some photos did not upload. You can send them in the job chat.',
        )
      else
        toast.success(
          result.runner_offers > 0
            ? 'Request sent to nearby runners'
            : 'Request saved; looking for an available runner',
        )
    } catch (cause) {
      const errorMessage = cause instanceof Error ? cause.message : 'Your request could not be sent.'
      if (errorMessage.includes('401') || errorMessage.includes('Unauthorized') || errorMessage.includes('Authentication required')) {
        toast.error('Authentication failed', {
          description: 'Your session may have expired. Please sign in again.',
        })
      } else if (errorMessage.includes('client profile') || errorMessage.includes('client profile is required')) {
        toast.error('Account setup required', {
          description: 'Your account needs to be configured as a client. Please sign out and create a new account with the client role.',
        })
      } else {
        toast.error(errorMessage)
      }
    } finally {
      setSubmitting(false)
    }
  }

  const pins: MapPin[] = [
    {
      id: 'from',
      lat: from.lat,
      lng: from.lng,
      label: from.name,
      kind: 'pickup',
    },
    { id: 'to', lat: to.lat, lng: to.lng, label: to.name, kind: 'dropoff' },
  ]

  const sameCity = from.city === to.city

  return (
    <div className="mx-auto grid max-w-content gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <div className="space-y-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Send a runner
          </p>
          <h1 className="mt-1 font-display text-4xl font-bold">
            {viewPhase === 'tracking'
              ? 'Your runner is on it'
              : 'What needs doing?'}
          </h1>
          {store && viewPhase !== 'tracking' && (
            <p className="mt-2 rounded-xl bg-accent px-3 py-2 text-sm text-accent-foreground">
              Basket from <strong>{store.name}</strong>
              {search.basket
                ? ` · ${formatKwacha(search.basket)} in goods`
                : ''}
              . Your runner shops and pays at the store.
            </p>
          )}
        </div>

        {viewPhase === 'tracking' && (search.job ?? jobId) ? (
          user ? (
            <JobLive
              jobId={(search.job ?? jobId)!}
              userId={user.id}
              status={jobStatus}
            />
          ) : (
            <div className="rounded-2xl border bg-card p-5">
              <h2 className="font-semibold">Sign in to view this request</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Job updates, chat and live runner location are available to the
                client who created this request.
              </p>
              <Button asChild className="mt-4">
                <Link to="/login">Sign in</Link>
              </Button>
            </div>
          )
        ) : (
          <>
            <fieldset className="space-y-3">
              <legend className="mb-3 text-sm font-semibold">Service</legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {services.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={s.id === serviceId}
                    onClick={() => {
                      setServiceId(s.id)
                      setPhase('details')
                    }}
                    className={cn(
                      'group flex flex-col items-start gap-3 rounded-2xl border p-3.5 text-left text-sm transition-all duration-200 motion-reduce:transition-none',
                      s.id === serviceId
                        ? 'scale-[1.02] border-transparent bg-gradient-to-br from-primary via-orange-500 to-amber-500 text-white shadow-lg shadow-primary/25'
                        : 'border-border/70 bg-card/80 backdrop-blur-xl hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/5 hover:shadow-md',
                    )}
                  >
                    <ServiceIcon
                      id={s.id}
                      className={cn(
                        'size-5 transition-transform group-hover:scale-110',
                        s.id === serviceId ? 'text-white' : 'text-primary',
                      )}
                    />
                    <span className="font-semibold leading-tight">
                      {s.name}
                    </span>
                  </button>
                ))}
              </div>
              <p className="text-sm text-muted-foreground">{service.tagline}</p>
            </fieldset>

            <div className="grid gap-4 sm:grid-cols-2">
              <LocationCard
                id="pickup"
                label={pickupLabel[serviceId]}
                value={pickup}
                onChange={(update) => updateBookingLocation('pickup', update)}
                dot="bg-primary"
              />
              <LocationCard
                id="dropoff"
                label={dropoffLabel[serviceId]}
                value={dropoff}
                onChange={(update) => updateBookingLocation('dropoff', update)}
                dot="bg-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Details for your runner</Label>
              <Textarea
                id="notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={notesPlaceholder[serviceId]}
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="inline-flex rounded-full border bg-card p-1">
                {(['now', 'later'] as const).map((w) => (
                  <button
                    key={w}
                    type="button"
                    aria-pressed={when === w}
                    onClick={() => setWhen(w)}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium',
                      when === w
                        ? 'bg-foreground text-background'
                        : 'text-muted-foreground',
                    )}
                  >
                    {w === 'now' ? (
                      <Zap className="size-4" />
                    ) : (
                      <CalendarClock className="size-4" />
                    )}
                    {w === 'now' ? 'As soon as possible' : 'Schedule'}
                  </button>
                ))}
              </div>
              {when === 'later' && (
                <Input
                  type="datetime-local"
                  className="w-auto"
                  aria-label="Scheduled time"
                  value={scheduledFor}
                  onChange={(event) => setScheduledFor(event.target.value)}
                />
              )}
            </div>

            <fieldset>
              <legend className="mb-2 text-sm font-semibold">Pay with</legend>
              <div className="flex flex-wrap gap-2">
                {paymentOptions.map((p) => (
                  <button
                    key={p}
                    type="button"
                    aria-pressed={payment === p}
                    onClick={() => setPayment(p)}
                    className={cn(
                      'rounded-full border px-3 py-1.5 text-sm',
                      payment === p
                        ? 'border-secondary bg-secondary text-secondary-foreground'
                        : 'bg-card hover:bg-muted',
                    )}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="relative flex items-center justify-between overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-secondary/10 p-5 shadow-lg shadow-primary/10">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                  Your estimated fee
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {price.route.km.toFixed(1)} km · {price.route.source === 'mapbox' ? 'road route' : 'estimated route'}
                  {!sameCity && ' · intercity'}
                </p>
                <p className="font-display text-4xl font-extrabold tracking-tight">
                  {formatKwacha(price.total)}
                </p>
                {search.basket ? (
                  <p className="text-xs text-muted-foreground">
                    + {formatKwacha(search.basket)} goods paid at store
                  </p>
                ) : null}
              </div>
              <Button
                size="lg"
                className="rounded-xl"
                onClick={findRunners}
                disabled={phase === 'matching'}
              >
                {phase === 'matching' ? (
                  <Loader2 className="animate-spin" />
                ) : null}
                {phase === 'details'
                  ? 'Find runners'
                  : phase === 'matching'
                    ? 'Matching…'
                    : 'Refresh'}
              </Button>
            </div>
          </>
        )}
      </div>

      <div className="space-y-4 lg:sticky lg:top-24 lg:self-start">
        {viewPhase === 'details' ? (
          <LocationPicker
            locations={[pickup, dropoff]}
            activeId={activePin}
            onActiveChange={setActivePin}
            onLocationChange={(id, point, label) => {
              updateBookingLocation(id, (current) => ({
                ...current,
                ...point,
                label: label ?? 'Dropped pin location',
                confirmed: true,
              }))
            }}
          />
        ) : (
          <MiniMap pins={pins} className="aspect-[4/3]" />
        )}

        {viewPhase === 'details' && (
          <div className="rounded-2xl border border-dashed bg-card/60 p-6 text-center text-sm text-muted-foreground">
            We look for online runners nearest to{' '}
            <strong className="text-foreground">{from.name}</strong>, where the
            job starts, with the right vehicle
            {service.needsVerifiedRunner
              ? ' and a verified background check'
              : ''}
            .
          </div>
        )}

        {viewPhase === 'matching' && (
          <div className="space-y-3" aria-live="polite" aria-busy>
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="flex animate-pulse items-center gap-3 rounded-2xl border bg-card p-4"
              >
                <div className="size-11 rounded-full bg-muted" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 w-1/3 rounded bg-muted" />
                  <div className="h-3 w-1/2 rounded bg-muted" />
                </div>
              </div>
            ))}
          </div>
        )}

        {viewPhase === 'matched' && (
          <div
            className="space-y-4 rounded-2xl border bg-card p-5"
            aria-live="polite"
          >
            <div>
              <p className="font-semibold">Tuma finds and assigns the runner</p>
              <p className="mt-1 text-sm text-muted-foreground">
                We’ll notify up to three nearby, verified and available runners.
                The first authenticated runner to accept gets the job; no admin
                needs to assign it.
              </p>
            </div>
            <div className="flex items-center justify-between border-t pt-4">
              <span className="text-sm text-muted-foreground">Runner fee</span>
              <span className="font-display text-xl font-bold">
                {formatKwacha(price.total)}
              </span>
            </div>
            <Button
              size="lg"
              className="w-full rounded-xl"
              onClick={() => void confirmRequest()}
              disabled={submitting}
            >
              {submitting ? <Loader2 className="animate-spin" /> : null}
              Confirm and request runner <ArrowRight />
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
function LocationCard({
  id,
  label,
  value,
  onChange,
  dot,
}: {
  id: 'pickup' | 'dropoff'
  label: string
  value: BookingLocation
  onChange: (update: (current: BookingLocation) => BookingLocation) => void
  dot: string
}) {
  return (
    <fieldset className="space-y-3 rounded-2xl border bg-card p-4">
      <legend className="sr-only">{label}</legend>
      <Label
        htmlFor={`${id}-area`}
        className="flex items-center gap-2 font-semibold"
      >
        <span className={cn('size-2.5 rounded-full', dot)} /> {label}
      </Label>
      <AreaSelect
        id={`${id}-area`}
        label="Town or area"
        value={value.areaId}
        onChange={(areaId) => {
          const area = areaById(areaId)!
          onChange((current) => ({
            ...current,
            areaId,
            label: area.name,
            lat: area.lat,
            lng: area.lng,
            confirmed: false,
          }))
        }}
        dot={dot}
      />
      <div className="space-y-1.5">
        <Label htmlFor={`${id}-address`}>Street, building or exact place</Label>
        <Input
          id={`${id}-address`}
          value={value.label}
          onChange={(event) =>
            onChange((current) => ({
              ...current,
              label: event.target.value,
              confirmed: false,
            }))
          }
          placeholder="e.g. Shop 4, Manda Hill Mall"
        />
      </div>
      <p
        className={cn(
          'text-xs font-medium',
          value.confirmed ? 'text-secondary' : 'text-muted-foreground',
        )}
      >
        {value.confirmed
          ? 'Map pin confirmed'
          : 'Confirm this spot with search or the map'}
      </p>
      <div className="space-y-1.5">
        <Label htmlFor={`${id}-landmark`}>Nearby landmark or directions</Label>
        <Input
          id={`${id}-landmark`}
          value={value.landmark}
          onChange={(event) =>
            onChange((current) => ({
              ...current,
              landmark: event.target.value,
            }))
          }
          placeholder="e.g. Gate opposite the fuel station"
        />
      </div>
      <LocationPhotos
        id={id}
        files={value.photos}
        onChange={(photos) => onChange((current) => ({ ...current, photos }))}
      />
    </fieldset>
  )
}

function LocationPhotos({
  id,
  files,
  onChange,
}: {
  id: string
  files: File[]
  onChange: (files: File[]) => void
}) {
  const previews = useMemo(
    () => files.map((file) => URL.createObjectURL(file)),
    [files],
  )
  useEffect(
    () => () => previews.forEach((url) => URL.revokeObjectURL(url)),
    [previews],
  )

  function addPhotos(list: FileList | null) {
    if (!list) return
    const added = Array.from(list).filter(
      (file) =>
        /^image\/(jpeg|png|webp)$/.test(file.type) &&
        file.size <= 5 * 1024 * 1024,
    )
    onChange([...files, ...added].slice(0, 4))
  }

  return (
    <div className="space-y-2">
      <Label
        htmlFor={`${id}-photos`}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-2 text-sm font-semibold hover:bg-muted"
      >
        <ImagePlus className="size-4" /> Add location photos
      </Label>
      <input
        id={`${id}-photos`}
        type="file"
        accept="image/*"
        multiple
        className="sr-only"
        onChange={(event) => {
          addPhotos(event.currentTarget.files)
          event.currentTarget.value = ''
        }}
      />
      <p className="text-xs text-muted-foreground">
        Up to 4 JPG, PNG or WebP images, 5 MB each. Photos are shared privately
        with the assigned runner.
      </p>
      {previews.length > 0 && (
        <ul
          className="flex flex-wrap gap-2"
          aria-label="Selected location photos"
        >
          {previews.map((url, index) => (
            <li key={`${files[index]?.name}-${index}`} className="relative">
              <img
                src={url}
                alt={`Location attachment ${index + 1}`}
                className="size-16 rounded-lg border object-cover"
              />
              <button
                type="button"
                aria-label={`Remove photo ${index + 1}`}
                onClick={() =>
                  onChange(files.filter((_, fileIndex) => fileIndex !== index))
                }
                className="absolute -right-1.5 -top-1.5 grid size-6 place-items-center rounded-full bg-foreground text-background shadow"
              >
                <X className="size-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function AreaSelect({
  id,
  label,
  value,
  onChange,
  dot,
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  dot: string
}) {
  const cities = [...new Set(areas.map((a) => a.city))]
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="flex items-center gap-2">
        <span className={cn('size-2.5 rounded-full', dot)} /> {label}
      </Label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 w-full rounded-xl border bg-card px-3 text-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        {cities.map((c) => (
          <optgroup key={c} label={c}>
            {areas
              .filter((a) => a.city === c)
              .map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
          </optgroup>
        ))}
      </select>
    </div>
  )
}

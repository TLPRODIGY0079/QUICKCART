import { useEffect, useState, type FormEvent } from 'react'
import type { RealtimeChannel } from '@supabase/supabase-js'
import { Loader2, MapPin, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { LiveRouteMap } from '@/components/tuma/live-route-map'
import type { PickableLocation } from '@/components/tuma/location-picker'
import { getRealtimeClient } from '@/lib/realtime'
import * as sb from '@/lib/sb'

interface JobMessage {
  id: number
  job_id: string
  sender_id: string
  body: string
  created_at: string
}
interface JobEvent {
  id: number
  kind: string
  created_at: string
}
interface JobPoint {
  lat: number
  lng: number
  updated_at: string
}
interface JobLocation extends PickableLocation {
  id: 'pickup' | 'dropoff'
}
function parsePoint(value: unknown): { lat: number; lng: number } | null {
  if (typeof value === 'object' && value !== null && 'coordinates' in value) {
    const coordinates = (value as { coordinates?: unknown }).coordinates
    if (
      Array.isArray(coordinates) &&
      typeof coordinates[0] === 'number' &&
      typeof coordinates[1] === 'number'
    ) {
      return { lng: coordinates[0], lat: coordinates[1] }
    }
  }
  if (typeof value !== 'string') return null
  const normalized = value.replace(/^SRID=\d+;/i, '')
  const numbers = normalized.match(/-?\d+(?:\.\d+)?/g)?.map(Number)
  return numbers && numbers.length >= 2
    ? { lng: numbers.at(-2)!, lat: numbers.at(-1)! }
    : null
}
const statuses: Record<string, string> = {
  requested: 'No runner was available when this request was sent',
  offer_pending: 'Nearby runners have been notified',
  assigned: 'A runner accepted and is heading to pickup',
  at_pickup: 'Runner is at the pickup location',
  in_progress: 'Your delivery is on the way',
  completed: 'Delivery completed',
  cancelled: 'Request cancelled',
}

export function JobLive({
  jobId,
  userId,
  status: initialStatus,
  audience = 'client',
}: {
  jobId: string
  userId: string
  status: string
  audience?: 'client' | 'runner'
}) {
  const [status, setStatus] = useState(initialStatus)
  const [pickup, setPickup] = useState<JobLocation | null>(null)
  const [dropoff, setDropoff] = useState<JobLocation | null>(null)
  const [messages, setMessages] = useState<JobMessage[]>([])
  const [events, setEvents] = useState<JobEvent[]>([])
  const [runnerPoint, setRunnerPoint] = useState<JobPoint | null>(null)
  const [draft, setDraft] = useState('')
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let disposed = false
    let updateChannel: RealtimeChannel | undefined
    let chatChannel: RealtimeChannel | undefined

    async function loadSnapshot() {
      const [jobRows, eventRows, messageRows, trackingRows] = await Promise.all(
        [
          sb.select<{
            status: string
            pickup_label: string
            pickup_location: string
            dropoff_label: string
            dropoff_location: string
          }>(
            `jobs?select=status,pickup_label,pickup_location,dropoff_label,dropoff_location&id=eq.${encodeURIComponent(jobId)}&limit=1`,
          ),
          sb.select<JobEvent>(
            `job_events?select=id,kind,created_at&job_id=eq.${encodeURIComponent(jobId)}&order=created_at.asc&limit=40`,
          ),
          sb.select<JobMessage>(
            `job_messages?select=id,job_id,sender_id,body,created_at&job_id=eq.${encodeURIComponent(jobId)}&order=created_at.asc&limit=100`,
          ),
          sb.select<{ location: string; updated_at: string }>(
            `job_tracking?select=location,updated_at&job_id=eq.${encodeURIComponent(jobId)}&limit=1`,
          ),
        ],
      )
      if (disposed) return
      if (jobRows[0]) {
        setStatus(jobRows[0].status)
        const pickupPoint = parsePoint(jobRows[0].pickup_location)
        const dropoffPoint = parsePoint(jobRows[0].dropoff_location)
        if (pickupPoint)
          setPickup({
            id: 'pickup',
            label: jobRows[0].pickup_label,
            ...pickupPoint,
          })
        if (dropoffPoint)
          setDropoff({
            id: 'dropoff',
            label: jobRows[0].dropoff_label,
            ...dropoffPoint,
          })
      }
      setEvents(eventRows)
      setMessages(messageRows)
      const trackPoint = parsePoint(trackingRows[0]?.location)
      if (trackPoint)
        setRunnerPoint({
          ...trackPoint,
          updated_at: trackingRows[0]!.updated_at,
        })
      setLoading(false)
    }

    async function connect() {
      try {
        await loadSnapshot()
        if (disposed) return
        const client = await getRealtimeClient()
        if (disposed) return
        updateChannel = client
          .channel(`job:${jobId}:updates`, { config: { private: true } })
          .on('broadcast', { event: 'job_event' }, async (message) => {
            const event = message.payload as JobEvent
            setEvents((previous) =>
              previous.some((item) => item.id === event.id)
                ? previous
                : [...previous, event],
            )
            await loadSnapshot()
          })
          .on('broadcast', { event: 'runner_location' }, (message) => {
            setRunnerPoint(message.payload as JobPoint)
          })
          .subscribe((state) => {
            if (state === 'SUBSCRIBED') void loadSnapshot()
          })
        chatChannel = client
          .channel(`job:${jobId}:chat`, { config: { private: true } })
          .on('broadcast', { event: 'message' }, (message) => {
            const next = message.payload as JobMessage
            setMessages((previous) =>
              previous.some((item) => item.id === next.id)
                ? previous
                : [...previous, next],
            )
          })
          .subscribe((state) => {
            if (state === 'SUBSCRIBED') void loadSnapshot()
          })
      } catch (cause) {
        if (!disposed) {
          setError(
            cause instanceof Error
              ? cause.message
              : 'Could not connect to this job.',
          )
          setLoading(false)
        }
      }
    }
    void connect()
    return () => {
      disposed = true
      if (updateChannel) void updateChannel.unsubscribe()
      if (chatChannel) void chatChannel.unsubscribe()
    }
  }, [jobId])

  async function sendMessage(event: FormEvent) {
    event.preventDefault()
    const body = draft.trim()
    if (!body || sending) return
    setSending(true)
    setError('')
    try {
      await sb.insert('job_messages', {
        job_id: jobId,
        sender_id: userId,
        body,
      })
      setDraft('')
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : 'Message could not be sent.',
      )
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="space-y-5">
      <section className="rounded-2xl border bg-card p-4" aria-live="polite">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">
          Request status
        </p>
        <p className="mt-1 font-semibold">
          {statuses[status] ?? 'Request update'}
        </p>
        {loading && (
          <p className="mt-2 inline-flex items-center gap-2 text-xs text-muted-foreground">
            <Loader2 className="size-3 animate-spin" /> Connecting to live
            updates…
          </p>
        )}
        {!loading && status === 'requested' && (
          <p className="mt-2 text-sm text-muted-foreground">
            Please try again later. This request is saved, and you can return to
            its details from this link.
          </p>
        )}
        {runnerPoint && (
          <p className="mt-2 inline-flex items-center gap-1 text-xs text-secondary">
            <MapPin className="size-3.5" /> Live location updated{' '}
            {new Date(runnerPoint.updated_at).toLocaleTimeString()}
          </p>
        )}
      </section>

      {pickup && dropoff && (
        <LiveRouteMap
          pickup={pickup}
          dropoff={dropoff}
          runner={runnerPoint}
          status={status}
        />
      )}

      <section className="rounded-2xl border bg-card p-4">
        <h2 className="font-semibold">
          Chat with your {audience === 'client' ? 'runner' : 'client'}
        </h2>
        <div
          className="mt-3 max-h-72 space-y-2 overflow-y-auto"
          aria-live="polite"
        >
          {messages.length === 0 && (
            <p className="text-sm text-muted-foreground">
              Messages will appear here when a runner accepts.
            </p>
          )}
          {messages.map((message) => (
            <div
              key={message.id}
              className={`max-w-[88%] rounded-2xl px-3 py-2 text-sm ${message.sender_id === userId ? 'ml-auto bg-secondary text-secondary-foreground' : 'bg-muted'}`}
            >
              <p className="mb-1 text-[10px] font-semibold opacity-70">
                {message.sender_id === userId
                  ? 'You'
                  : audience === 'client'
                    ? 'Runner'
                    : 'Client'}
              </p>
              <p className="whitespace-pre-wrap break-words">{message.body}</p>
              <time className="mt-1 block text-right text-[10px] opacity-60">
                {new Date(message.created_at).toLocaleTimeString()}
              </time>
            </div>
          ))}
        </div>
        <form onSubmit={sendMessage} className="mt-3 flex gap-2">
          <Input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            maxLength={2000}
            placeholder="Write a message"
            aria-label="Message your runner"
            disabled={
              !['assigned', 'at_pickup', 'in_progress'].includes(status)
            }
          />
          <Button
            type="submit"
            size="icon"
            aria-label="Send message"
            disabled={
              sending ||
              !draft.trim() ||
              !['assigned', 'at_pickup', 'in_progress'].includes(status)
            }
          >
            {sending ? <Loader2 className="animate-spin" /> : <Send />}
          </Button>
        </form>
      </section>
      {error && (
        <p role="status" className="text-sm text-destructive">
          {error}
        </p>
      )}
      {events.length > 0 && (
        <p className="text-xs text-muted-foreground">
          Live updates are backed by saved job events, so reconnecting restores
          the timeline.
        </p>
      )}
    </div>
  )
}

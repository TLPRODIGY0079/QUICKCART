import { useEffect, useRef, useState } from 'react'
import type { RealtimeChannel } from '@supabase/supabase-js'
import { QRCodeSVG } from 'qrcode.react'
import { ArrowRight, Bell, Loader2, MapPin, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { JobLive } from '@/components/tuma/job-live'
import { getRealtimeClient } from '@/lib/realtime'
import { useAuth } from '@/lib/auth'
import * as sb from '@/lib/sb'

interface JobSummary {
  id: string
  service_id: string
  pickup_label: string
  pickup_landmark: string
  dropoff_label: string
  dropoff_landmark: string
  notes: string
  price_zmw: number
  status: string
}
interface RunnerOffer {
  id: string
  job_id: string
  expires_at: string
  jobs: JobSummary
}
interface ActiveJob extends JobSummary {
  runner_id: string
}
const serviceNames: Record<string, string> = {
  shopping: 'Shop & deliver',
  parcel: 'Parcel',
  school: 'School pickup',
  airport: 'Airport pickup',
  'car-service': 'Car service',
  errand: 'Errand',
}
const transitions: Record<string, { next: string; label: string }> = {
  assigned: { next: 'at_pickup', label: 'Arrived at pickup' },
  at_pickup: { next: 'in_progress', label: 'Start delivery' },
  in_progress: { next: 'completed', label: 'Mark delivered' },
}

export function RunnerInbox() {
  const { user } = useAuth()
  const userId = user?.id
  const [role, setRole] = useState<string | null>(null)
  const [online, setOnline] = useState(false)
  const [offers, setOffers] = useState<RunnerOffer[]>([])
  const [activeJob, setActiveJob] = useState<ActiveJob | null>(null)
  const [qrUrl, setQrUrl] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const activeJobId = activeJob?.id
  const lastLocationSentAt = useRef(0)

  useEffect(() => {
    let stopped = false
    let channel: RealtimeChannel | undefined
    async function refresh() {
      if (!userId || !sb.supabaseConfigured) return
      try {
        const [profiles, runnerRows, offerRows, jobs] = await Promise.all([
          sb.select<{ role: string; runner_status: string }>(
            `profiles?select=role,runner_status&id=eq.${encodeURIComponent(userId)}&limit=1`,
          ),
          sb.select<{ is_online: boolean }>(
            `runner_profiles?select=is_online&user_id=eq.${encodeURIComponent(userId)}&limit=1`,
          ),
          sb.select<RunnerOffer>(
            `job_offers?select=id,job_id,expires_at,jobs(id,service_id,pickup_label,pickup_landmark,dropoff_label,dropoff_landmark,notes,price_zmw,status)&runner_id=eq.${encodeURIComponent(userId)}&status=eq.pending&expires_at=gt.${encodeURIComponent(new Date().toISOString())}&order=created_at.desc&limit=10`,
          ),
          sb.select<ActiveJob>(
            `jobs?select=id,runner_id,service_id,pickup_label,pickup_landmark,dropoff_label,dropoff_landmark,notes,price_zmw,status&runner_id=eq.${encodeURIComponent(userId)}&status=in.(assigned,at_pickup,in_progress)&limit=1`,
          ),
        ])
        if (stopped) return
        setRole(
          profiles[0]?.role === 'runner'
            ? profiles[0].runner_status
            : 'not_runner',
        )
        setOnline(runnerRows[0]?.is_online ?? false)
        setOffers(offerRows)
        setActiveJob(jobs[0] ?? null)
      } catch (cause) {
        if (!stopped)
          setError(
            cause instanceof Error
              ? cause.message
              : 'Could not load runner updates.',
          )
      }
    }
    async function subscribe() {
      await refresh()
      if (!userId || !sb.supabaseConfigured || stopped) return
      try {
        const client = await getRealtimeClient()
        if (stopped) return
        channel = client
          .channel(`user:${userId}:notifications`, {
            config: { private: true },
          })
          .on('broadcast', { event: 'notification' }, () => void refresh())
          .subscribe((state) => {
            if (state === 'SUBSCRIBED') void refresh()
          })
      } catch (cause) {
        if (!stopped)
          setError(
            cause instanceof Error
              ? cause.message
              : 'Live notifications could not connect.',
          )
      }
    }
    void subscribe()
    return () => {
      stopped = true
      if (channel) void channel.unsubscribe()
    }
  }, [userId])

  useEffect(() => {
    if (!activeJobId) return
    let disposed = false
    sb.rpc<{ runner_qr_token: string }>('runner_issue_job_qr', {
      p_job_id: activeJobId,
    })
      .then(({ runner_qr_token }) => {
        if (!disposed)
          setQrUrl(`${window.location.origin}/verify/${runner_qr_token}`)
      })
      .catch((cause) => {
        if (!disposed)
          setError(
            cause instanceof Error
              ? cause.message
              : 'The verification QR could not be refreshed.',
          )
      })
    if (!navigator.geolocation)
      return () => {
        disposed = true
      }
    lastLocationSentAt.current = 0
    const watch = navigator.geolocation.watchPosition(
      ({ coords }) => {
        if (Date.now() - lastLocationSentAt.current < 15000) return
        lastLocationSentAt.current = Date.now()
        void sb
          .rpc('runner_update_location', {
            p_lat: coords.latitude,
            p_lng: coords.longitude,
            p_bearing: coords.heading,
            p_accuracy_m: coords.accuracy,
          })
          .catch((cause) =>
            setError(
              cause instanceof Error
                ? cause.message
                : 'Location update failed.',
            ),
          )
      },
      () =>
        setError(
          'Allow location access while delivering so the client can follow your route.',
        ),
      { enableHighAccuracy: true, maximumAge: 3000, timeout: 10000 },
    )
    return () => {
      disposed = true
      navigator.geolocation.clearWatch(watch)
    }
  }, [activeJobId])

  async function setAvailability(next: boolean) {
    if (!user) return
    setBusy(true)
    setError('')
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          await sb.rpc('runner_set_online_with_location', {
            p_is_online: next,
            p_lat: coords.latitude,
            p_lng: coords.longitude,
          })
          setOnline(next)
        } catch (cause) {
          setError(
            cause instanceof Error
              ? cause.message
              : 'Availability could not be changed.',
          )
        } finally {
          setBusy(false)
        }
      },
      () => {
        setError('Allow location access to go online and receive nearby jobs.')
        setBusy(false)
      },
      { enableHighAccuracy: true, timeout: 10000 },
    )
  }

  async function accept(offer: RunnerOffer) {
    setBusy(true)
    setError('')
    try {
      const result = await sb.rpc<{ job_id: string; runner_qr_token: string }>(
        'accept_job_offer',
        { p_offer_id: offer.id },
      )
      const url = `${window.location.origin}/verify/${result.runner_qr_token}`
      setQrUrl(url)
      setOffers((current) => current.filter((item) => item.id !== offer.id))
      setActiveJob({ ...offer.jobs, runner_id: user!.id, status: 'assigned' })
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : 'Another runner may have accepted this job.',
      )
      setOffers((current) => current.filter((item) => item.id !== offer.id))
    } finally {
      setBusy(false)
    }
  }

  async function advanceJob() {
    if (!activeJob) return
    const transition = transitions[activeJob.status]
    if (!transition) return
    setBusy(true)
    setError('')
    try {
      await sb.rpc('runner_set_job_status', {
        p_job_id: activeJob.id,
        p_status: transition.next,
      })
      if (transition.next === 'completed') {
        setActiveJob(null)
        setQrUrl('')
      } else {
        setActiveJob((current) =>
          current ? { ...current, status: transition.next } : current,
        )
      }
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : 'The job update could not be saved.',
      )
    } finally {
      setBusy(false)
    }
  }

  if (!user || !sb.supabaseConfigured) {
    return (
      <div className="mb-8 rounded-2xl border bg-card p-5">
        <h2 className="font-semibold">Runner notifications</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Sign in with a verified runner account to receive private job offers,
          chat messages and delivery updates.
        </p>
      </div>
    )
  }
  if (role === 'not_runner') return null

  return (
    <section
      className="mb-8 space-y-4 rounded-3xl border bg-card p-5"
      aria-label="Live runner inbox"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 font-display text-xl font-bold">
            <Bell className="size-5 text-primary" /> Live job inbox
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Private, saved offers and in-app notifications.
          </p>
        </div>
        {role === 'active' ? (
          <Button
            variant={online ? 'secondary' : 'outline'}
            disabled={busy}
            onClick={() => void setAvailability(!online)}
          >
            {busy ? <Loader2 className="animate-spin" /> : null}
            {online ? 'Go offline' : 'Go online'}
          </Button>
        ) : (
          <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold">
            Verification pending
          </span>
        )}
      </div>

      {role !== 'active' && (
        <p className="rounded-xl bg-muted p-3 text-sm">
          Runner accounts receive offers after verification. Your role is saved
          by Tuma; runner eligibility is controlled separately.
        </p>
      )}

      {activeJob && (
        <article className="rounded-2xl border border-secondary/40 bg-secondary/5 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-secondary">
            Active job ·{' '}
            {serviceNames[activeJob.service_id] ?? activeJob.service_id}
          </p>
          <p className="mt-1 font-semibold">
            {activeJob.pickup_label} <ArrowRight className="inline size-3" />{' '}
            {activeJob.dropoff_label}
          </p>
          {activeJob.pickup_landmark && (
            <p className="mt-1 text-sm text-muted-foreground">
              Pickup: {activeJob.pickup_landmark}
            </p>
          )}
          {activeJob.notes && <p className="mt-2 text-sm">{activeJob.notes}</p>}
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="size-3.5" /> Live location sharing is on
            </span>
            {transitions[activeJob.status] && (
              <Button
                size="sm"
                disabled={busy}
                onClick={() => void advanceJob()}
              >
                {transitions[activeJob.status].label}
              </Button>
            )}
          </div>
          {qrUrl && (
            <div className="mt-4 flex flex-wrap items-center gap-4 rounded-xl bg-background p-3">
              <QRCodeSVG value={qrUrl} size={132} level="M" includeMargin />
              <div className="max-w-xs">
                <p className="flex items-center gap-1 font-semibold">
                  <ShieldCheck className="size-4 text-secondary" /> Tuma job
                  verification
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Show this QR at pickup or hand-off. It opens a Tuma check that
                  verifies this active job without revealing the client’s
                  details.
                </p>
              </div>
            </div>
          )}
          {user && (
            <div className="mt-5">
              <JobLive
                jobId={activeJob.id}
                userId={user.id}
                status={activeJob.status}
                audience="runner"
              />
            </div>
          )}
        </article>
      )}

      {offers.length === 0 && !activeJob && (
        <p className="rounded-xl border border-dashed p-5 text-center text-sm text-muted-foreground">
          {role === 'active' && online
            ? 'You’re online. New nearby requests will appear here.'
            : 'No active runner offers.'}
        </p>
      )}
      {offers.map((offer) => (
        <article
          key={offer.id}
          className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-4"
        >
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">
              {serviceNames[offer.jobs.service_id] ?? offer.jobs.service_id} ·
              expires {new Date(offer.expires_at).toLocaleTimeString()}
            </p>
            <p className="mt-1 font-semibold">
              {offer.jobs.pickup_label} <ArrowRight className="inline size-3" />{' '}
              {offer.jobs.dropoff_label}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {offer.jobs.pickup_landmark}
              {offer.jobs.notes ? ` · ${offer.jobs.notes}` : ''}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-display text-lg font-bold">
              K{offer.jobs.price_zmw}
            </span>
            <Button
              size="sm"
              disabled={busy || role !== 'active'}
              onClick={() => void accept(offer)}
            >
              Accept job
            </Button>
          </div>
        </article>
      ))}
      {error && (
        <p role="status" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </section>
  )
}

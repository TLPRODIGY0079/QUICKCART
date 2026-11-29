import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { BadgeCheck, Loader2, ShieldAlert } from 'lucide-react'
import * as sb from '@/lib/sb'

export const Route = createFileRoute('/verify/$token')({
  head: () => ({ meta: [{ title: 'Verify Tuma runner · Tuma' }] }),
  component: VerifyRunnerPage,
})

function VerifyRunnerPage() {
  const { token } = Route.useParams()
  const [state, setState] = useState<'loading' | 'valid' | 'invalid'>('loading')
  const [service, setService] = useState('')

  useEffect(() => {
    let disposed = false
    sb.rpc<{ valid: boolean; service_id?: string }>('verify_runner_qr', {
      p_token: token,
    })
      .then((result) => {
        if (disposed) return
        setState(result.valid ? 'valid' : 'invalid')
        setService(result.service_id ?? '')
      })
      .catch(() => {
        if (!disposed) setState('invalid')
      })
    return () => {
      disposed = true
    }
  }, [token])

  return (
    <main className="mx-auto grid min-h-[60vh] max-w-lg place-items-center px-4 py-12">
      <section
        className="w-full rounded-3xl border bg-card p-8 text-center shadow-sm"
        aria-live="polite"
      >
        {state === 'loading' ? (
          <Loader2 className="mx-auto size-10 animate-spin text-primary" />
        ) : state === 'valid' ? (
          <BadgeCheck className="mx-auto size-12 text-secondary" />
        ) : (
          <ShieldAlert className="mx-auto size-12 text-destructive" />
        )}
        <h1 className="mt-4 font-display text-2xl font-bold">
          {state === 'loading'
            ? 'Checking Tuma runner…'
            : state === 'valid'
              ? 'Verified active Tuma job'
              : 'Code expired or invalid'}
        </h1>
        {state === 'valid' ? (
          <p className="mt-2 text-muted-foreground">
            The QR code belongs to a runner assigned to an active{' '}
            {service || 'Tuma'} job. Check the customer’s app before handing
            over a parcel or person.
          </p>
        ) : state === 'invalid' ? (
          <p className="mt-2 text-muted-foreground">
            Ask the customer to open their Tuma request and verify the runner in
            the app.
          </p>
        ) : (
          <p className="mt-2 text-sm text-muted-foreground">
            This check shows no client contact details.
          </p>
        )}
        <p className="mt-6 text-xs text-muted-foreground">
          Tuma Zambia · Never hand over a parcel or passenger based only on a
          screenshot.
        </p>
      </section>
    </main>
  )
}

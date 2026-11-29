import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { MiniMap } from '@/components/tuma/mini-map'
import { RunnerInbox } from '@/components/tuma/runner-inbox'
import { areas } from '@/data/fixtures'

export const Route = createFileRoute('/runners')({
  head: () => ({ meta: [{ title: 'Runner jobs · Tuma' }] }),
  component: RunnersPage,
})

function RunnersPage() {
  const center = areas.find((area) => area.id === 'cairo-road')!
  return (
    <div className="mx-auto max-w-content px-4 py-10 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.65fr)]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Runner app</p>
          <h1 className="mt-1 font-display text-4xl font-bold sm:text-5xl">Jobs near you</h1>
          <p className="mt-2 max-w-lg text-muted-foreground">Go online to receive private offers matched to your service, vehicle, verification and current location.</p>
          <div className="mt-7"><RunnerInbox /></div>
        </div>
        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <MiniMap pins={[{ id: 'lusaka', lat: center.lat, lng: center.lng, label: center.name, kind: 'me' }]} route={false} className="aspect-square" />
          <div className="rounded-3xl bg-secondary p-6 text-secondary-foreground">
            <h2 className="font-display text-xl font-bold">Join the runner network</h2>
            <p className="mt-1 text-sm opacity-85">Create a runner account, add your vehicle and service areas, then complete verification before receiving offers.</p>
            <Button asChild variant="outline" className="mt-4 rounded-full border-transparent bg-background text-foreground">
              <Link to="/login">Sign in or create an account <ArrowRight /></Link>
            </Button>
            <p className="mt-3 flex items-start gap-2 text-xs opacity-80"><MapPin className="mt-0.5 size-3.5 shrink-0" />Location is shared only while you are online for an active request.</p>
          </div>
        </aside>
      </div>
    </div>
  )
}

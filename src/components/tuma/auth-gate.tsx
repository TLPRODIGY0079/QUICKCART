import { useEffect, type ReactNode } from 'react'
import { useNavigate, useRouterState } from '@tanstack/react-router'
import { useAuth } from '@/lib/auth'
import { Logo } from './logo'
import { SiteHeader } from './site-header'
import { SiteFooter } from './site-footer'

const RETURN_TO_KEY = 'tuma.auth.returnTo'

function Splash() {
  return (
    <div className="grid min-h-dvh place-items-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <Logo />
        <span className="size-6 animate-spin rounded-full border-2 border-muted border-t-primary motion-reduce:animate-none" role="status" aria-label="Loading" />
      </div>
    </div>
  )
}

/**
 * Require authentication for app routes while preserving the requested path,
 * query string and hash across the login flow.
 */
export function AuthGate({ children }: { children: ReactNode }) {
  const { ready, user } = useAuth()
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const navigate = useNavigate()
  const onLogin = pathname === '/login'

  useEffect(() => {
    if (!ready) return
    if (!user && !onLogin) {
      const requestedUrl = window.location.pathname + window.location.search + window.location.hash
      if (requestedUrl.startsWith('/') && !requestedUrl.startsWith('//')) {
        window.sessionStorage.setItem(RETURN_TO_KEY, requestedUrl)
      }
      void navigate({ to: '/login', replace: true })
      return
    }

    if (user && onLogin) {
      const returnTo = window.sessionStorage.getItem(RETURN_TO_KEY)
      window.sessionStorage.removeItem(RETURN_TO_KEY)
      const safeReturnTo = returnTo && returnTo.startsWith('/') && !returnTo.startsWith('//') && !returnTo.startsWith('/login')
        ? returnTo
        : '/'
      window.location.replace(safeReturnTo)
    }
  }, [ready, user, onLogin, navigate])

  if (!ready || (!user && !onLogin) || (user && onLogin)) return <Splash />
  if (onLogin) return <>{children}</>
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </>
  )
}

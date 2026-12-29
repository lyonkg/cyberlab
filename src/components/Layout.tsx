import {
  BookOpen,
  Compass,
  Heart,
  Laptop,
  Lock,
  Menu,
  Shield,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { PRICE_LABEL } from '../config/pricing'
import { useProgress } from '../hooks/useProgress'
import { FullscreenButton } from './FullscreenButton'
import { PaywallBanner } from './PaywallBanner'
import { FooterSponsors } from './Sponsors'

const nav = [
  { to: '/', label: 'Accueil', icon: BookOpen },
  { to: '/diagnostic', label: 'Diagnostic', icon: Compass },
  { to: '/modules/digital-literacy', label: 'Aperçu Module 1', icon: Laptop },
  { to: '/sponsors', label: 'Sponsors', icon: Heart },
  { to: '/login', label: `Accès complet (${PRICE_LABEL})`, icon: Lock },
]

export function Layout() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const { visit } = useProgress()

  useEffect(() => {
    visit(location.pathname)
    setOpen(false)
  }, [location.pathname]) // eslint-disable-line react-hooks/exhaustive-deps

  const showBanner = location.pathname !== '/login'

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 glass border-b border-slate-700/60">
        <div className="mx-auto max-w-6xl px-4 h-14 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400/15 text-cyan-300">
              <Shield className="h-5 w-5" />
            </span>
            <span>
              Cyber<span className="text-cyan-300">Lab</span>
            </span>
            <span className="hidden sm:inline-block rounded-full border border-amber-400/40 bg-amber-400/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-300">
              Aperçu
            </span>
          </Link>

          <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-1">
            {nav.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  'px-2.5 py-1.5 rounded-lg text-sm whitespace-nowrap flex items-center gap-1.5 transition ' +
                  (isActive
                    ? 'bg-cyan-400/15 text-cyan-200'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white')
                }
              >
                <Icon className="hidden lg:block h-4 w-4" aria-hidden="true" />
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <FullscreenButton />
            <button
              type="button"
              className="md:hidden p-2 rounded-lg hover:bg-slate-800"
              onClick={() => setOpen((v) => !v)}
              aria-label="Ouvrir ou fermer le menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <nav aria-label="Navigation mobile" className="md:hidden border-t border-slate-700/60 px-4 py-3 space-y-1">
            {nav.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  'flex items-center gap-2 px-3 py-2 rounded-lg text-sm ' +
                  (isActive ? 'bg-cyan-400/15 text-cyan-200' : 'text-slate-300')
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-6">
        {showBanner && <PaywallBanner />}
        <Outlet />
      </main>

      <footer className="border-t border-slate-800/80 px-4 py-4 text-center text-xs text-slate-400 space-y-2">
        <FooterSponsors />
        <p>
          CyberLab — environnements simulés uniquement. N’attaquez jamais un système qui ne vous appartient pas ou sans autorisation explicite.
        </p>
        <p>
          <Link to="/sponsors" className="rounded text-cyan-300 underline underline-offset-2 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300">
            Sponsors — soutenir CyberLab
          </Link>
        </p>
      </footer>
    </div>
  )
}

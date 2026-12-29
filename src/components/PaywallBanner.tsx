import { Lock, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { LICENSE_TYPE_LABEL, PRICE_LABEL } from '../config/pricing'

export function PaywallBanner() {
  return (
    <div
      data-testid="paywall-banner"
      className="mb-6 rounded-2xl border border-amber-400/40 bg-gradient-to-r from-amber-950/50 via-slate-900/90 to-cyan-950/50 px-4 py-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
    >
      <div className="flex items-start gap-2.5">
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-400/15 text-amber-300 mt-0.5">
          <Lock className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="text-sm">
          <p className="font-semibold text-white">
            Version d’aperçu gratuite · Contenu complet payant ({PRICE_LABEL} — {LICENSE_TYPE_LABEL})
          </p>
          <p className="text-xs text-slate-300 mt-0.5">
            Testez gratuitement le diagnostic initial et l’aperçu du module 1. Les 13 modules complets, 46 leçons, 24 labs, 13 quiz, mode Mentor et certificats nécessitent une licence.
          </p>
        </div>
      </div>
      <Link
        to="/login"
        className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-amber-300 transition"
      >
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        Débloquer ({PRICE_LABEL})
      </Link>
    </div>
  )
}

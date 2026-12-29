import { CheckCircle2, Compass, Laptop, Lock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { LICENSE_TYPE_LABEL, PRICE_LABEL } from '../config/pricing'

interface PaywallGateProps {
  title: string
  description?: string
}

const INCLUDED_ITEMS = [
  '13 modules progressifs du Niveau 1 (Débutant) au Niveau 5 (Expert)',
  '46 leçons illustrées et 13 quiz complets avec correction immédiate',
  '24 labs interactifs simulés sans infrastructure payante',
  'Parcours guidé, mode Mentor personnalisé, XP, badges et certificats',
]

export function PaywallGate({ title, description }: PaywallGateProps) {
  return (
    <section
      data-testid="paywall-gate"
      className="glass rounded-3xl border border-amber-400/30 p-6 sm:p-8 max-w-2xl mx-auto space-y-6"
    >
      <div className="flex items-start gap-3">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-300">
          <Lock className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
            Accès payant — ouverture prochaine
          </p>
          <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">{title}</h2>
          {description && <p className="text-sm text-slate-300 mt-1.5">{description}</p>}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-700/70 bg-slate-900/70 p-5 space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-sm font-medium text-slate-200">Licence complète CyberLab</span>
          <div className="text-right">
            <span className="text-2xl font-bold text-amber-300">{PRICE_LABEL}</span>
            <span className="ml-2 text-xs text-slate-400">{LICENSE_TYPE_LABEL}</span>
          </div>
        </div>
        <ul className="space-y-2 text-sm text-slate-300">
          {INCLUDED_ITEMS.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/30 px-4 py-3 text-xs text-cyan-100">
        L’authentification et le paiement sécurisé (Stripe, paiement unique) sont en cours d’activation. En attendant l’ouverture, profitez librement de la version d’aperçu gratuite ci-dessous.
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          to="/diagnostic"
          className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-300 transition"
        >
          <Compass className="h-4 w-4" aria-hidden="true" />
          Passer le diagnostic gratuit
        </Link>
        <Link
          to="/modules/digital-literacy"
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-600 px-4 py-2.5 text-sm text-slate-200 hover:bg-slate-800 transition"
        >
          <Laptop className="h-4 w-4" aria-hidden="true" />
          Aperçu gratuit du module 1
        </Link>
      </div>
    </section>
  )
}

import {
  ArrowRight,
  Compass,
  Laptop,
  Lock,
  Sparkles,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { SponsorsBanner } from '../components/Sponsors'
import { LICENSE_TYPE_LABEL, PRICE_LABEL } from '../config/pricing'
import { LEVEL_SUMMARIES, PROGRAM_STATS, TEASER_MODULE } from '../data/teaser'
import { useProgress } from '../hooks/useProgress'

export function HomePage() {
  const { progress } = useProgress()

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-3xl border border-slate-700/60 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/40 p-8 sm:p-10">
        <div className="relative z-10 max-w-2xl">
          <p className="text-cyan-300 text-sm font-medium mb-2">
            Académie interactive de cybersécurité · Du zéro absolu à l’expert
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Apprenez la cybersécurité étape par étape, en pratiquant sans danger
          </h1>
          <p className="mt-4 text-slate-300 leading-relaxed">
            {PROGRAM_STATS.levels} niveaux progressifs, {PROGRAM_STATS.modules} modules guidés,{' '}
            {PROGRAM_STATS.lessons} leçons, {PROGRAM_STATS.labs} labs interactifs, diagnostic initial, mode Mentor,
            XP, badges et certificats — tout tourne dans le navigateur.
          </p>
          <p className="mt-2 text-sm text-amber-300 font-medium">
            Version d’aperçu gratuite ici · Accès complet : {PRICE_LABEL} ({LICENSE_TYPE_LABEL}).
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/diagnostic"
              className="px-4 py-2.5 rounded-xl bg-cyan-400 text-slate-950 font-semibold text-sm hover:bg-cyan-300 flex items-center gap-1.5"
            >
              <Compass className="h-4 w-4" />
              {progress.diagnostic ? 'Revoir mon diagnostic' : 'Passer le diagnostic gratuit'}
            </Link>
            <Link
              to={TEASER_MODULE.path}
              className="px-4 py-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-sm text-emerald-200 hover:bg-emerald-500/20 flex items-center gap-1.5"
            >
              <Laptop className="h-4 w-4" /> Essayer l’aperçu du module 1
            </Link>
            <Link
              to="/login"
              className="px-4 py-2.5 rounded-xl border border-amber-400/50 bg-amber-400/10 text-sm text-amber-200 hover:bg-amber-400/20 flex items-center gap-1.5"
            >
              <Sparkles className="h-4 w-4" /> Accès complet ({PRICE_LABEL})
            </Link>
          </div>
        </div>
      </section>

      <section className="glass rounded-2xl p-6 border border-emerald-500/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="inline-block rounded-full bg-emerald-500/15 border border-emerald-500/40 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
            Aperçu gratuit disponible
          </span>
          <h2 className="text-lg font-bold text-white">Module 1 — {TEASER_MODULE.title}</h2>
          <p className="text-sm text-slate-300 max-w-2xl">
            {TEASER_MODULE.description} Découvrez gratuitement les {TEASER_MODULE.lessons.length} premières leçons et le
            lab interactif d’hygiène numérique.
          </p>
        </div>
        <Link
          to={TEASER_MODULE.path}
          className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-300 transition"
        >
          Ouvrir l’aperçu <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-white">
              Programme complet ({PROGRAM_STATS.levels} niveaux · {PROGRAM_STATS.modules} modules)
            </h2>
            <p className="text-sm text-slate-400">
              Le parcours complet, ses {PROGRAM_STATS.lessons} leçons, {PROGRAM_STATS.labs} labs et{' '}
              {PROGRAM_STATS.quizzes} quiz sont inclus dans la licence CyberLab.
            </p>
          </div>
          <Link to="/login" className="text-sm text-amber-300 hover:text-amber-200 inline-flex items-center gap-1">
            Débloquer tout pour {PRICE_LABEL} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {LEVEL_SUMMARIES.map((lvl) => (
            <Link
              key={lvl.level}
              to={lvl.hasFreePreview ? TEASER_MODULE.path : '/login'}
              className={
                'glass rounded-2xl p-5 flex flex-col justify-between gap-4 border transition ' +
                (lvl.hasFreePreview
                  ? 'border-emerald-500/40 hover:border-emerald-400'
                  : 'border-slate-700/60 hover:border-amber-400/40 opacity-90')
              }
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    Niveau {lvl.level}
                  </span>
                  {lvl.hasFreePreview ? (
                    <span className="rounded-full bg-emerald-500/15 border border-emerald-500/40 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                      Aperçu gratuit
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 border border-amber-500/30 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
                      <Lock className="h-3 w-3" aria-hidden="true" /> Licence {PRICE_LABEL}
                    </span>
                  )}
                </div>
                <h3 className="text-base font-semibold text-white">{lvl.title}</h3>
                <p className="text-xs font-medium text-slate-300">{lvl.subtitle}</p>
                <p className="text-xs text-slate-400 leading-relaxed">{lvl.description}</p>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
                <span>
                  {lvl.moduleCount} module{lvl.moduleCount > 1 ? 's' : ''} · {lvl.labCount} lab
                  {lvl.labCount > 1 ? 's' : ''}
                </span>
                <span className={lvl.hasFreePreview ? 'text-emerald-300 font-medium' : 'text-amber-300'}>
                  {lvl.hasFreePreview ? 'Découvrir →' : 'Verrouillé →'}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <SponsorsBanner />
    </div>
  )
}

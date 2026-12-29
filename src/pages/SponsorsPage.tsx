import { Check, GraduationCap, HeartHandshake, Megaphone, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SponsorCta, SponsorList, SponsorPlaceholders } from '../components/Sponsors'
import { PROGRAM_STATS } from '../data/teaser'
import {
  GITHUB_REPO_URL,
  SPONSORS,
  SPONSOR_TIERS,
  formatSponsorPrice,
  getSponsorCta,
} from '../data/sponsors'

const benefits = [
  {
    icon: GraduationCap,
    title: 'Visibilité auprès des futurs talents',
    text: 'Présentez votre entreprise à des apprenants qui découvrent la cybersécurité ou souhaitent s’y professionnaliser.',
  },
  {
    icon: Megaphone,
    title: 'Marque employeur',
    text: 'Associez votre nom à une formation pratique et progressive, de la culture numérique jusqu’aux sujets experts.',
  },
  {
    icon: ShieldCheck,
    title: 'Engagement dans la sensibilisation',
    text: 'Aidez un plus grand nombre de personnes à apprendre les bons réflexes de sécurité dans des environnements simulés.',
  },
]

export function SponsorsPage() {
  const cta = getSponsorCta()
  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-slate-700/60 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/40 p-6 sm:p-10">
        <p className="mb-2 flex items-center gap-2 text-sm font-medium text-cyan-300">
          <HeartHandshake className="h-4 w-4" aria-hidden="true" /> Sponsors
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">Devenir sponsor de CyberLab</h1>
        <p className="mt-4 max-w-3xl leading-relaxed text-slate-300">
          CyberLab est une plateforme d’apprentissage de la cybersécurité en français fonctionnant sur un modèle freemium (aperçu gratuit en ligne et licence complète à vie). Son parcours guidé va du zéro absolu à l’expertise : {PROGRAM_STATS.modules} modules répartis sur {PROGRAM_STATS.levels} niveaux, {PROGRAM_STATS.lessons} leçons et {PROGRAM_STATS.labs} labs interactifs, accompagnés d’un diagnostic initial, d’un mode Mentor, de points XP, de badges et de certificats.
        </p>
        <p className="mt-3 max-w-3xl leading-relaxed text-slate-300">
          Votre soutien permet de maintenir la plateforme et de créer de nouveaux contenus. Les apprenants continuent
          d’accéder gratuitement aux cours, et le contenu pédagogique reste indépendant des sponsors.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <SponsorCta />
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-slate-600 px-4 py-2.5 text-sm text-slate-200 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
          >
            Voir le code sur GitHub<span className="sr-only"> (nouvel onglet)</span>
          </a>
        </div>
        {cta.kind === 'issue' && (
          <p className="mt-3 text-xs leading-relaxed text-slate-400">
            Le paiement en ligne n’est pas encore disponible. Contactez-nous par une issue GitHub publique avec le
            modèle « Devenir sponsor », sans y indiquer de coordonnées confidentielles.
          </p>
        )}
      </section>

      <section aria-labelledby="tiers-title">
        <h2 id="tiers-title" className="mb-4 text-xl font-semibold text-white">Paliers de sponsoring</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {SPONSOR_TIERS.map((tier) => (
            <article
              key={tier.id}
              data-testid={'tier-' + tier.id}
              className={
                'flex flex-col rounded-2xl border bg-slate-900/75 p-6 ' +
                (tier.id === 'principal' ? 'border-cyan-400/60' : 'border-slate-700')
              }
            >
              <h3 className="text-lg font-semibold text-white">{tier.name}</h3>
              <p className="mt-2 text-3xl font-bold text-cyan-300 ">{formatSponsorPrice(tier.priceEur)}</p>
              <p className="mt-2 text-sm text-slate-400">{tier.description}</p>
              <ul className="mt-5 flex-1 space-y-3 text-sm text-slate-200">
                {tier.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <a
                  href={cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={'Choisir ce palier : ' + tier.name + ' (' + formatSponsorPrice(tier.priceEur) + '), nouvel onglet'}
                  className="flex w-full items-center justify-center rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-4 py-2.5 text-sm font-semibold text-cyan-200 hover:bg-cyan-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                >
                  Choisir ce palier
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-400">
          Les tarifs sont indiqués en euros. Les paliers de GitHub Sponsors sont libellés en dollars américains ;
          les montants correspondants sont donc approximatifs.
        </p>
      </section>

      <section aria-labelledby="why-title">
        <h2 id="why-title" className="mb-4 text-xl font-semibold text-white">Pourquoi soutenir CyberLab ?</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {benefits.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-slate-700/60 bg-slate-900/50 p-5">
              <Icon className="mb-3 h-5 w-5 text-cyan-300" aria-hidden="true" />
              <h3 className="font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="current-sponsors-title" className="glass rounded-2xl p-5 sm:p-6 space-y-4">
        <h2 id="current-sponsors-title" className="text-xl font-semibold text-white">Nos sponsors</h2>
        {SPONSORS.length > 0 ? (
          <SponsorList list={SPONSORS} />
        ) : (
          <>
            <p className="text-sm text-slate-300">
              CyberLab n’a pas encore de sponsor. Soyez le premier à soutenir le projet : votre nom apparaîtra ici.
            </p>
            <SponsorPlaceholders />
          </>
        )}
        <div className="flex flex-wrap items-center gap-4 pt-1">
          <SponsorCta />
          <Link to="/path" className="rounded text-sm text-cyan-300 underline underline-offset-2 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300">
            Découvrir le parcours
          </Link>
        </div>
      </section>
    </div>
  )
}

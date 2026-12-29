import { ExternalLink, Heart } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  SPONSORS,
  certificateSponsors,
  getSponsorCta,
  getSponsorTier,
  homeSponsors,
  moduleSponsors,
  resolveSponsorLogo,
  safeSponsorUrl,
  sortedSponsors,
  type Sponsor,
} from '../data/sponsors'

const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300'

export function SponsorCta({ className = '' }: { className?: string }) {
  const cta = getSponsorCta()
  return (
    <a
      href={cta.href}
      target="_blank"
      rel="noopener noreferrer"
      className={
        'inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-300 ' +
        focus +
        ' ' +
        className
      }
    >
      <Heart className="h-4 w-4 shrink-0" aria-hidden="true" />
      {cta.label}
      <span className="sr-only"> (nouvel onglet)</span>
    </a>
  )
}

function SponsorLink({ sponsor, className = '' }: { sponsor: Sponsor; className?: string }) {
  const href = safeSponsorUrl(sponsor.url)
  if (!href) return <span className={'font-medium break-words ' + className}>{sponsor.name}</span>
  return (
    <a
      href={href}
      target="_blank"
      rel="sponsored noopener noreferrer"
      className={'font-medium underline underline-offset-2 break-words rounded ' + focus + ' ' + className}
    >
      {sponsor.name}
      <span className="sr-only"> (nouvel onglet)</span>
    </a>
  )
}

function SponsorLogo({ sponsor }: { sponsor: Sponsor }) {
  const logo = resolveSponsorLogo(sponsor.logoUrl)
  const [failed, setFailed] = useState<string | null>(null)
  const href = safeSponsorUrl(sponsor.url)
  const content = (
    <>
      <span className="flex h-16 w-full items-center justify-center rounded-lg bg-white px-3 py-2">
        {logo && failed !== logo ? (
          // Le nom est répété en texte juste en dessous : le logo est décoratif.
          <img
            src={logo}
            alt=""
            loading="lazy"
            className="max-h-12 max-w-full object-contain"
            onError={() => setFailed(logo)}
          />
        ) : (
          <span className="text-center text-sm font-bold text-slate-900 break-words">{sponsor.name}</span>
        )}
      </span>
      <span className="mt-2 block text-sm font-medium text-white break-words">{sponsor.name}</span>
      <span className="block text-xs text-slate-400">{getSponsorTier(sponsor.tier).name}</span>
    </>
  )
  return (
    <li className="min-w-0">
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="sponsored noopener noreferrer"
          className={'block h-full rounded-xl border border-slate-700 bg-slate-900/70 p-3 text-center hover:border-cyan-400/60 ' + focus}
        >
          {content}
          <span className="sr-only"> (nouvel onglet)</span>
        </a>
      ) : (
        <div className="h-full rounded-xl border border-slate-700 bg-slate-900/70 p-3 text-center">{content}</div>
      )}
    </li>
  )
}

export function SponsorList({ list }: { list: readonly Sponsor[] }) {
  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
      {sortedSponsors(list).map((s, i) => (
        <SponsorLogo key={s.name + '-' + i} sponsor={s} />
      ))}
    </ul>
  )
}

export function SponsorPlaceholders({ count = 3 }: { count?: number }) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3" aria-label="Emplacements disponibles pour les sponsors">
      {Array.from({ length: count }, (_, i) => (
        <li
          key={i}
          className="flex min-h-20 items-center justify-center rounded-xl border border-dashed border-slate-600 bg-slate-950/30 px-4 py-4 text-center text-sm text-slate-300"
        >
          Votre logo ici
        </li>
      ))}
    </ul>
  )
}

export function SponsorsBanner({ list = SPONSORS }: { list?: readonly Sponsor[] }) {
  const visible = homeSponsors(list)
  return (
    <section aria-labelledby="home-sponsors-title" className="glass rounded-2xl p-5 sm:p-6 space-y-4" data-testid="home-sponsors">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 id="home-sponsors-title" className="text-lg font-semibold text-white">
            {visible.length > 0 ? 'Ils soutiennent CyberLab' : 'Soutenez CyberLab'}
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            {visible.length > 0
              ? 'Merci à nos sponsors, qui financent le maintien de l’aperçu gratuit et le développement de CyberLab.'
              : 'Votre entreprise peut soutenir le maintien de l’aperçu gratuit et la création de nouveaux cours et labs.'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link to="/sponsors" className={'text-sm font-semibold text-cyan-300 underline underline-offset-2 hover:text-cyan-200 rounded ' + focus}>
            Voir les offres de sponsoring
          </Link>
          <SponsorCta />
        </div>
      </div>
      {visible.length > 0 ? <SponsorList list={visible} /> : <SponsorPlaceholders />}
    </section>
  )
}

export function ModuleSponsorNotice({ moduleId, list = SPONSORS }: { moduleId: string; list?: readonly Sponsor[] }) {
  // Les sponsors d’un lab précis sont affichés dans ce lab.
  const visible = moduleSponsors(moduleId, list).filter((s) => !(s.tier === 'principal' && s.labId))
  if (visible.length === 0) return null
  return (
    <aside aria-label="Sponsoring de ce module" className="mt-3 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-sm text-slate-300">
      <ul className="space-y-1.5">
        {visible.map((s, i) => (
          <li key={s.name + '-' + i} className="flex flex-wrap items-center gap-1.5">
            <ExternalLink className="h-3.5 w-3.5 text-cyan-300 shrink-0" aria-hidden="true" />
            <span>{s.tier === 'principal' ? 'Module présenté par' : 'Partenaire de ce module :'}</span>
            <SponsorLink sponsor={s} className="text-cyan-200" />
          </li>
        ))}
      </ul>
    </aside>
  )
}

export function LabSponsorNotice({
  moduleId,
  labId,
  list = SPONSORS,
}: {
  moduleId: string
  labId: string | undefined
  list?: readonly Sponsor[]
}) {
  const visible = moduleSponsors(moduleId, list).filter(
    (s) => s.tier === 'principal' && labId !== undefined && s.labId === labId,
  )
  if (visible.length === 0) return null
  return (
    <aside aria-label="Sponsoring de ce lab" className="rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-sm text-slate-300">
      <ul className="space-y-1.5">
        {visible.map((s, i) => (
          <li key={s.name + '-' + i}>
            Lab présenté par <SponsorLink sponsor={s} className="text-cyan-200" />
          </li>
        ))}
      </ul>
    </aside>
  )
}

export function FooterSponsors({ list = SPONSORS }: { list?: readonly Sponsor[] }) {
  if (list.length === 0) return null
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1" data-testid="footer-sponsors">
      <span>Avec le soutien de :</span>
      <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
        {sortedSponsors(list).map((s, i) => (
          <li key={s.name + '-' + i}>
            <SponsorLink sponsor={s} className="text-cyan-200" />
          </li>
        ))}
      </ul>
    </div>
  )
}

export function CertificateSponsors({ list = SPONSORS }: { list?: readonly Sponsor[] }) {
  const visible = certificateSponsors(list)
  if (visible.length === 0) return null
  return (
    <p className="text-xs text-slate-300" data-testid="certificate-sponsors">
      Avec le soutien de {visible.map((s) => s.name).join(', ')}
    </p>
  )
}

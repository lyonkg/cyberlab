import { cleanup, render, screen } from '@testing-library/react'
import type { ReactElement } from 'react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import App from '../App'
import {
  GITHUB_SPONSORS_ACTIVE,
  SPONSORS,
  SPONSOR_TIERS,
  formatSponsorPrice,
  getSponsorCta,
  getSponsorTier,
  homeSponsors,
  moduleSponsors,
  resolveSponsorLogo,
  safeSponsorUrl,
  sortedSponsors,
  type Sponsor,
} from '../data/sponsors'
import { SponsorsPage } from '../pages/SponsorsPage'
import { FooterSponsors, LabSponsorNotice, ModuleSponsorNotice, SponsorsBanner } from './Sponsors'

const fixture: Sponsor[] = [
  { name: 'Soutien fictif', url: 'https://example.com/s', tier: 'supporter', moduleId: 'digital-literacy' },
  { name: 'Partenaire fictif', logoUrl: 'sponsors/test.svg', url: 'https://example.com/p', tier: 'partner', moduleId: 'digital-literacy' },
  { name: 'Principal fictif', url: 'https://example.com/m', tier: 'principal', moduleId: 'digital-literacy' },
  { name: 'Lab fictif', url: 'https://example.com/l', tier: 'principal', moduleId: 'digital-literacy', labId: 'digital-hygiene' },
]

const show = (el: ReactElement) => render(<MemoryRouter>{el}</MemoryRouter>)

afterEach(() => {
  cleanup()
  localStorage.clear()
})

describe('Sponsors (teaser)', () => {
  it('définit les trois paliers (50, 250, 1000 €)', () => {
    expect(SPONSOR_TIERS.map((t) => [t.id, t.priceEur])).toEqual([
      ['supporter', 50],
      ['partner', 250],
      ['principal', 1000],
    ])
    expect(getSponsorTier('supporter').benefits.join(' ')).toContain('README')
    expect(formatSponsorPrice(1000)).toContain('1')
    expect(SPONSORS).toEqual([])
    expect(GITHUB_SPONSORS_ACTIVE).toBe(false)
    expect(getSponsorCta().href).toContain('github.com/lyonkg/cyberlab')
  })

  it('filtre et trie correctement les sponsors', () => {
    expect(sortedSponsors(fixture)[0].tier).toBe('principal')
    expect(homeSponsors(fixture).every((s) => s.tier !== 'supporter')).toBe(true)
    expect(moduleSponsors('digital-literacy', fixture).length).toBeGreaterThanOrEqual(2)
    expect(safeSponsorUrl('https://example.com')).toBe('https://example.com/')
    expect(safeSponsorUrl('javascript:alert(1)')).toBeUndefined()
    expect(resolveSponsorLogo('sponsors/test.svg')).toContain('sponsors/test.svg')
  })

  it('affiche la page Sponsors sans mention trompeuse de plateforme entièrement gratuite', () => {
    show(<SponsorsPage />)
    expect(screen.getByRole('heading', { name: /Devenir sponsor/i })).toBeTruthy()
    expect(document.body.textContent).not.toMatch(/plateforme gratuite/i)
  })

  it('affiche les bandeaux et mentions sponsor', () => {
    show(
      <>
        <SponsorsBanner list={fixture} />
        <FooterSponsors list={fixture} />
        <ModuleSponsorNotice moduleId="digital-literacy" list={fixture} />
        <LabSponsorNotice moduleId="digital-literacy" labId="digital-hygiene" list={fixture} />
      </>,
    )
    expect(screen.getAllByText(/Principal fictif/).length).toBeGreaterThan(0)
  })

  it('route /sponsors fonctionne', async () => {
    render(
      <MemoryRouter initialEntries={['/sponsors']}>
        <App />
      </MemoryRouter>,
    )
    expect(await screen.findByRole('heading', { name: /Devenir sponsor/i })).toBeTruthy()
  })
})

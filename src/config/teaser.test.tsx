import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import App from '../App'
import { TEASER_MODULE } from '../data/teaser'
import { PRICE_LABEL, isTeaserLab, isTeaserLesson, isTeaserModule } from './pricing'

afterEach(() => {
  cleanup()
  localStorage.clear()
})

describe('public teaser boundaries', () => {
  it('exposes only 2 teaser lessons and 1 teaser lab', () => {
    expect(TEASER_MODULE.lessons.map((l) => l.id)).toEqual(['dl-files', 'dl-urls'])
    expect(isTeaserModule('digital-literacy')).toBe(true)
    expect(isTeaserModule('other-module')).toBe(false)
    expect(isTeaserLab('digital-hygiene')).toBe(true)
    expect(isTeaserLab('other-lab')).toBe(false)
    expect(isTeaserLesson('dl-files')).toBe(true)
    expect(isTeaserLesson('dl-hygiene')).toBe(false)
  })

  it('displays the paid-content banner with the configured price on Home', async () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    )
    const banner = await screen.findByTestId('paywall-banner')
    expect(banner.textContent).toContain(PRICE_LABEL)
    expect(banner.textContent).toContain('licence à vie')
  })

  it('locks non-teaser module routes behind PaywallGate with coming-soon notice', async () => {
    render(
      <MemoryRouter initialEntries={['/modules/locked-demo']}>
        <App />
      </MemoryRouter>,
    )
    const gate = await screen.findByTestId('paywall-gate')
    expect(gate.textContent).toContain('Accès payant — ouverture prochaine')
    expect(gate.textContent).toContain(PRICE_LABEL)
  })

  it('renders the 2 free teaser lessons on /modules/digital-literacy', async () => {
    render(
      <MemoryRouter initialEntries={['/modules/digital-literacy']}>
        <App />
      </MemoryRouter>,
    )
    expect(await screen.findByText(/Fichiers, extensions et pièges classiques/)).toBeTruthy()
    expect(screen.getByText(/Lire une URL et comprendre son navigateur/)).toBeTruthy()
  })
})

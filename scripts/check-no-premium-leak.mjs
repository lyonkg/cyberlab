#!/usr/bin/env node
/**
 * Broadened anti-leak verification for the public teaser repository.
 * Scans BOTH src/ and dist/ (if present) and fails if ANY:
 *  1. Paid lab component, engine file, or local server directory exists in the repo
 *  2. Paid module ID or exact paid module title appears in src/ or dist/
 *  3. Any known premium lesson or quiz phrase appears in src/ or dist/
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'

export const FORBIDDEN_PATHS = [
  'server',
  'src/data/modules',
  'src/lib/sql',
  'src/lib/rfid.ts',
  'src/lib/sqli.ts',
  'src/lib/sqlSelect.ts',
  'src/lib/aes.ts',
  'src/lib/ciphers.ts',
  'src/lib/firewall.ts',
  'src/lib/password.ts',
  'src/labs/ui/SqliLab.tsx',
  'src/labs/ui/RfidCloneLab.tsx',
  'src/labs/ui/RfidFieldLab.tsx',
  'src/labs/ui/RfidDialogueLab.tsx',
  'src/labs/ui/MitmLab.tsx',
  'src/labs/ui/DDoSLab.tsx',
  'src/labs/ui/MalwareLab.tsx',
  'src/labs/ui/PhishingLab.tsx',
  'src/labs/ui/FirewallLab.tsx',
  'src/labs/ui/TopologyLab.tsx',
  'src/labs/ui/PacketFlowLab.tsx',
  'src/labs/ui/TcpHandshakeLab.tsx',
  'src/labs/ui/CipherPlayground.tsx',
  'src/labs/ui/AesDemo.tsx',
  'src/labs/ui/HashingDemo.tsx',
  'src/labs/ui/PasswordLab.tsx',
  'src/labs/ui/DefenseDepthLab.tsx',
  'src/labs/ui/OsTerminalLab.tsx',
  'src/labs/ui/InternetJourneyLab.tsx',
  'src/labs/ui/LabSetupBuilder.tsx',
  'src/labs/ui/UnionLab.tsx',
  'src/labs/ui/JoinLab.tsx',
  'src/labs/ui/BlindLab.tsx',
]

export const FORBIDDEN_IDENTIFIERS = [
  'internet-protocols',
  'operating-systems',
  'personal-lab',
  'rfid-nfc',
  'rfid-field',
  'rfid-dialogue',
  'rfid-clone',
  'sqli-login',
  'sqli-union',
  'sqli-join',
  'sqli-blind',
  'Protocoles RFID & NFC',
  'Mon lab personnel isolé',
  'Attaques Man-in-the-Middle',
]

export const PREMIUM_PHRASES = [
  'Les mises à jour du système et du navigateur corrigent des failles déjà connues',
  'impots.gouv.fr.remboursement-rapide.example',
  'Chaque machine sur un réseau possède une adresse IP (IPv4 comme',
  'fait le lien entre le matériel et les programmes',
  'Un lab personnel permet de tester des outils et d’analyser des vulnérabilités',
  'Chaque service que vous utilisez repose sur des paquets qui traversent',
  'Le chiffrement protège la confidentialité. Le hachage permet de vérifier',
  'Aucun contrôle n’est parfait. Superposez des contrôles préventifs',
  'Le phishing piège les humains, pas les protocoles.',
  'Virus, vers, chevaux de Troie, ransomware et RAT diffèrent',
  'Un attaquant MITM intercepte la communication entre deux parties.',
  'Un déni de service distribué (DDoS) inonde une cible de trafic',
  'La RFID (Radio Frequency Identification) identifie un objet par radio',
  'ISO/IEC 14443 définit',
  'Une injection SQL se produit quand une saisie non fiable est concaténée',
]

function walk(dir) {
  const out = []
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    const st = statSync(full)
    if (st.isDirectory()) out.push(...walk(full))
    else if (/\.(ts|tsx|js|mjs|cjs|html|css|json|txt)$/i.test(entry)) out.push(full)
  }
  return out
}

const root = resolve(import.meta.dirname, '..')
const failures = []

for (const rel of FORBIDDEN_PATHS) {
  if (existsSync(resolve(root, rel))) {
    failures.push(`Forbidden path exists: ${rel}`)
  }
}

const scanDirs = [resolve(root, 'src')]
const distDir = resolve(root, process.argv[2] ?? 'dist')
if (existsSync(distDir)) scanDirs.push(distDir)

let totalFiles = 0
for (const dir of scanDirs) {
  const files = walk(dir)
  totalFiles += files.length
  for (const file of files) {
    const content = readFileSync(file, 'utf8')
    for (const needle of [...FORBIDDEN_IDENTIFIERS, ...PREMIUM_PHRASES]) {
      if (content.includes(needle)) {
        failures.push(`${file}: matched "${needle}"`)
      }
    }
  }
}

if (failures.length > 0) {
  console.error(`FAIL: Found ${failures.length} premium content leak(s):`)
  for (const f of failures) console.error(`  - ${f}`)
  process.exit(1)
}

console.log(
  `OK: Checked ${FORBIDDEN_PATHS.length} forbidden paths and ${totalFiles} file(s) across [${scanDirs.join(', ')}] against ${FORBIDDEN_IDENTIFIERS.length} identifiers and ${PREMIUM_PHRASES.length} premium phrases — 0 leaks.`,
)

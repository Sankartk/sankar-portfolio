import type { MetadataRoute } from 'next'

const slugs = [
  'dlq-mcp',
  'dlq-triage',
  'finflow',
  'regwatch',
  'alpha-engine',
  'market-microstructure',
  'cashcast',
  'ops-copilot',
  'fleetpulse',
  'ledger-reconciler',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://sankartk.dev'
  return [
    { url: base, lastModified: new Date() },
    ...slugs.map((s) => ({ url: `${base}/projects/${s}`, lastModified: new Date() })),
  ]
}

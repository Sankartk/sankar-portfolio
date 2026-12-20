import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Sankar Kalyanakumar: AI that\u2019s safe to put near real money and real records'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ background: '#faf9f6', width: '100%', height: '100%', display: 'flex', padding: '72px 80px' }}>
        <div style={{ width: 10, background: '#1c1917', borderRadius: 4, marginRight: 48 }} />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1 }}>
          <span style={{ color: '#a8a29e', fontSize: 22 }}>sankartk.dev</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <span style={{ color: '#1c1917', fontSize: 84, fontWeight: 800, letterSpacing: '-0.02em' }}>Sankar Kalyanakumar</span>
            <span style={{ color: '#44403c', fontSize: 40, lineHeight: 1.25, maxWidth: 940 }}>
              I build AI that{'\u2019'}s safe to put near real money and real records.
            </span>
            <span style={{ color: '#6366f1', fontSize: 26, fontWeight: 600 }}>
              Newest: dlq-mcp {'\u00b7'} an AI assistant where a person approves every risky action
            </span>
          </div>
          <span style={{ color: '#a8a29e', fontSize: 22 }}>
            6 years in financial data systems {'\u00b7'} Go {'\u00b7'} Java {'\u00b7'} Python {'\u00b7'} AWS {'\u00b7'} Newark, DE
          </span>
        </div>
      </div>
    ),
    { ...size }
  )
}

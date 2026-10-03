import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'dlq-triage — sort failed messages by cause and retry them safely'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ background: '#faf9f6', width: '100%', height: '100%', display: 'flex', padding: '72px 80px' }}>
        <div style={{ width: 10, background: '#0f766e', borderRadius: 4, marginRight: 48 }} />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1 }}>
          <span style={{ color: '#a8a29e', fontSize: 22 }}>sankartk.dev/projects/dlq-triage</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <span style={{ color: '#1c1917', fontSize: 76, fontWeight: 800, letterSpacing: '-0.02em' }}>dlq-triage</span>
            <span style={{ color: '#57534e', fontSize: 36, lineHeight: 1.3, maxWidth: 900 }}>
              Failed messages pile up in a queue. Which ones are the same problem, and is it safe to retry them?
            </span>
            <span style={{ color: '#0f766e', fontSize: 24, fontWeight: 600 }}>
              Sort by cause · practice run first · slow, stoppable retries · full log
            </span>
          </div>
          <span style={{ color: '#a8a29e', fontSize: 20 }}>Go · GraphQL · AWS SQS · React</span>
        </div>
      </div>
    ),
    { ...size }
  )
}

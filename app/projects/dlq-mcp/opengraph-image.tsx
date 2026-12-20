import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'dlq-mcp: let an AI assistant look into failed messages, and replay them only with a person\u2019s approval'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ background: '#faf9f6', width: '100%', height: '100%', display: 'flex', padding: '72px 80px' }}>
        <div style={{ width: 10, background: '#6366f1', borderRadius: 4, marginRight: 48 }} />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1 }}>
          <span style={{ color: '#a8a29e', fontSize: 22 }}>sankartk.dev/projects/dlq-mcp</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <span style={{ color: '#1c1917', fontSize: 76, fontWeight: 800, letterSpacing: '-0.02em' }}>dlq-mcp</span>
            <span style={{ color: '#57534e', fontSize: 36, lineHeight: 1.3, maxWidth: 940 }}>
              Give an AI the power to re-send production messages. How do you make that safe?
            </span>
            <span style={{ color: '#4338ca', fontSize: 24, fontWeight: 600 }}>
              MCP server {'\u00b7'} person approves every replay {'\u00b7'} 80 tests {'\u00b7'} scored by 30 eval cases
            </span>
          </div>
          <span style={{ color: '#a8a29e', fontSize: 20 }}>Python {'\u00b7'} MCP {'\u00b7'} Anthropic API {'\u00b7'} GitHub Actions</span>
        </div>
      </div>
    ),
    { ...size }
  )
}

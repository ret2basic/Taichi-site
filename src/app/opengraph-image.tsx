import { ImageResponse } from 'next/og'

export const alt = 'Taichi Audit Group — smart contract security audits and research'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          overflow: 'hidden',
          background: '#171714',
          color: '#f3f1eb',
          padding: '68px 76px',
          fontFamily: 'Arial, Helvetica, sans-serif',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.11,
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.35) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <svg width="58" height="58" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="27" fill="rgba(255,255,255,.08)" />
              <path d="M32 5a27 27 0 0 1 0 54c-7.46 0-13.5-6.04-13.5-13.5S24.54 32 32 32s13.5-6.04 13.5-13.5S39.46 5 32 5Z" fill="#f3f1eb" />
              <circle cx="32" cy="18.5" r="4" fill="#171714" />
              <circle cx="32" cy="45.5" r="4" fill="#c43d18" />
            </svg>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.03em' }}>TAICHI AUDIT</span>
              <span style={{ marginTop: 5, color: 'rgba(243,241,235,.55)', fontSize: 12, letterSpacing: '0.17em' }}>SECURITY RESEARCH GROUP</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 940 }}>
            <span style={{ color: '#e85a30', fontSize: 17, fontWeight: 700, letterSpacing: '0.12em' }}>SMART CONTRACT SECURITY</span>
            <div style={{ marginTop: 18, fontSize: 72, lineHeight: 0.98, fontWeight: 800, letterSpacing: '-0.055em' }}>
              Security for code that moves value.
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,.16)', paddingTop: 20, color: 'rgba(243,241,235,.58)', fontSize: 15 }}>
            <span>Competition-tested audits · Source-level research</span>
            <span>taichiaudit.com</span>
          </div>
        </div>
      </div>
    ),
    size,
  )
}

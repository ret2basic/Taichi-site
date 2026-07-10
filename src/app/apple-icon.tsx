import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 38,
          background: '#171714',
        }}
      >
        <svg width="132" height="132" viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="27" fill="rgba(255,255,255,.08)" />
          <path d="M32 5a27 27 0 0 1 0 54c-7.46 0-13.5-6.04-13.5-13.5S24.54 32 32 32s13.5-6.04 13.5-13.5S39.46 5 32 5Z" fill="#f3f1eb" />
          <circle cx="32" cy="18.5" r="4" fill="#171714" />
          <circle cx="32" cy="45.5" r="4" fill="#c43d18" />
        </svg>
      </div>
    ),
    size,
  )
}

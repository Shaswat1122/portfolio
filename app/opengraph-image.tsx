import { ImageResponse } from 'next/og'
import { certifications, profile } from '@/content/profile'

export const alt = `${profile.name}, ${profile.role}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const C = { bg: '#f6f3ec', fg: '#1c1a24', muted: '#5f5b6b', line: '#ddd8cc', accent: '#512bd4' }

/** Paper card: name, role, a converging-streams motif and the two certifications. */
export default function OpengraphImage() {
  const streams = Array.from({ length: 18 }, (_, i) => 60 + i * 28)
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', background: C.bg, color: C.fg, padding: 72, fontFamily: 'serif' }}>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 640 }}>
        <div style={{ display: 'flex', fontSize: 22, letterSpacing: 4, textTransform: 'uppercase', color: C.muted, fontFamily: 'sans-serif' }}>
          {profile.role}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 132, lineHeight: 1, letterSpacing: -5 }}>{profile.name}</div>
          {/* Satori lays out inline runs as flex items, so the tagline is set as two explicit lines. */}
          <div style={{ display: 'flex', flexDirection: 'column', marginTop: 28, fontSize: 36, lineHeight: 1.25, color: C.muted }}>
            <span>Data platforms and backend services,</span>
            <span style={{ display: 'flex', gap: 10 }}>
              built on<span style={{ color: C.accent }}>Microsoft Azure.</span>
            </span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 28, fontSize: 24, fontFamily: 'sans-serif', color: C.fg }}>
          {certifications.map((c) => (
            <span key={c.code}>{c.code}</span>
          ))}
          <span style={{ color: C.muted }}>{profile.city}, India</span>
        </div>
      </div>
      <svg width="360" height="486" viewBox="0 0 360 486" style={{ marginLeft: 'auto' }}>
        {streams.map((y, i) => (
          <path
            key={i}
            d={`M0 ${y} C 150 ${y}, 190 ${243 + (i - 8.5) * 2.4}, 360 ${243 + (i - 8.5) * 2.4}`}
            fill="none"
            stroke={i % 4 === 0 ? C.accent : C.fg}
            strokeOpacity={i % 4 === 0 ? 0.7 : 0.18}
            strokeWidth={1.4}
          />
        ))}
      </svg>
    </div>,
    size,
  )
}

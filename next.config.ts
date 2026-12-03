import type { NextConfig } from 'next'

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
]

/** Trimmed env value, or '' when unset. */
const pick = (key: string) => process.env[key]?.trim() ?? ''

const nextConfig: NextConfig = {
  // Inlined at build time so content/profile.ts reads the same values on the server and in
  // client components. Empty = use the default in content/profile.ts (or hide the link).
  env: {
    // Explicit SITE_URL wins; on Vercel, fall back to the project's production domain.
    SITE_URL: pick('SITE_URL') || (pick('VERCEL_PROJECT_PRODUCTION_URL') && `https://${pick('VERCEL_PROJECT_PRODUCTION_URL')}`),
    SITE_EMAIL: pick('SITE_EMAIL'),
    SITE_LOCATION: pick('SITE_LOCATION'),
    SITE_LINKEDIN_URL: pick('SITE_LINKEDIN_URL'),
    SITE_GITHUB_URL: pick('SITE_GITHUB_URL'),
    SITE_RESUME_URL: pick('SITE_RESUME_URL'),
  },
  cacheComponents: true,
  poweredByHeader: false,
  reactStrictMode: true,
  // Dev only: lets a phone on the same network load dev assets so the page hydrates there.
  allowedDevOrigins: ['192.168.*.*', '10.*.*.*', '*.local'],
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
}

export default nextConfig

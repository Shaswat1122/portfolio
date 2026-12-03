import type { Metadata, Viewport } from 'next'
import { Inter, Source_Serif_4 } from 'next/font/google'
import { profile } from '@/content/profile'
import { Header } from '@/components/site/header'
import { Footer } from '@/components/site/footer'
import { Providers } from '@/components/site/providers'
import { themeScript } from '@/components/site/theme'
import { personJsonLd } from '@/lib/jsonld'
import './globals.css'

const sans = Inter({ variable: '--font-inter', subsets: ['latin'], display: 'swap' })
const serif = Source_Serif_4({
  variable: '--font-source-serif',
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  display: 'swap',
})

const title = `${profile.name} · ${profile.role}`

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title,
  description: profile.description,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: profile.url }],
  keywords: ['.NET developer', 'C#', 'Azure', 'Azure Functions', 'Durable Functions', 'Azure Data Factory', 'Azure SQL', 'ETL', profile.name],
  alternates: { canonical: '/' },
  openGraph: { type: 'profile', title, description: profile.description, url: profile.url, siteName: profile.name, locale: 'en_IN' },
  twitter: { card: 'summary_large_image', title, description: profile.description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, email: false },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f3ec' },
    { media: '(prefers-color-scheme: dark)', color: '#16131f' },
  ],
  colorScheme: 'light dark',
  viewportFit: 'cover',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }} />
      </head>
      <body className="min-h-dvh overflow-x-clip">
        <a
          href="#main"
          className="fixed top-3 left-3 z-[100] -translate-y-20 bg-foreground px-4 py-2 text-sm font-medium text-background transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <Providers>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}

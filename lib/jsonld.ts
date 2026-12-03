import { certifications, education, experience, profile, socials } from '@/content/profile'

export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': 'Person',
      name: profile.name,
      jobTitle: profile.role,
      url: profile.url,
      ...(socials.length ? { sameAs: socials.map((s) => s.href) } : {}),
      email: `mailto:${profile.email}`,
      address: { '@type': 'PostalAddress', addressLocality: profile.city, addressCountry: 'IN' },
      worksFor: { '@type': 'Organization', name: experience.company },
      alumniOf: { '@type': 'CollegeOrUniversity', name: education.school },
      hasCredential: certifications.map((c) => ({
        '@type': 'EducationalOccupationalCredential',
        name: `${c.issuer}: ${c.name} (${c.code})`,
        recognizedBy: { '@type': 'Organization', name: 'Microsoft' },
      })),
      knowsAbout: ['C#', '.NET 8', 'Azure Functions', 'Azure Durable Functions', 'Azure Data Factory', 'Azure SQL', 'Service Bus', 'ETL'],
    },
  }
}

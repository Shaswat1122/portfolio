import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="page grid min-h-[70svh] content-center gap-6 pt-24">
      <p className="label">404</p>
      <h1 className="text-heading max-w-[16ch]">
        This page isn&rsquo;t <span className="text-accent italic">in the pipeline.</span>
      </h1>
      <Link href="/" className="link-sweep justify-self-start text-sm font-medium">
        Back to the home page
      </Link>
    </section>
  )
}

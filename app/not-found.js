import Link from 'next/link'

// Rendered for unknown routes and anything that calls notFound(). Next.js
// still sends a 404 status; this only replaces the bare default page with one
// that inherits the template's theme and offers a way back.
export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <section className='not-found'>
      <h1>404 — Page not found</h1>
      <p>The page you’re looking for doesn’t exist or has moved.</p>
      <Link href='/'>← Back to home</Link>
    </section>
  )
}

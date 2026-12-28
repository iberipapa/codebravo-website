import Link from 'next/link';

export const metadata = { title: 'Page not found | CodeBravo.ng', robots: { index: false } };

export default function NotFound() {
  return (
    <section className="container-x py-24 text-center">
      <h1 className="h-display">Page not found</h1>
      <p className="mt-4 text-muted">The page you want does not exist or has moved.</p>
      <Link href="/" className="btn btn-primary mt-8">
        Back to home
      </Link>
    </section>
  );
}

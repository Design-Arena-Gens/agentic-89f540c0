import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/50">
      <nav className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="inline-block h-6 w-6 rounded bg-brand-600" />
          <span>PulseWave</span>
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          <Link href="/features" className="text-sm text-gray-700 hover:text-gray-900">Features</Link>
          <Link href="/pricing" className="text-sm text-gray-700 hover:text-gray-900">Pricing</Link>
          <Link href="/contact" className="text-sm text-gray-700 hover:text-gray-900">Contact</Link>
          <Link href="/dashboard" className="btn btn-secondary text-sm">Dashboard</Link>
          <Link href="/get-started" className="btn btn-primary text-sm">Get started</Link>
        </div>
      </nav>
    </header>
  );
}

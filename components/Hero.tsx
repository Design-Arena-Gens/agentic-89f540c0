import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container py-20 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-gray-600">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-600" />
            Trusted by independent artists and labels
          </div>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-gray-900 md:text-6xl">
            Distribute your music everywhere. Keep your rights.
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            PulseWave gets your tracks on Spotify, Apple Music, YouTube, TikTok and 100+ platforms
            with transparent pricing and fast payouts.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <Link href="/get-started" className="btn btn-primary">Get started free</Link>
            <Link href="/pricing" className="btn btn-secondary">See pricing</Link>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 -bottom-24 -z-10 h-64 bg-gradient-to-t from-brand-50" />
    </section>
  );
}

const features = [
  {
    title: 'One-click delivery',
    desc: 'Push releases to Spotify, Apple, TikTok, YouTube, Instagram, and more.',
  },
  {
    title: 'Royalty splits',
    desc: 'Automatic splits for collaborators with transparent reporting.',
  },
  {
    title: 'ISRC/UPC codes',
    desc: 'We generate industry-standard codes for every release.',
  },
  {
    title: 'Pre-save and smart links',
    desc: 'Grow your audience with auto-generated landing pages per release.',
  },
  {
    title: 'Real-time analytics',
    desc: 'Streams, downloads, revenue and trends in one dashboard.',
  },
  {
    title: 'You keep 100%',
    desc: 'No hidden fees. Simple, predictable pricing.',
  },
];

export default function FeatureGrid() {
  return (
    <section className="container py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">Built for artists</h2>
        <p className="mt-3 text-gray-600">Everything you need to release and monetize your music.</p>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {features.map((f) => (
          <div key={f.title} className="rounded-lg border p-6">
            <div className="h-8 w-8 rounded bg-brand-600" />
            <h3 className="mt-4 text-lg font-semibold text-gray-900">{f.title}</h3>
            <p className="mt-2 text-sm text-gray-600">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

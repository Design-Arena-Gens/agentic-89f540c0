export default function PricingTable() {
  return (
    <section className="container py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">Simple pricing</h2>
        <p className="mt-3 text-gray-600">No hidden fees. Cancel anytime.</p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <div className="rounded-xl border p-6">
          <h3 className="text-xl font-semibold">Starter</h3>
          <p className="mt-2 text-gray-600">For new artists</p>
          <p className="mt-4 text-4xl font-bold">$0</p>
          <ul className="mt-4 space-y-2 text-sm text-gray-700">
            <li>Unlimited releases</li>
            <li>Distribute to 25+ stores</li>
            <li>85% royalties</li>
          </ul>
          <button className="btn btn-primary mt-6 w-full">Get started</button>
        </div>
        <div className="rounded-xl border p-6 ring-2 ring-brand-600">
          <h3 className="text-xl font-semibold">Pro</h3>
          <p className="mt-2 text-gray-600">For growing catalogs</p>
          <p className="mt-4 text-4xl font-bold">$19<span className="text-xl font-medium">/mo</span></p>
          <ul className="mt-4 space-y-2 text-sm text-gray-700">
            <li>Unlimited releases</li>
            <li>All major platforms</li>
            <li>Royalty splits</li>
            <li>Analytics</li>
            <li>95% royalties</li>
          </ul>
          <button className="btn btn-primary mt-6 w-full">Start Pro</button>
        </div>
        <div className="rounded-xl border p-6">
          <h3 className="text-xl font-semibold">Label</h3>
          <p className="mt-2 text-gray-600">For labels and teams</p>
          <p className="mt-4 text-4xl font-bold">Custom</p>
          <ul className="mt-4 space-y-2 text-sm text-gray-700">
            <li>Multiple artist profiles</li>
            <li>Advanced splits</li>
            <li>Priority support</li>
          </ul>
          <button className="btn btn-secondary mt-6 w-full">Contact sales</button>
        </div>
      </div>
    </section>
  );
}

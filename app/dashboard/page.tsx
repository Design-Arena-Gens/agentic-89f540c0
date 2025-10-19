import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export default function DashboardPage() {
  return (
    <main>
      <Navbar />
      <section className="container py-12">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">Dashboard</h1>
            <p className="mt-2 max-w-2xl text-gray-600">A mock view of releases, analytics and payouts.</p>
          </div>
          <button className="btn btn-primary">New release</button>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-lg border p-6">
            <p className="text-sm text-gray-600">Monthly streams</p>
            <p className="mt-2 text-3xl font-bold">128,450</p>
          </div>
          <div className="rounded-lg border p-6">
            <p className="text-sm text-gray-600">Revenue</p>
            <p className="mt-2 text-3xl font-bold">$2,487</p>
          </div>
          <div className="rounded-lg border p-6">
            <p className="text-sm text-gray-600">Pending payouts</p>
            <p className="mt-2 text-3xl font-bold">$732</p>
          </div>
        </div>

        <div className="mt-10">
          <h2 className="text-xl font-semibold">Upload new track</h2>
          <form className="mt-4 grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-700">Track title</label>
              <input required className="mt-1 w-full rounded-md border px-3 py-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Primary artist</label>
              <input required className="mt-1 w-full rounded-md border px-3 py-2" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Audio file</label>
              <input type="file" accept="audio/*" className="mt-1 w-full rounded-md border px-3 py-2" />
            </div>
            <div className="md:col-span-2">
              <button className="btn btn-secondary" type="button">Mock upload</button>
            </div>
          </form>
        </div>
      </section>
      <Footer />
    </main>
  );
}

import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export default function GetStartedPage() {
  return (
    <main>
      <Navbar />
      <section className="container py-12">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">Create your free account</h1>
        <p className="mt-2 max-w-2xl text-gray-600">We’ll send a login link to your email.</p>
        <form action="#" className="mt-8 max-w-md space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input name="email" type="email" required className="mt-1 w-full rounded-md border px-3 py-2" />
          </div>
          <button className="btn btn-primary" type="submit">Continue</button>
        </form>
      </section>
      <Footer />
    </main>
  );
}

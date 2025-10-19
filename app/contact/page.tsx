import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export default function ContactPage() {
  return (
    <main>
      <Navbar />
      <section className="container py-12">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">Contact</h1>
        <p className="mt-2 max-w-2xl text-gray-600">Have questions? Send us a message.</p>
        <form action="/api/contact" method="post" className="mt-8 max-w-xl space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input name="name" required className="mt-1 w-full rounded-md border px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input name="email" type="email" required className="mt-1 w-full rounded-md border px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Message</label>
            <textarea name="message" required rows={5} className="mt-1 w-full rounded-md border px-3 py-2" />
          </div>
          <button className="btn btn-primary" type="submit">Send</button>
        </form>
      </section>
      <Footer />
    </main>
  );
}

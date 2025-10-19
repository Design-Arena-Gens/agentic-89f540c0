import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import PricingTable from '../../components/PricingTable';

export default function PricingPage() {
  return (
    <main>
      <Navbar />
      <section className="container py-12">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">Pricing</h1>
        <p className="mt-2 max-w-2xl text-gray-600">Choose the right plan for your music.</p>
      </section>
      <PricingTable />
      <Footer />
    </main>
  );
}

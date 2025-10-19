import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import FeatureGrid from '../components/FeatureGrid';
import PricingTable from '../components/PricingTable';

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <FeatureGrid />
      <PricingTable />
      <Footer />
    </main>
  );
}

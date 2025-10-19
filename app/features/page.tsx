import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import FeatureGrid from '../../components/FeatureGrid';

export default function FeaturesPage() {
  return (
    <main>
      <Navbar />
      <section className="container py-12">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">Features</h1>
        <p className="mt-2 max-w-2xl text-gray-600">Tools to release, promote, and monetize your music.</p>
      </section>
      <FeatureGrid />
      <Footer />
    </main>
  );
}

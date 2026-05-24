import { Hero } from '@/components/Hero';
import { Services } from '@/components/Services';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main style={{ background: 'var(--paper)' }}>
      <Hero />
      <Services />
      <Footer />
    </main>
  );
}

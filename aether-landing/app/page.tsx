import Hero from '@/components/Hero';
import Problem from '@/components/Problem';
import Solution from '@/components/Solution';
import HowWeBuild from '@/components/HowWeBuild';
import Founder from '@/components/Founder';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Problem />
      <Solution />
      <HowWeBuild />
      <Founder />
      <CTA />
      <Footer />
    </main>
  );
}

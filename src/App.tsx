import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import { useLenis } from '@/hooks/useLenis';
import { GradientMesh } from '@/components/ui/GradientMesh';
import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { TrustStrip } from '@/components/sections/TrustStrip';
import { Services } from '@/components/sections/Services';
import { Work } from '@/components/sections/Work';
import { Process } from '@/components/sections/Process';
import { WhyNuential } from '@/components/sections/WhyNuential';
import { Questions } from '@/components/sections/Questions';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { Footer } from '@/components/sections/Footer';

function App() {
  useLenis();

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-bg-base">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-text-heading focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        <GradientMesh />
        <Navbar />
        <main id="main" tabIndex={-1} className="focus:outline-none">
          <Hero />
          <TrustStrip />
          <Work />
          <Services />
          <Process />
          <WhyNuential />
          <Questions />
          <FinalCTA />
        </main>
        <Footer />
      </div>
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;

import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Stack } from './components/Stack';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const lenis = new Lenis({
      duration: prefersReduced ? 0.01 : 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReduced,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    const handleLenisScroll = () => {
      ScrollTrigger.update();
    };

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    lenis.on('scroll', handleLenisScroll);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    let active = true;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (active) {
          ScrollTrigger.refresh();
        }
      });
    } else {
      ScrollTrigger.refresh();
    }

    return () => {
      active = false;
      gsap.ticker.remove(tick);
      lenis.off('scroll', handleLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((target: string | number) => {
    const lenis = lenisRef.current;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (lenis) {
      lenis.start();
      lenis.scrollTo(target, {
        offset: typeof target === 'string' && target.startsWith('#') ? -56 : 0,
        immediate: prefersReduced,
      });
      return;
    }

    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: prefersReduced ? 'auto' : 'smooth' });
      return;
    }

    const element = document.querySelector(target);
    element?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  }, []);

  const handleMenuOpenChange = useCallback((open: boolean) => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    if (open) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F4F4F5]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-none focus:bg-[#FF4D00] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#09090B]"
      >
        SKIP TO CONTENT
      </a>

      <Navbar onNavigate={handleNavigate} onMenuOpenChange={handleMenuOpenChange} />

      <main id="main-content">
        <Hero onExplore={handleNavigate} />
        <Projects />
        <Stack />
        <About />
        <Contact />
      </main>

      <Footer onBackToTop={() => handleNavigate(0)} />
    </div>
  );
}

export default App;

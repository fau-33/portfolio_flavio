import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import AboutAndStack from './components/AboutAndStack';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.from('[data-hero-reveal]', {
        clipPath: 'inset(0% 0% 100% 0%)',
        y: 28,
        duration: 0.95,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'clipPath,transform',
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="clip"]').forEach((element) => {
        gsap.from(element, {
          clipPath: 'inset(0% 0% 18% 0%)',
          opacity: 0.01,
          y: 24,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'clipPath,transform,opacity',
          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((hash: string) => {
    const target = document.querySelector<HTMLElement>(hash);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64 });
    } else {
      target.scrollIntoView({ behavior: 'auto' });
    }
  }, []);

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#0B0C0E] text-[#F2F2F0]">
      {/* Subtle procedural grain overlay */}
      <svg className="studio-grain" aria-hidden="true" width="100%" height="100%">
        <filter id="studio-noise-filter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#studio-noise-filter)" />
      </svg>

      <Navbar onNavigate={handleNavigate} />

      <main>
        <Hero onNavigate={handleNavigate} />
        <Projects />
        <AboutAndStack />
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

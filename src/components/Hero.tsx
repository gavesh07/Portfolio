import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { CanvasGrid } from './CanvasGrid';

interface HeroProps {
  onExplore: (target: string) => void;
}

export function Hero({ onExplore }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.js-hero-rule', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.9,
        stagger: 0.14,
        ease: 'expo.out',
        clearProps: 'transform',
      });

      gsap.from('.js-hero-line', {
        yPercent: 108,
        opacity: 0,
        duration: 0.95,
        stagger: 0.09,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.js-hero-fade', {
        y: 20,
        opacity: 0,
        duration: 0.75,
        stagger: 0.07,
        delay: 0.14,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.js-hero-axis', {
        y: 14,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        delay: 0.28,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const { hero } = PORTFOLIO_DATA;

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[calc(100svh-3.5rem)] flex-col justify-between overflow-hidden border-b border-white/[0.09] bg-[#09090B]"
    >
      <CanvasGrid />

      {/* Subtle architectural guide frame (absolute so it never pushes content down) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto hidden max-w-[1440px] px-5 sm:px-8 lg:block lg:px-12"
      >
        <div className="grid h-full grid-cols-12 border-x border-white/[0.04]">
          <div className="col-span-4 border-r border-white/[0.04]" />
          <div className="col-span-4 border-r border-white/[0.04]" />
          <div className="col-span-4" />
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-5 py-6 sm:px-8 sm:py-8 lg:px-12 lg:py-10">
        {/* Top telemetry row */}
        <div className="relative pb-4">
          <div className="js-hero-fade flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-[11px] tracking-[0.14em] text-[#8A8A93] sm:text-xs">
              <span className="text-[#FF4D00]">[</span>{' '}
              {hero.kicker.replace(/^\[|\]$/g, '').trim()}{' '}
              <span className="text-[#FF4D00]">]</span>
            </p>
            <span className="hidden font-mono text-[11px] tracking-[0.14em] text-[#8A8A93] sm:inline-block">
              INDEX // 00
            </span>
          </div>
          <div
            aria-hidden="true"
            className="js-hero-rule absolute bottom-0 left-0 h-px w-full bg-white/[0.09]"
          />
        </div>

        {/* Display headline & action cluster */}
        <div className="my-auto py-8 sm:py-10 lg:py-12">
          <h1 className="max-w-5xl text-[clamp(2.55rem,7.2vw,6.65rem)] font-semibold leading-[0.94] tracking-[-0.03em] text-[#F4F4F5]">
            <span className="block overflow-hidden pb-1">
              <span className="js-hero-line inline-block">
                {hero.headlineLead}{' '}
                <em className="font-serif font-normal italic tracking-[-0.01em] text-[#F4F4F5]">
                  {hero.headlineItalic}
                </em>
              </span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span className="js-hero-line inline-block">{hero.headlineTail}</span>
            </span>
          </h1>

          <p className="js-hero-fade mt-6 max-w-2xl text-base leading-relaxed text-[#8A8A93] sm:mt-8 sm:text-lg">
            {hero.subcopy}
          </p>

          <div className="js-hero-fade mt-7 flex flex-wrap items-center gap-3.5 sm:mt-9">
            <a
              href={hero.primaryAction.href}
              onClick={(e) => {
                e.preventDefault();
                onExplore(hero.primaryAction.href);
              }}
              className="group inline-flex items-center gap-3 rounded-none border border-[#FF4D00] bg-[#FF4D00] px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.14em] text-[#09090B] transition-[background-color,border-color,transform] duration-150 hover:border-[#ff6624] hover:bg-[#ff6624] active:scale-[0.98]"
            >
              <span>{hero.primaryAction.label}</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href={hero.secondaryAction.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-none border border-white/[0.14] bg-[#111114]/90 px-6 py-3.5 font-mono text-xs tracking-[0.14em] text-[#F4F4F5] transition-[border-color,color,transform] duration-150 hover:border-[#FF4D00] hover:text-[#FF4D00] active:scale-[0.98]"
            >
              <SiGithub className="h-4 w-4 text-[#8A8A93] transition-colors group-hover:text-[#FF4D00]" />
              <span>{hero.secondaryAction.label}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Bottom Swiss coordinate strip */}
        <div className="relative pt-4">
          <div
            aria-hidden="true"
            className="js-hero-rule absolute left-0 top-0 h-px w-full bg-white/[0.09]"
          />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-6">
            {hero.axisSpecs.map((spec) => (
              <div
                key={spec.code}
                className="js-hero-axis flex items-center justify-between font-mono text-[11px] tracking-[0.14em] text-[#8A8A93]"
              >
                <span>
                  <span className="text-[#FF4D00]">{spec.code}</span> // {spec.label}
                </span>
                <span className="h-1 w-1 bg-white/25" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

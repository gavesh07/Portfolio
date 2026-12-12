import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_DATA } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.js-about-kicker', {
        y: 14,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 88%',
          once: true,
        },
      });

      gsap.from('.js-about-title', {
        yPercent: 108,
        opacity: 0,
        duration: 0.9,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 88%',
          once: true,
        },
      });

      gsap.from('.js-about-rule', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.85,
        ease: 'expo.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 88%',
          once: true,
        },
      });

      gsap.from('.js-about-left', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.js-about-left',
          start: 'top 90%',
          once: true,
        },
      });

      gsap.from('.js-about-spec', {
        y: 14,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.js-about-specs',
          start: 'top 92%',
          once: true,
        },
      });

      gsap.from('.js-about-right', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.js-about-right',
          start: 'top 90%',
          once: true,
        },
      });

      gsap.from('.js-now-row', {
        y: 14,
        opacity: 0,
        duration: 0.55,
        stagger: 0.09,
        delay: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.js-about-right',
          start: 'top 88%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const { about } = PORTFOLIO_DATA;

  return (
    <section
      id="about"
      ref={sectionRef}
      className="border-b border-white/[0.09] bg-[#09090B]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="relative flex flex-wrap items-end justify-between gap-4 py-8 sm:py-10">
          <div>
            <p className="js-about-kicker font-mono text-[11px] tracking-[0.16em] text-[#FF4D00]">
              03 // ABOUT &amp; NOW
            </p>
            <h2 className="mt-2 overflow-hidden text-3xl font-semibold tracking-[-0.03em] text-[#F4F4F5] sm:text-4xl lg:text-5xl">
              <span className="js-about-title inline-block">Background &amp; Focus</span>
            </h2>
          </div>

          <span className="js-about-kicker font-mono text-xs tracking-[0.14em] text-[#8A8A93]">
            [ FUNDAMENTALS FIRST ]
          </span>

          <div
            aria-hidden="true"
            className="js-about-rule absolute bottom-0 left-0 h-px w-full bg-white/[0.09]"
          />
        </div>

        {/* Asymmetric 2-Column Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Bio Column */}
          <div className="js-about-left flex flex-col justify-between gap-10 py-8 sm:py-10 lg:col-span-7 lg:border-r lg:border-white/[0.09] lg:py-14 lg:pr-12">
            <div className="space-y-6">
              <p className="text-xl font-medium leading-snug tracking-[-0.02em] text-[#F4F4F5] sm:text-2xl lg:text-[1.75rem]">
                {about.lead}
              </p>

              <div className="space-y-4 text-sm leading-relaxed text-[#8A8A93] sm:text-base">
                {about.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="js-about-specs grid grid-cols-1 gap-4 border-t border-white/[0.09] pt-6 sm:grid-cols-3">
              {about.specs.map((spec) => (
                <div key={spec.label} className="js-about-spec space-y-1">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#8A8A93]">
                    {spec.label}
                  </p>
                  <p className="font-mono text-xs font-medium tracking-[0.06em] text-[#F4F4F5]">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right CURRENTLY / NOW Monospace Log Box */}
          <div className="js-about-right flex items-center border-t border-white/[0.09] py-8 sm:py-10 lg:col-span-5 lg:border-t-0 lg:py-14 lg:pl-10">
            <div className="w-full rounded-none border border-white/[0.09] bg-[#111114]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.09] px-5 py-3.5">
                <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.14em] text-[#F4F4F5]">
                  <span className="h-2 w-2 bg-[#FF4D00]" aria-hidden="true" />
                  <span>{about.nowTitle}</span>
                </div>
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#8A8A93]">
                  LOG // LIVE
                </span>
              </div>

              <dl className="divide-y divide-white/[0.09]">
                {about.nowLogs.map((entry) => (
                  <div key={entry.key} className="js-now-row space-y-1.5 px-5 py-4 sm:py-5">
                    <dt className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#FF4D00]">
                      {entry.key}
                    </dt>
                    <dd className="font-mono text-xs leading-relaxed text-[#F4F4F5] sm:text-sm">
                      {entry.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

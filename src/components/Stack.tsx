import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Monitor } from 'lucide-react';
import {
  SiArchlinux,
  SiC,
  SiCss,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiNeovim,
  SiPython,
  SiVercel,
} from 'react-icons/si';
import { PORTFOLIO_DATA, type StackIconKey } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

function renderStackIcon(iconKey: StackIconKey) {
  const iconClass =
    'h-4 w-4 shrink-0 text-[#8A8A93] transition-colors group-hover:text-[#FF4D00]';

  switch (iconKey) {
    case 'c':
      return <SiC className={iconClass} aria-hidden="true" />;
    case 'python':
      return <SiPython className={iconClass} aria-hidden="true" />;
    case 'javascript':
      return <SiJavascript className={iconClass} aria-hidden="true" />;
    case 'html5':
      return <SiHtml5 className={iconClass} aria-hidden="true" />;
    case 'css3':
      return <SiCss className={iconClass} aria-hidden="true" />;
    case 'git':
      return <SiGithub className={iconClass} aria-hidden="true" />;
    case 'archlinux':
      return <SiArchlinux className={iconClass} aria-hidden="true" />;
    case 'windows':
      return <Monitor className={iconClass} aria-hidden="true" />;
    case 'neovim':
      return <SiNeovim className={iconClass} aria-hidden="true" />;
    case 'vscode':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'vercel':
      return <SiVercel className={iconClass} aria-hidden="true" />;
  }
}

export function Stack() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.js-stack-kicker', {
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

      gsap.from('.js-stack-title', {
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

      gsap.from('.js-stack-rule', {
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

      gsap.utils.toArray<HTMLElement>('.js-stack-col').forEach((col) => {
        const colHead = col.querySelector('.js-stack-col-head');
        const items = col.querySelectorAll('.js-stack-item');

        if (colHead) {
          gsap.from(colHead, {
            y: 16,
            opacity: 0,
            duration: 0.6,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: col,
              start: 'top 90%',
              once: true,
            },
          });
        }

        if (items.length > 0) {
          gsap.from(items, {
            y: 16,
            opacity: 0,
            duration: 0.55,
            stagger: 0.055,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: col,
              start: 'top 88%',
              once: true,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const totalCount = PORTFOLIO_DATA.stack.reduce((acc, col) => acc + col.items.length, 0);

  return (
    <section
      id="stack"
      ref={sectionRef}
      className="border-b border-white/[0.09] bg-[#09090B]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="relative flex flex-wrap items-end justify-between gap-4 py-8 sm:py-10">
          <div>
            <p className="js-stack-kicker font-mono text-[11px] tracking-[0.16em] text-[#FF4D00]">
              02 // SYSTEM &amp; STACK
            </p>
            <h2 className="mt-2 overflow-hidden text-3xl font-semibold tracking-[-0.03em] text-[#F4F4F5] sm:text-4xl lg:text-5xl">
              <span className="js-stack-title inline-block">Core Tooling</span>
            </h2>
          </div>

          <span className="js-stack-kicker font-mono text-xs tracking-[0.14em] text-[#8A8A93]">
            [ {totalCount} MODULES ]
          </span>

          <div
            aria-hidden="true"
            className="js-stack-rule absolute bottom-0 left-0 h-px w-full bg-white/[0.09]"
          />
        </div>

        {/* 2-Column Architectural Grid with per-column & per-row cascade */}
        <div className="grid grid-cols-1 divide-y divide-white/[0.09] md:grid-cols-2 md:divide-x md:divide-y-0">
          {PORTFOLIO_DATA.stack.map((category) => (
            <div
              key={category.index}
              className="js-stack-col flex flex-col py-8 md:px-10 md:first:pl-0 md:last:pr-0 lg:py-10"
            >
              <div className="js-stack-col-head mb-6 flex items-center justify-between gap-4 border-b border-white/[0.09] pb-4">
                <h3 className="font-mono text-xs font-medium tracking-[0.14em] text-[#F4F4F5]">
                  {category.title}
                </h3>
                <span className="shrink-0 font-mono text-[11px] tracking-[0.14em] text-[#FF4D00]">
                  {category.index}
                </span>
              </div>

              <ul className="divide-y divide-white/[0.06]">
                {category.items.map((item) => (
                  <li
                    key={item.name}
                    className="js-stack-item group flex items-center justify-between gap-4 py-3.5 transition-colors"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      {renderStackIcon(item.icon)}
                      <span className="truncate text-sm font-medium text-[#F4F4F5] transition-colors group-hover:text-white sm:text-base">
                        {item.name}
                      </span>
                    </div>
                    <span className="shrink-0 whitespace-nowrap text-right font-mono text-[10px] tracking-[0.12em] text-[#8A8A93] sm:text-[11px]">
                      {item.note}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

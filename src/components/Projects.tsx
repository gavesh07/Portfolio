import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA, isPlaceholderValue } from '../data/portfolio';
import { ProjectPreviewFrame } from './ProjectPreviewFrame';

gsap.registerPlugin(ScrollTrigger);

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<string | null>(null);
  const [pinnedIndices, setPinnedIndices] = useState<string[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.js-projects-title', {
        yPercent: 100,
        opacity: 0,
        duration: 0.85,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 86%',
          once: true,
        },
      });

      gsap.from('.js-project-row', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.js-projects-list',
          start: 'top 86%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const togglePin = (index: string) => {
    setPinnedIndices((current) =>
      current.includes(index) ? current.filter((item) => item !== index) : [...current, index],
    );
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="border-b border-white/[0.09] bg-[#09090B]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.09] py-8 sm:py-10">
          <div>
            <p className="font-mono text-[11px] tracking-[0.16em] text-[#FF4D00]">
              01 // SELECTED WORK
            </p>
            <h2 className="mt-2 overflow-hidden text-3xl font-semibold tracking-[-0.03em] text-[#F4F4F5] sm:text-4xl lg:text-5xl">
              <span className="js-projects-title inline-block">Engineering Index</span>
            </h2>
          </div>

          <span className="font-mono text-xs tracking-[0.14em] text-[#8A8A93]">
            [ 0{PORTFOLIO_DATA.projects.length} ENTRIES ]
          </span>
        </div>

        {/* Full-width Architectural Rows */}
        <div className="js-projects-list divide-y divide-white/[0.09]">
          {PORTFOLIO_DATA.projects.map((project) => {
            const isPinned = pinnedIndices.includes(project.index);
            const isActive = hoveredIndex === project.index || isPinned;

            return (
              <article
                key={project.index}
                onMouseEnter={() => setHoveredIndex(project.index)}
                onMouseLeave={() =>
                  setHoveredIndex((curr) => (curr === project.index ? null : curr))
                }
                onClick={(event) => {
                  const target = event.target as HTMLElement;
                  if (target.closest('a, button')) return;
                  togglePin(project.index);
                }}
                className="js-project-row group grid cursor-pointer grid-cols-1 transition-colors hover:bg-[#111114]/45 lg:grid-cols-12"
              >
                {/* Left Split: Metadata, Summary, Stack & Links */}
                <div className="flex flex-col justify-between gap-6 py-8 sm:py-10 lg:col-span-7 lg:border-r lg:border-white/[0.09] lg:pr-10 xl:col-span-7">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3 font-mono text-xs tracking-[0.14em]">
                        <span className="text-[#FF4D00]">{project.index}</span>
                        <span className="text-white/20">/</span>
                        <span className="text-[#8A8A93]">{project.status}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => togglePin(project.index)}
                        aria-expanded={isPinned}
                        className={`inline-flex items-center rounded-none border px-3 py-1 font-mono text-[11px] tracking-[0.12em] transition-colors ${
                          isPinned
                            ? 'border-[#FF4D00] bg-[#FF4D00]/10 text-[#FF4D00]'
                            : 'border-white/[0.12] bg-[#111114] text-[#8A8A93] hover:border-[#FF4D00] hover:text-[#FF4D00]'
                        }`}
                      >
                        {isPinned ? 'CLOSE [-]' : 'PREVIEW [+]'}
                      </button>
                    </div>

                    <h3 className="text-2xl font-semibold tracking-[-0.025em] text-[#F4F4F5] transition-colors group-hover:text-white sm:text-3xl lg:text-[2.15rem]">
                      {project.title}
                    </h3>

                    <div className="max-w-2xl space-y-1.5">
                      <p className="text-sm font-medium text-[#F4F4F5]/90 sm:text-base">
                        {project.tagline}
                      </p>
                      <p className="text-sm leading-relaxed text-[#8A8A93]">
                        {project.details}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-5 pt-2">
                    {/* Monospace Stack Tags */}
                    <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
                      {project.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-none border border-white/[0.09] bg-[#111114] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[#8A8A93]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    {/* Direct Action Links */}
                    <div className="flex flex-wrap items-center gap-3">
                      {project.links.map((link) => {
                        const isPending = isPlaceholderValue(link.url);

                        if (isPending) {
                          return (
                            <span
                              key={link.label}
                              title={`Pending URL (${link.url}) — update in src/data/portfolio.ts`}
                              className="inline-flex cursor-default items-center gap-1.5 rounded-none border border-dashed border-white/[0.12] px-3.5 py-2 font-mono text-[11px] tracking-[0.12em] text-[#8A8A93]/75"
                            >
                              <span>{link.label}</span>
                              <span className="text-[10px] text-[#8A8A93]/60">// PENDING</span>
                            </span>
                          );
                        }

                        return (
                          <a
                            key={link.label}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/link inline-flex items-center gap-1.5 rounded-none border border-white/[0.14] bg-[#111114] px-4 py-2 font-mono text-xs tracking-[0.12em] text-[#F4F4F5] transition-colors hover:border-[#FF4D00] hover:text-[#FF4D00]"
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Right Split: Desktop Preview Frame (tightly fitted, zero dead void) */}
                <div className="hidden items-center py-8 lg:col-span-5 lg:flex lg:pl-8 xl:col-span-5">
                  <div className="relative w-full">
                    {/* Subtle centered standby indicator when not hovered/pinned */}
                    <div
                      aria-hidden={isActive}
                      className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
                        isActive ? 'opacity-0' : 'opacity-100'
                      }`}
                    >
                      <div className="flex items-center gap-3 border border-dashed border-white/[0.14] bg-[#111114]/70 px-4 py-2.5 font-mono text-[11px] tracking-[0.14em] text-[#8A8A93]">
                        <span className="h-1.5 w-1.5 bg-[#FF4D00]/80" />
                        <span>HOVER OR CLICK PREVIEW [+]</span>
                      </div>
                    </div>

                    {/* Revealed Preview Frame */}
                    <div
                      className={`transition-all duration-300 ease-out will-change-transform ${
                        isActive
                          ? 'translate-y-0 scale-100 opacity-100'
                          : 'pointer-events-none translate-y-1.5 scale-[0.985] opacity-0'
                      }`}
                    >
                      <ProjectPreviewFrame
                        project={project}
                        isColorActive={hoveredIndex === project.index || isPinned}
                      />
                    </div>
                  </div>
                </div>

                {/* Mobile/Tablet Preview (tight wrapper toggled via PREVIEW [+] / CLOSE [-]) */}
                {isPinned && (
                  <div className="pb-8 lg:hidden">
                    <ProjectPreviewFrame project={project} isColorActive={true} />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

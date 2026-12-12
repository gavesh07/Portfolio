import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface NavbarProps {
  onNavigate: (target: string | number) => void;
  onMenuOpenChange?: (open: boolean) => void;
}

function formatISTTime(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date);
}

export function Navbar({ onNavigate, onMenuOpenChange }: NavbarProps) {
  const [istTime, setIstTime] = useState<string>(() => formatISTTime(new Date()));
  const [activeHref, setActiveHref] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIstTime(formatISTTime(new Date()));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const progressEl = progressRef.current;
    if (!progressEl) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressEl,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            start: 0,
            end: 'max',
            scrub: 0.15,
          },
        },
      );
    }, headerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const sectionIds = PORTFOLIO_DATA.nav.map((item) => item.href.replace('#', ''));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: [0.1, 0.3, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));

    const handleScrollTop = () => {
      if (window.scrollY < 160) {
        setActiveHref('');
      }
    };
    window.addEventListener('scroll', handleScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollTop);
    };
  }, []);

  useEffect(() => {
    onMenuOpenChange?.(mobileOpen);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen, onMenuOpenChange]);

  useEffect(() => {
    if (!mobileOpen || !drawerRef.current) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.js-mobile-nav-item', {
        yPercent: 100,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
        ease: 'power4.out',
      });

      gsap.from('.js-mobile-nav-meta', {
        opacity: 0,
        y: 12,
        duration: 0.5,
        delay: 0.2,
        ease: 'expo.out',
      });
    }, drawerRef);

    return () => ctx.revert();
  }, [mobileOpen]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    target: string | number,
  ) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-50 w-full border-b border-white/[0.09] bg-[#09090B]/88 backdrop-blur-sm"
      >
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            href="#top"
            onClick={(e) => handleLinkClick(e, 0)}
            className="group inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-[#F4F4F5] transition-colors hover:text-[#FF4D00] sm:text-sm"
          >
            <span>GAVESH</span>
            <span className="text-[#FF4D00] transition-colors group-hover:text-[#F4F4F5]">//</span>
            <span>07</span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
            {PORTFOLIO_DATA.nav.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`group inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.14em] transition-colors ${
                    isActive ? 'text-[#F4F4F5]' : 'text-[#8A8A93] hover:text-[#F4F4F5]'
                  }`}
                >
                  <span
                    className={`transition-colors ${
                      isActive ? 'text-[#FF4D00]' : 'text-[#8A8A93]/70 group-hover:text-[#FF4D00]'
                    }`}
                  >
                    {item.index}
                  </span>
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <div
              className="flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-[#8A8A93] sm:text-xs"
              aria-label="Current Indian Standard Time"
            >
              <span className="relative flex h-2 w-2 items-center justify-center">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF4D00] opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#FF4D00]" />
              </span>
              <span className="text-[#F4F4F5] tabular-nums">IST {istTime}</span>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-overlay"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-none border border-white/[0.12] bg-[#111114] text-[#F4F4F5] transition-transform duration-150 hover:border-[#FF4D00] hover:text-[#FF4D00] active:scale-95 md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* 1px GPU scroll progress telemetry line */}
        <div
          ref={progressRef}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[1px] w-full origin-left scale-x-0 bg-[#FF4D00]"
        />
      </header>

      {mobileOpen && (
        <div
          id="mobile-navigation-overlay"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-x-0 bottom-0 top-14 z-40 flex flex-col justify-between border-t border-white/[0.09] bg-[#09090B] px-5 py-8 md:hidden"
        >
          <div className="space-y-1">
            <p className="js-mobile-nav-meta mb-6 font-mono text-[11px] tracking-[0.16em] text-[#8A8A93]">
              [ NAVIGATION INDEX ]
            </p>
            <nav className="divide-y divide-white/[0.09] border-y border-white/[0.09]">
              {PORTFOLIO_DATA.nav.map((item) => (
                <div key={item.href} className="overflow-hidden">
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className="js-mobile-nav-item flex items-baseline justify-between py-5 transition-colors hover:text-[#FF4D00]"
                  >
                    <span className="text-3xl font-semibold tracking-[-0.03em] text-[#F4F4F5]">
                      {item.label}
                    </span>
                    <span className="font-mono text-xs tracking-[0.14em] text-[#FF4D00]">
                      {item.index}
                    </span>
                  </a>
                </div>
              ))}
            </nav>
          </div>

          <div className="js-mobile-nav-meta flex items-center justify-between border-t border-white/[0.09] pt-5 font-mono text-[11px] tracking-[0.12em] text-[#8A8A93]">
            <span>{PORTFOLIO_DATA.brand.mark}</span>
            <span className="text-[#F4F4F5] tabular-nums">IST {istTime}</span>
          </div>
        </div>
      )}
    </>
  );
}

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PORTFOLIO_DATA, isPlaceholderValue } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const timeoutRef = useRef<number | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.js-contact-kicker', {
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

      gsap.from('.js-contact-title', {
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

      gsap.from('.js-contact-rule', {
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

      gsap.from('.js-contact-callout', {
        yPercent: 100,
        opacity: 0,
        duration: 0.9,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.js-contact-callout-wrap',
          start: 'top 90%',
          once: true,
        },
      });

      gsap.utils.toArray<HTMLElement>('.js-contact-item').forEach((item) => {
        gsap.from(item, {
          y: 24,
          opacity: 0,
          duration: 0.75,
          ease: 'power4.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: item,
            start: 'top 92%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(PORTFOLIO_DATA.contact.email);
    if (!ok) return;

    setCopied(true);
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2500);
  };

  return (
    <section id="contact" ref={sectionRef} className="bg-[#09090B]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="relative flex flex-wrap items-end justify-between gap-4 py-8 sm:py-10">
          <div>
            <p className="js-contact-kicker font-mono text-[11px] tracking-[0.16em] text-[#FF4D00]">
              04 // CONTACT
            </p>
            <h2 className="mt-2 overflow-hidden text-3xl font-semibold tracking-[-0.03em] text-[#F4F4F5] sm:text-4xl lg:text-5xl">
              <span className="js-contact-title inline-block">Initiate Signal</span>
            </h2>
          </div>

          <span className="js-contact-kicker font-mono text-xs tracking-[0.14em] text-[#8A8A93]">
            [ DIRECT CHANNELS ]
          </span>

          <div
            aria-hidden="true"
            className="js-contact-rule absolute bottom-0 left-0 h-px w-full bg-white/[0.09]"
          />
        </div>

        {/* Bold Closing Callout */}
        <div className="js-contact-callout-wrap overflow-hidden border-b border-white/[0.09] py-10 sm:py-14 lg:py-16">
          <p className="js-contact-callout max-w-4xl text-2xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#F4F4F5] sm:text-4xl lg:text-5xl">
            {PORTFOLIO_DATA.contact.callout}
          </p>
        </div>

        {/* Interactive Email Copy Trigger + Social Links */}
        <div className="grid grid-cols-1 divide-y divide-white/[0.09] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          {/* Copyable Email Trigger */}
          <div className="js-contact-item py-8 lg:col-span-7 lg:py-10 lg:pr-10">
            <p className="mb-3 font-mono text-[11px] tracking-[0.14em] text-[#8A8A93]">
              PRIMARY EMAIL // CLICK TO COPY
            </p>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-live="polite"
              className="group flex w-full flex-wrap items-center justify-between gap-4 rounded-none border border-white/[0.12] bg-[#111114] px-5 py-5 text-left transition-[border-color,transform] duration-150 hover:border-[#FF4D00] active:scale-[0.985] sm:px-6 sm:py-6"
            >
              <span className="break-all text-lg font-medium tracking-[-0.02em] text-[#F4F4F5] transition-colors group-hover:text-white sm:text-2xl lg:text-[1.75rem]">
                {PORTFOLIO_DATA.contact.email}
              </span>

              <span
                className={`inline-flex shrink-0 items-center gap-2 rounded-none border px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] transition-colors ${
                  copied
                    ? 'border-[#FF4D00] bg-[#FF4D00] font-semibold text-[#09090B]'
                    : 'border-white/[0.12] bg-[#09090B] text-[#8A8A93] group-hover:border-[#FF4D00] group-hover:text-[#FF4D00]'
                }`}
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'COPIED TO CLIPBOARD' : 'COPY EMAIL'}</span>
              </span>
            </button>
          </div>

          {/* Direct Links */}
          <div className="js-contact-item grid grid-cols-1 divide-y divide-white/[0.09] lg:col-span-5">
            {PORTFOLIO_DATA.contact.links.map((link) => {
              const isPending = isPlaceholderValue(link.url);

              if (isPending) {
                return (
                  <div
                    key={link.label}
                    title={`Update ${link.label} URL in src/data/portfolio.ts`}
                    className="flex items-center justify-between gap-4 py-6 lg:px-8 lg:py-8"
                  >
                    <div>
                      <p className="font-mono text-[11px] tracking-[0.14em] text-[#8A8A93]">
                        {link.label}
                      </p>
                      <p className="mt-1 font-mono text-sm text-[#8A8A93]/75">{link.handle}</p>
                    </div>
                    <span className="rounded-none border border-dashed border-white/[0.12] px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-[#8A8A93]/75">
                      URL PENDING
                    </span>
                  </div>
                );
              }

              return (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-6 transition-colors hover:bg-[#111114]/60 active:bg-[#111114] lg:px-8 lg:py-8"
                >
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.14em] text-[#8A8A93] transition-colors group-hover:text-[#FF4D00]">
                      {link.label}
                    </p>
                    <p className="mt-1 font-mono text-sm text-[#F4F4F5] sm:text-base">
                      {link.handle}
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-[#8A8A93] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF4D00]" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

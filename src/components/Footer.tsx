import { ArrowUp } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface FooterProps {
  onBackToTop: () => void;
}

export function Footer({ onBackToTop }: FooterProps) {
  return (
    <footer className="border-t border-white/[0.09] bg-[#09090B]">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-4 px-5 py-6 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <p className="font-mono text-[11px] tracking-[0.14em] text-[#8A8A93]">
          {PORTFOLIO_DATA.footer.copyright}
        </p>

        <p className="font-mono text-[11px] tracking-[0.14em] text-[#8A8A93]/80">
          {PORTFOLIO_DATA.footer.stackCredit}
        </p>

        <button
          type="button"
          onClick={onBackToTop}
          className="group inline-flex items-center gap-2 rounded-none border border-white/[0.12] bg-[#111114] px-3.5 py-2 font-mono text-[11px] tracking-[0.14em] text-[#F4F4F5] transition-[border-color,color,transform] duration-150 hover:border-[#FF4D00] hover:text-[#FF4D00] active:scale-[0.97]"
        >
          <span>{PORTFOLIO_DATA.footer.backToTop}</span>
          <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </footer>
  );
}

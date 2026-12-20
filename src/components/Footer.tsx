import { ArrowUpRight } from 'lucide-react';
import { PBPARTNERS_URL } from '../constants';

export function Footer() {
  return (
    <footer className="border-t border-charcoal/8">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-5 py-10 text-center sm:px-8 sm:py-12">
        <span className="font-serif text-lg text-charcoal">Mohit Gupta</span>
        <p className="text-xs text-slategray">
          &copy; 2026 Mohit Gupta &bull; Sidhi Vinayak Realty
        </p>
        <a
          href={PBPARTNERS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[11px] text-slategray underline-offset-4 transition-colors hover:text-gold hover:underline"
        >
          Insurance via PBPartners
          <ArrowUpRight size={11} strokeWidth={1.5} />
        </a>
      </div>
    </footer>
  );
}

import { ChevronDown } from 'lucide-react';
import { PBPARTNERS_URL } from '../constants';

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-gold/5 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-5xl px-5 pb-24 pt-32 sm:px-8 sm:pb-28">
        <div className="reveal reveal-visible inline-flex items-center gap-2 rounded-full border border-charcoal/10 bg-white/70 px-4 py-1.5 text-[11px] uppercase tracking-widest2 text-slategray">
          <span className="h-1 w-1 rounded-full bg-gold" />
          Delhi &bull; Gurugram
        </div>

        <h1 className="reveal reveal-visible mt-8 font-serif text-6xl leading-[1.05] text-charcoal sm:text-7xl md:text-8xl">
          Mohit
          <br />
          <span className="italic text-gold">Gupta</span>
        </h1>

        <p className="reveal reveal-visible mt-7 max-w-xl text-base leading-relaxed text-slategray sm:text-lg">
          Sales Specialist &mdash; Luxury Real Estate &amp; Trusted Insurance Advisory
        </p>

        <p className="reveal reveal-visible mt-4 text-[11px] uppercase tracking-widest2 text-charcoal/70 sm:text-xs">
          Trusted Advice &bull; Dream Spaces &bull; Lasting Value
        </p>

        <div className="reveal reveal-visible mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
          <a
            href="#realty"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-charcoal px-8 text-sm font-medium text-cream transition-all duration-300 hover:bg-black hover:shadow-lg hover:shadow-charcoal/20"
          >
            Explore Properties
            <ChevronDown size={16} strokeWidth={1.5} />
          </a>
          <a
            href={PBPARTNERS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-charcoal/15 bg-white/60 px-8 text-sm font-medium text-charcoal transition-all duration-300 hover:border-gold hover:text-gold"
          >
            Get Insurance Quote
          </a>
        </div>
      </div>
    </section>
  );
}

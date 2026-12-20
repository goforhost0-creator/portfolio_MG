import { Building2, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { PBPARTNERS_URL, WHATSAPP_SITE_VISIT_URL } from '../constants';

function DeveloperPartner({ name, tagline }: { name: string; tagline?: string }) {
  return (
    <div className="flex flex-col rounded-lg border border-charcoal/8 bg-cream px-4 py-3">
      <span className="text-[11px] font-semibold uppercase tracking-widest2 text-charcoal">{name}</span>
      {tagline && <span className="mt-1 text-[10px] italic text-slategray">{tagline}</span>}
    </div>
  );
}

export function Advisory() {
  return (
    <section id="realty" className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="reveal">
        <p className="text-[11px] uppercase tracking-widest2 text-gold">Two-Pillar Advisory</p>
        <h2 className="mt-4 font-serif text-4xl leading-tight text-charcoal sm:text-5xl">
          One relationship.
          <br />
          <span className="italic text-slategray">Two kinds of security.</span>
        </h2>
      </div>

      <div className="mt-12 grid gap-6 sm:mt-16 md:grid-cols-2">
        {/* Sidhi Vinayak Realty */}
        <article className="reveal group flex flex-col rounded-2xl border border-charcoal/10 bg-white p-8 transition-all duration-500 hover:border-gold/40 hover:shadow-xl hover:shadow-charcoal/5 sm:p-10">
          <div className="flex items-center justify-between">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/10 text-gold">
              <Building2 size={20} strokeWidth={1.5} />
            </span>
            <span className="text-[10px] uppercase tracking-widest2 text-slategray">Real Estate</span>
          </div>

          <h3 className="mt-8 font-serif text-3xl text-charcoal">Sidhi Vinayak Realty</h3>
          <p className="mt-4 text-sm leading-relaxed text-slategray sm:text-[15px]">
            Residential &amp; commercial properties across Delhi and Gurugram &mdash; from luxury residences to
            high-yield commercial spaces.
          </p>

          <div className="mt-8">
            <p className="text-[10px] uppercase tracking-widest2 text-slategray">Featured Developer Partners</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <DeveloperPartner name="DLF" />
              <DeveloperPartner name="TARC" tagline="Inspired by India" />
              <DeveloperPartner name="Unity Group" tagline="Since 1996" />
            </div>
          </div>

          <div className="mt-auto pt-8">
            <a
              href={WHATSAPP_SITE_VISIT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal transition-colors duration-300 hover:text-gold"
            >
              Schedule a Site Visit
              <ArrowUpRight
                size={16}
                strokeWidth={1.5}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </article>

        {/* Insurance Advisory */}
        <article className="reveal group flex flex-col rounded-2xl border border-charcoal/10 bg-white p-8 transition-all duration-500 hover:border-gold/40 hover:shadow-xl hover:shadow-charcoal/5 sm:p-10">
          <div className="flex items-center justify-between">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/10 text-gold">
              <ShieldCheck size={20} strokeWidth={1.5} />
            </span>
            <span className="text-[10px] uppercase tracking-widest2 text-slategray">Insurance</span>
          </div>

          <h3 className="mt-8 font-serif text-3xl text-charcoal">Insurance Advisory</h3>
          <p className="mt-2 text-xs uppercase tracking-widest2 text-gold">PBPartners</p>
          <p className="mt-4 text-sm leading-relaxed text-slategray sm:text-[15px]">
            Transparent, hassle-free health, life, and motor insurance solutions &mdash; tailored to your family&rsquo;s
            needs, with honest advice first.
          </p>

          <div className="mt-8 space-y-2">
            {['Health Insurance', 'Life Insurance', 'Motor Insurance'].map((item) => (
              <div key={item} className="flex items-center gap-3 text-sm text-slategray">
                <span className="h-px w-4 bg-gold/50" />
                {item}
              </div>
            ))}
          </div>

          <div className="mt-auto pt-8">
            <a
              href={PBPARTNERS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-charcoal/15 px-6 text-sm font-medium text-charcoal transition-all duration-300 hover:border-gold hover:text-gold"
            >
              Visit PBPartners Profile
              <ArrowUpRight size={15} strokeWidth={1.5} className="ml-1.5" />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}

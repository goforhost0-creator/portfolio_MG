import { Compass, Home, Gem } from 'lucide-react';

const VALUES = [
  {
    icon: Compass,
    title: 'Trusted Advice',
    body: 'Clear, unbiased guidance with zero hidden jargon.',
  },
  {
    icon: Home,
    title: 'Dream Spaces',
    body: 'Curated access to prime Delhi & Gurugram developments.',
  },
  {
    icon: Gem,
    title: 'Lasting Value',
    body: 'Long-term wealth protection through real estate & insurance.',
  },
];

export function WhyMohit() {
  return (
    <section className="border-t border-charcoal/8 bg-white/50">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="reveal">
          <p className="text-[11px] uppercase tracking-widest2 text-gold">Why Work With Mohit</p>
        </div>

        <div className="mt-12 grid gap-10 sm:mt-16 sm:grid-cols-3 sm:gap-8">
          {VALUES.map(({ icon: Icon, title, body }, index) => (
            <div key={title} className="reveal" style={{ transitionDelay: `${index * 120}ms` }}>
              <div className="flex items-center gap-3">
                <span className="font-serif text-2xl italic text-gold">0{index + 1}</span>
                <span className="h-px flex-1 bg-charcoal/10" />
                <Icon size={18} strokeWidth={1.5} className="text-charcoal/60" />
              </div>
              <h3 className="mt-5 font-serif text-2xl text-charcoal">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slategray">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5 sm:px-8 sm:py-7">
        <a href="#top" className="font-serif text-xl tracking-wide text-charcoal sm:text-2xl">
          Mohit Gupta
        </a>
        <span className="hidden text-[11px] uppercase tracking-widest2 text-slategray sm:block">
          Real Estate &amp; Insurance
        </span>
        <span className="font-serif text-sm italic text-gold sm:text-base">SVR</span>
      </div>
    </header>
  );
}

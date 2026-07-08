export function TrustBar() {
  const companies = [
    'BLABBLE',
    'NARRATIZE',
    'BOOSTED',
    'OPTIONS DEPTH',
    'UNICEF',
    'NHS',
  ];

  return (
    <section className="bg-[#1A1A40] py-6 sm:py-8 relative overflow-hidden">
      {/* Subtle top/bottom lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <p className="text-center text-[10px] uppercase tracking-[0.2em] text-white/50 font-semibold mb-4 sm:mb-5">
        Trusted by leaders and innovators
      </p>

      <div className="relative overflow-hidden">
        {/* Left fade mask */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#1A1A40] to-transparent z-10 pointer-events-none" />
        {/* Right fade mask */}
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#1A1A40] to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee flex gap-12 sm:gap-20 whitespace-nowrap">
          {[...companies, ...companies, ...companies].map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="text-sm sm:text-base font-bold text-white/25 tracking-[0.15em] uppercase hover:text-white/60 transition-colors duration-300 cursor-default"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
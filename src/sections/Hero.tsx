import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronDown } from 'lucide-react';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });

      tl.fromTo(
        titleRef.current,
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out' }
      )
        .fromTo(
          subtitleRef.current,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' },
          '-=0.6'
        )
        .fromTo(
          buttonsRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
          '-=0.4'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-end pb-20 sm:pb-28 overflow-hidden bg-[#08090F]"
    >
      {/* Video Background */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          poster=""
        >
          <source src="/videos/office-guy.mp4" type="video/mp4" />
        </video>
        {/* Dark overlay — cleaner, higher contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#08090F]/95 via-[#08090F]/85 to-[#08090F]/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08090F] via-transparent to-[#08090F]/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 sm:pt-28">
        <div className="max-w-[720px]">
          <h1
            ref={titleRef}
            className="text-[44px] sm:text-[60px] lg:text-[80px] font-bold text-white leading-[1.0] tracking-[-0.03em] mb-8"
          >
            We Deploy
            <br />
            <span className="text-sky-blue">Agentic AI</span> for
            <br />
            SMEs.
          </h1>

          <p
            ref={subtitleRef}
            className="text-base sm:text-lg text-white/60 leading-relaxed max-w-[520px] mb-10"
          >
            The kind that actually works. No flashy demos. No six-month pilots.
            We find the repetitive work that&apos;s costing you time and money,
            then build AI that handles it.
          </p>

          <div ref={buttonsRef} className="flex flex-wrap gap-4">
            <a
              href="/ai-basecamp"
              className="group inline-flex items-center px-7 py-3.5 bg-sky-blue text-navy text-sm font-bold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-sky-blue/30"
            >
              Join AI Basecamp Free
              <svg
                className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#how-we-work"
              className="inline-flex items-center px-7 py-3.5 bg-transparent text-white text-sm font-bold rounded-full border border-white/25 transition-all duration-300 hover:bg-white/10 hover:border-white/40"
            >
              Book AI Audit — $3,000
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <a href="#trust-bar" aria-label="Scroll down" className="flex flex-col items-center gap-2 text-white/40 hover:text-sky-blue transition-colors">
          <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
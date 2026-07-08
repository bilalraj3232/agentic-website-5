import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cta-content',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="final-cta"
      className="relative py-28 sm:py-36 lg:py-44 overflow-hidden"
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
          <source src="/videos/cta-bg.mp4" type="video/mp4" />
        </video>
        {/* Neutral dark overlay — no blue tint */}
        <div className="absolute inset-0 bg-[#08090F]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08090F] via-transparent to-[#08090F]/80" />
      </div>

      <div className="cta-content relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-[52px] font-bold text-white tracking-[-0.03em] mb-4 leading-[1.4]">
          Your board gave you the mandate.
        </h2>
        <h2 className="text-3xl sm:text-4xl lg:text-[52px] font-bold text-sky-blue tracking-[-0.03em] mb-8 leading-[1.4]">
          We&apos;ll give you the plan.
        </h2>

        <p className="text-base sm:text-lg text-white/40 mb-10 max-w-xl mx-auto leading-relaxed">
          14 days. $3,000. A prioritised AI roadmap your team can execute — or
          your money back.
        </p>
        <a
          href="#"
          className="inline-flex items-center px-10 py-4 bg-sky-blue text-navy text-sm font-bold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-sky-blue/30"
        >
          Book an AI Audit
        </a>
        <p className="mt-5">
          <a
            href="/ai-basecamp"
            className="text-sm text-sky-blue/70 hover:text-sky-blue transition-colors"
          >
            Or join AI Basecamp free →
          </a>
        </p>
      </div>
    </section>
  );
}
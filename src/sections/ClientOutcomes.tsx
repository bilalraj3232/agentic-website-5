import { useEffect, useRef, useState } from 'react';

function AnimatedStat({ value, suffix = '', label, sublabel }: {
  value: number;
  suffix?: string;
  label: string;
  sublabel: string;
}) {
  const [count, setCount] = useState(0);
  const started = useRef(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onScroll = () => {
      if (started.current) return;
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;

      if (inView) {
        started.current = true;
        const startTime = performance.now();

        const tick = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / 2000, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.floor(eased * value));

          if (progress < 1) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener('scroll', onScroll);
  }, [value]);

  return (
    <div ref={ref}>
      <p className="text-4xl sm:text-5xl lg:text-[56px] font-bold text-sky-blue leading-none mb-4">
        {count}<span className="text-xl sm:text-2xl font-medium text-sky-blue/70 ml-1">{suffix}</span>
      </p>
      <p className="text-sm text-white/60 leading-relaxed mb-4">{label}</p>
      <p className="text-[10px] uppercase tracking-[0.15em] text-white/30">{sublabel}</p>
    </div>
  );
}

const stats = [
  { value: 40, suffix: 'hrs/week', label: 'Freed up. The manual work your team spends on data entry, routing, and reporting — gone.', sublabel: 'Across client engagements' },
  { value: 2, suffix: 'weeks', label: 'From audit to first automation in production. Not months of planning — weeks of doing.', sublabel: 'Average implementation time' },
  { value: 3, suffix: '×', label: 'More orders processed after AI replaced a manual dispatch workflow entirely.', sublabel: 'Chughtai Lab — Healthcare' },
  { value: 100, suffix: '%', label: 'Of our projects ship on time and on budget. Since 2023. No asterisks.', sublabel: 'All engagements' },
];

export function ClientOutcomes() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, []);

  return (
    <section id="outcomes" className="relative py-24 sm:py-32 lg:py-40 overflow-hidden">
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
          <source src="/videos/stats-bg.mp4" type="video/mp4" />
        </video>
        {/* Neutral dark overlay — no blue tint */}
        <div className="absolute inset-0 bg-[#08090F]/50" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#08090F]/90 via-transparent to-[#08090F]/80" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 lg:mb-20">
          <p className="text-sm uppercase tracking-[0.2em] text-sky-blue font-semibold mb-4">
            What Our Clients Gain
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-bold text-white tracking-[-0.03em] mb-4 leading-tight">
            The typical client outcome.
          </h2>
          <p className="text-base text-white/40 max-w-2xl leading-relaxed">
            Real numbers from real engagements. Here&apos;s what working with
            The Agentic looks like.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.sublabel}
              className="rounded-2xl p-6 sm:p-8 bg-white/[0.03] border border-white/10 hover:border-sky-blue/30 transition-colors duration-300 backdrop-blur-sm"
            >
              <AnimatedStat
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                sublabel={stat.sublabel}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
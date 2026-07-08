import { useEffect, useRef, useState } from 'react';
import { Quote } from 'lucide-react';

function AnimatedNumber({ end, start = 0, suffix = '', duration = 2000 }: {
  end: number;
  start?: number;
  suffix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(start);
  const started = useRef(false);
  const ref = useRef<HTMLSpanElement>(null);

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
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(start + (end - start) * eased);
          setCount(current);

          if (progress < 1) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener('scroll', onScroll);
  }, [start, end, duration]);

  return (
    <span ref={ref} className="inline-block">
      {count}{suffix}
    </span>
  );
}

export function OriginStory() {
  return (
    <section id="origin-story" style={{ backgroundColor: '#111122' }} className="py-20 sm:py-28 lg:py-32 relative overflow-hidden">
      {/* Subtle background accent */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full pointer-events-none opacity-[0.03]"
        style={{
          background: 'radial-gradient(circle, #00A8E8 0%, transparent 70%)',
          filter: 'blur(100px)',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Label */}
        <p className="text-[13px] uppercase tracking-[0.2em] text-[#00A8E8] font-semibold mb-10 text-center">
          The Origin Story
        </p>

        {/* Big Quote */}
        <div className="relative mb-12">
          <Quote className="absolute -top-4 -left-2 sm:-left-6 w-10 h-10 sm:w-14 sm:h-14 text-[#00A8E8]/10 rotate-180" />
          <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-bold text-white leading-[1.15] tracking-tight text-center">
            &ldquo;I took my own company from 87 employees to 58. Same output. Less chaos.&rdquo;
          </h2>
        </div>

        {/* Body text */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-base sm:text-lg text-white/45 leading-relaxed mb-6">
            We were 87 people drowning in the same manual work every SME runs
            on — data entry, status updates, report generation, handoff after
            handoff. AI didn&apos;t just trim the headcount. It eliminated
            entire categories of work nobody should have been doing in the
            first place.
          </p>
          <p className="text-base sm:text-lg text-white/45 leading-relaxed">
            If your board handed you an AI mandate, you&apos;re facing the same
            question we faced: what do I automate first? We answer that in 14
            days.
          </p>
        </div>

        {/* Founder Card */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <div className="w-14 h-14 rounded-full overflow-hidden ring-2 ring-[#00A8E8]/20 ring-offset-2 ring-offset-[#111122]">
            <img
              src="/founder-avatar.jpg"
              alt="Moeed Ejaz Khan"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="text-left">
            <p className="text-sm font-bold text-white">Moeed Ejaz Khan</p>
            <p className="text-xs text-white/35">CEO &amp; Founder, The Agentic</p>
          </div>
        </div>

        {/* Divider */}
        <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#00A8E8]/30 to-transparent mx-auto mb-14" />

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Stat 1 */}
          <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 sm:p-8 text-center hover:border-[#00A8E8]/20 transition-all duration-300 group">
            <div className="text-3xl sm:text-4xl font-bold text-[#00A8E8] leading-none mb-2 group-hover:scale-105 transition-transform duration-300">
              87 <span className="text-[#00A8E8]/40">→</span> <AnimatedNumber end={58} />
            </div>
            <p className="text-[11px] uppercase tracking-[0.15em] text-white/30">Team reduced. Same output.</p>
          </div>

          {/* Stat 2 */}
          <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 sm:p-8 text-center hover:border-[#00A8E8]/20 transition-all duration-300 group">
            <div className="text-3xl sm:text-4xl font-bold text-[#00A8E8] leading-none mb-2 group-hover:scale-105 transition-transform duration-300">
              <AnimatedNumber end={70} suffix="%" />
            </div>
            <p className="text-[11px] uppercase tracking-[0.15em] text-white/30">Less manual work</p>
          </div>

          {/* Stat 3 */}
          <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 sm:p-8 text-center hover:border-[#00A8E8]/20 transition-all duration-300 group">
            <div className="text-3xl sm:text-4xl font-bold text-[#00A8E8] leading-none mb-2 group-hover:scale-105 transition-transform duration-300">
              2023
            </div>
            <p className="text-[11px] uppercase tracking-[0.15em] text-white/30">In production GenAI</p>
          </div>

          {/* Stat 4 */}
          <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 sm:p-8 text-center hover:border-[#00A8E8]/20 transition-all duration-300 group">
            <div className="text-3xl sm:text-4xl font-bold text-[#00A8E8] leading-none mb-2 group-hover:scale-105 transition-transform duration-300">
              UNICEF
            </div>
            <p className="text-[11px] uppercase tracking-[0.15em] text-white/30">Deployed clients</p>
          </div>
        </div>
      </div>
    </section>
  );
}
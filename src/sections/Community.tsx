import { ClipboardCheck, Calendar, TrendingDown, Users, ArrowRight, CheckCircle2 } from 'lucide-react';

const features = [
  {
    icon: ClipboardCheck,
    title: 'Readiness Scorecard',
    description: 'Know exactly where you stand and what to fix first.',
  },
  {
    icon: Calendar,
    title: 'Weekly live sessions',
    description: 'Working calls where you bring real work and leave unstuck.',
  },
  {
    icon: TrendingDown,
    title: 'The 87\u219258 framework',
    description: 'Rank your opportunities and pick the highest-leverage move.',
  },
  {
    icon: Users,
    title: 'The community',
    description: 'A room of SME leaders deploying AI right now.',
  },
  {
    icon: ArrowRight,
    title: 'Path to the AI Audit',
    description: "Go five levels deeper when you're ready. Only if it fits.",
  },
];

export function Community() {
  return (
    <section id="community" className="bg-white pt-12 sm:pt-16 lg:pt-20 pb-24 sm:pb-32 lg:pb-40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 relative">
          {/* Vertical divider */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gray-200 to-transparent" />

          {/* Left: Title + Stats + CTA */}
          <div className="gsap-reveal lg:pr-16">
            <p className="text-sm uppercase tracking-[0.2em] text-sky-blue font-semibold mb-4">
             AI Basecamp
          </p>
          
            <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-bold text-navy tracking-[-0.03em] mb-6 leading-tight">
              This isn&apos;t a course. It&apos;s a{' '}
              <span className="text-gradient">community</span>.
            </h2>
            <p className="text-base text-charcoal/60 leading-[1.7] mb-10">
              Most companies spend 6 months debating where to start with AI. AI
              Basecamp is a free community that replaces that with weekly live
              work sessions and a real win in 30 days.
            </p>

            <div className="flex gap-10 sm:gap-14 mb-10">
              {[
                { value: '30', label: 'Days to ship' },
                { value: 'Weekly', label: 'Live Sessions' },
                { value: '$0', label: 'Cost' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl sm:text-4xl font-bold text-sky-blue">{stat.value}</p>
                  <p className="text-[10px] uppercase tracking-[0.15em] text-cool-gray mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            <a
              href="/ai-basecamp"
              className="inline-flex items-center px-7 py-3.5 bg-sky-blue text-navy text-sm font-bold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-sky-blue/30 mb-4"
            >
              Join AI Basecamp
              <CheckCircle2 className="ml-2 w-4 h-4" />
            </a>

            <p className="text-sm text-cool-gray mt-4">
              Attended by executives from UNICEF, NHS, and 40+ SMEs across 12
              industries.
            </p>
          </div>

          {/* Right: What's Inside list */}
          <div className="gsap-reveal lg:pl-16">
            <p className="text-sm uppercase tracking-[0.2em] text-sky-blue font-semibold mb-4">
             What&apos;s Inside
          </p>
            
            <div className="space-y-0">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="flex gap-5 py-6 border-b border-gray-100 group"
                  >
                    <div className="flex-shrink-0 w-11 h-11 rounded-xl border border-sky-blue/20 flex items-center justify-center transition-all duration-300 group-hover:bg-sky-blue group-hover:border-sky-blue group-hover:shadow-md group-hover:shadow-sky-blue/20">
                      <Icon className="w-5 h-5 text-sky-blue transition-colors duration-300 group-hover:text-navy" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-navy mb-1">{feature.title}</p>
                      <p className="text-sm text-charcoal/50">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
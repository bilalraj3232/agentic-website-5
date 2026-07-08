import { Play, Search, Code2 } from 'lucide-react';

const tiers = [
  {
    badge: 'Free',
    number: '01',
    title: 'AI Basecamp',
    description: 'Free community of SME leaders. Ship your first AI win in 30 days.',
    meta: 'Free · Weekly sessions · Community',
    cta: 'Join Free',
    ctaHref: '/ai-basecamp',
    icon: Play,
  },
  {
    badge: 'Most Popular',
    number: '02',
    title: 'The AI Audit',
    description: 'We map your operation and find where AI saves the most time and money.',
    meta: '14 days · Fixed price · $3,000',
    cta: 'Book Audit',
    ctaHref: '/ai-audit',
    icon: Search,
  },
  {
    badge: 'Custom',
    number: '03',
    title: 'AI Build',
    description: '2–3 automations built and deployed into your systems. Production-ready.',
    meta: 'Custom scope · $15K–$75K',
    cta: 'Scope Build',
    ctaHref: '#final-cta',
    icon: Code2,
  },
];

export function HowWeWork() {
  return (
    <section id="how-we-work" className="bg-[#f8fafc] py-14 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-8 sm:mb-10">
          <p className="text-[13px] uppercase tracking-[0.2em] text-[#00A8E8] font-semibold mb-3">
            How We Work Together
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1A1A40] tracking-tight mb-3 leading-tight">
            A ladder, not a leap.
          </h2>
          <p className="text-sm text-[#1A1A40]/50 max-w-lg leading-relaxed">
            We understand your business before recommending a single tool. Here&apos;s the path.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-4">
  {tiers.map((tier) => {
    const Icon = tier.icon;
    const isPopular = tier.badge === 'Most Popular';

    return (
      <div
        key={tier.number}
        className={`group relative rounded-xl p-5 sm:p-6 transition-all duration-300 hover:-translate-y-2 ${
          isPopular
            ? 'bg-white border-2 border-[#00A8E8]/30 shadow-[0_4px_20px_rgba(0,168,232,0.1)] hover:shadow-[0_12px_40px_rgba(0,168,232,0.2)]'
            : 'bg-white border border-[#1A1A40]/15 shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:border-[#00A8E8]/30 hover:shadow-[0_12px_40px_rgba(0,168,232,0.12)]'
        }`}
      >
        {/* Top accent line */}
        <div className={`absolute top-0 left-4 right-4 h-[2px] rounded-full ${isPopular ? 'bg-gradient-to-r from-[#00A8E8]/60 to-transparent opacity-100' : 'bg-gradient-to-r from-[#00A8E8]/40 to-transparent opacity-0 group-hover:opacity-100'} transition-opacity duration-300`} />

        {/* Badge */}
        <span
          className={`inline-block text-[9px] font-bold uppercase tracking-[0.15em] px-2.5 py-1 rounded-full mb-4 ${
            isPopular
              ? 'bg-[#00A8E8] text-white'
              : 'bg-[#1A1A40]/5 text-[#1A1A40]/50'
          }`}
        >
          {tier.badge}
        </span>

        {/* Icon + Number */}
        <div className="flex items-center gap-3 mb-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${isPopular ? 'bg-[#00A8E8]/10' : 'bg-[#1A1A40]/5'}`}>
            <Icon className="w-5 h-5 text-[#00A8E8]" />
          </div>
          <span className="text-[10px] text-[#1A1A40]/25 font-medium">{tier.number}</span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-[#1A1A40] mb-2 transition-colors duration-300 group-hover:text-[#00A8E8]">{tier.title}</h3>

        {/* Description */}
        <p className="text-xs text-[#1A1A40]/60 leading-relaxed mb-3">{tier.description}</p>

        {/* Meta */}
        <p className="text-[11px] font-semibold text-[#00A8E8] mb-4">{tier.meta}</p>

        {/* CTA */}
        <a
          href={tier.ctaHref}
          className={`block text-center text-xs font-bold py-2.5 px-4 rounded-full transition-all duration-300 ${
            isPopular
              ? 'bg-[#00A8E8] text-white hover:shadow-lg hover:shadow-[#00A8E8]/30 hover:scale-[1.02]'
              : 'bg-[#1A1A40]/5 text-[#1A1A40] border border-[#1A1A40]/10 hover:bg-[#00A8E8] hover:text-white hover:border-[#00A8E8]'
          }`}
        >
          {tier.cta}
        </a>
      </div>
    );
  })}
</div>
      </div>
    </section>
  );
}
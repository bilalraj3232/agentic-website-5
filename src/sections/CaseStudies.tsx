import { ArrowUpRight, Stethoscope, Sparkles, Globe, Truck } from 'lucide-react';

const caseStudies = [
  {
    industry: 'Healthcare',
    client: 'Chughtai Lab',
    description: 'AI-powered routing system. Orders tripled in 30 days.',
    metric: '3×',
    metricLabel: 'Orders processed',
    icon: Stethoscope,
  },
  {
    industry: 'Creative AI',
    client: 'Narratize',
    description: 'Complete AI content pipeline from ideation to publication.',
    metric: '10×',
    metricLabel: 'Content output',
    icon: Sparkles,
  },
  {
    industry: 'Global Health',
    client: 'UNICEF',
    description: 'AI readiness audit across 12 departments. 6-month roadmap delivered.',
    metric: '12',
    metricLabel: 'Departments audited',
    icon: Globe,
  },
  {
    industry: 'Logistics',
    client: 'Maxab',
    description: 'Automated data entry, routing, and reporting workflows.',
    metric: '40+',
    metricLabel: 'Hours saved weekly',
    icon: Truck,
  },
];

export function CaseStudies() {
  return (
    <section id="case-studies" className="bg-[#f8fafc] py-14 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-8 sm:mb-10">
          <p className="text-[13px] uppercase tracking-[0.2em] text-[#00A8E8] font-semibold mb-3">
            Case Studies
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1A1A40] tracking-tight mb-3 leading-tight">
            Real results, real clients.
          </h2>
          <p className="text-sm text-[#1A1A40]/50 max-w-lg leading-relaxed">
            Every engagement ends with measurable outcomes. Here&apos;s a snapshot of what we&apos;ve built.
          </p>
        </div>

        {/* Cards */}

<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
  {caseStudies.map((study) => (
    <a
      key={study.client}
      href={`/case-studies/${study.client.toLowerCase().replace(/\s+/g, '-')}`}
      className="group relative bg-white rounded-xl p-5 sm:p-6 border border-[#1A1A40]/15 shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-2 hover:border-[#00A8E8]/40 hover:shadow-[0_12px_40px_rgba(0,168,232,0.12)]"
    >
      {/* Top accent line - always visible */}
      <div className="absolute top-0 left-4 right-4 h-[2px] bg-gradient-to-r from-[#00A8E8]/40 to-transparent rounded-full" />

      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-[9px] uppercase tracking-[0.15em] text-[#00A8E8] font-semibold mb-1">
            {study.industry}
          </p>
          <h3 className="text-base font-bold text-[#1A1A40]">{study.client}</h3>
        </div>
        <div className="w-8 h-8 rounded-full bg-[#00A8E8] flex items-center justify-center shadow-md shadow-[#00A8E8]/20 transition-transform duration-300 group-hover:scale-110">
          <ArrowUpRight className="w-3.5 h-3.5 text-white" />
        </div>
      </div>

      <p className="text-xs text-[#1A1A40]/60 leading-relaxed mb-4">
        {study.description}
      </p>

      <div className="flex items-baseline gap-2 pt-4 border-t border-[#1A1A40]/8">
        <span className="text-2xl font-bold text-[#00A8E8]">{study.metric}</span>
        <span className="text-[10px] text-[#1A1A40]/40 uppercase tracking-wider font-medium">
          {study.metricLabel}
        </span>
      </div>
    </a>
  ))}
</div>
      </div>
    </section>
  );
}
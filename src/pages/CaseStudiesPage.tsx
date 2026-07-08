// src/pages/CaseStudiesPage.tsx
import { useState } from 'react';
import { ArrowRight, BarChart3, Clock, Users, Zap } from 'lucide-react';
import { Navbar } from '@/sections/Navbar';
import { Footer } from '@/sections/Footer';
import { caseStudiesData, getIndustries } from '@/data/caseStudies';

const iconMap: Record<string, React.ReactNode> = {
  Orders: <Zap size={16} />,
  'Time Saved': <Clock size={16} />,
  Team: <Users size={16} />,
  Growth: <BarChart3 size={16} />,
  Output: <Zap size={16} />,
  Speed: <Clock size={16} />,
  Resolution: <Users size={16} />,
  Response: <Clock size={16} />,
  Cases: <Zap size={16} />,
  'Report Time': <Clock size={16} />,
  Accuracy: <BarChart3 size={16} />,
  Anomalies: <Zap size={16} />,
  'Fuel Savings': <BarChart3 size={16} />,
  Delivery: <Clock size={16} />,
  Fleet: <Zap size={16} />,
  Tickets: <Users size={16} />,
  'Avg Response': <Clock size={16} />,
  CSAT: <Zap size={16} />,
};

export default function CaseStudiesPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const industries = getIndustries();

  const filtered = activeFilter === 'All'
    ? caseStudiesData
    : caseStudiesData.filter((c) => c.industry === activeFilter);

  return (
    <div className="min-h-screen bg-deep-blue text-white">
      <Navbar />

      {/* HERO — Compact, no excessive min-height */}
      <section className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-navy/50 to-deep-blue" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[11px] uppercase tracking-[0.2em] text-sky-blue font-semibold mb-6">
            Proof of Work
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6 leading-[1.1]">
            Case Studies
          </h1>
          <p className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
            Real engagements. Real outcomes. Here is what happens when agentic AI
            meets SME operations — no pilots, no proofs of concept, just shipped
            systems that run.
          </p>
        </div>
      </section>

      {/* FILTERS + GRID — Light, tight top padding */}
      <section className="bg-[#f8fafc] pt-8 sm:pt-10 pb-14 sm:pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-10 sm:mb-12">
            {industries.map((ind) => (
              <button
                key={ind}
                onClick={() => setActiveFilter(ind)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeFilter === ind
                    ? 'bg-sky-blue text-white shadow-lg shadow-sky-blue/25 hover:shadow-sky-blue/40'
                    : 'bg-white text-navy/60 border border-navy/10 hover:border-sky-blue/40 hover:text-sky-blue'
                }`}
              >
                {ind}
              </button>
            ))}
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-fr">
            {filtered.map((study) => (
              <a
                key={study.id}
                href={`/case-studies/${study.id}`}
                className="group relative bg-white rounded-xl p-5 sm:p-6 border border-navy/15 shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-2 hover:border-sky-blue/40 hover:shadow-[0_12px_40px_rgba(0,168,232,0.12)] flex flex-col h-full overflow-hidden"
              >
                {/* Top accent line */}
                <div className="absolute top-0 left-4 right-4 h-[2px] bg-gradient-to-r from-sky-blue/40 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Thumbnail */}
                {(() => {
                  const img = study.images?.gallery?.[0]
                    || study.images?.comparison
                    || study.images?.flow
                    || study.images?.dashboard
                    || study.images?.chat;
                  return img ? (
                    <div className="w-full h-36 mb-4 rounded-lg overflow-hidden bg-deep-blue relative">
                      <img
                        src={img}
                        alt={study.client}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-deep-blue/60 to-transparent" />
                    </div>
                  ) : null;
                })()}

                <div className="flex items-center justify-between mb-3">
                  <span className="text-[9px] uppercase tracking-[0.15em] text-sky-blue font-semibold">
                    {study.industry}
                  </span>
                  <span className="text-sm font-bold text-navy">
                    {study.client}
                  </span>
                </div>

                <h3 className="text-base font-bold text-navy leading-snug tracking-tight mb-3 group-hover:text-sky-blue transition-colors duration-300 min-h-[48px]">
                  {study.title}
                </h3>

                <p className="text-sm text-navy/50 leading-relaxed mb-4 line-clamp-3" style={{ height: '66px' }}>
                  {study.description}
                </p>

                <div className="flex gap-4 mb-4 pb-4 border-b border-navy/8 items-start" style={{ minHeight: '52px' }}>
                  {study.metrics.slice(0, 2).map((m, i) => (
                    <div key={i} className="flex-1 min-w-0">
                      <p className="text-xl font-bold text-sky-blue leading-none mb-1">{m.value}</p>
                      <p className="text-[10px] text-navy/40 uppercase tracking-wider">{m.label}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mb-4 min-h-[28px]">
                  {study.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-full text-[10px] uppercase tracking-wider text-navy/40 bg-surface border border-navy/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="inline-flex items-center text-xs font-bold text-sky-blue group-hover:text-navy transition-colors duration-300 mt-auto">
                  Read full case study
                  <ArrowRight size={14} className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </a>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-24">
              <p className="text-navy/40 text-lg">No case studies found for this industry yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* BOTTOM CTA — Dark */}
      <section className="py-20 sm:py-28 bg-navy/30 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-white tracking-tight mb-4 leading-tight">
            Want results like these?
          </h2>
          <p className="text-lg text-white/60 mb-10 max-w-xl mx-auto leading-relaxed">
            Every case study here started with the same 14-day AI Audit. Book
            yours and we will map your first automation.
          </p>
          <a
            href="/ai-audit"
            className="inline-flex items-center px-10 py-4 bg-sky-blue text-navy text-sm font-bold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-sky-blue/30"
          >
            Book an AI Audit — $3,000
            <ArrowRight size={16} className="ml-2" />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
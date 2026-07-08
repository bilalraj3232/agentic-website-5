// src/pages/CaseStudyDetail.tsx
import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowRight, X, Check } from 'lucide-react';
import { Navbar } from '@/sections/Navbar';
import { Footer } from '@/sections/Footer';
import { getCaseStudy } from '@/data/caseStudies';

export default function CaseStudyDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const study = getCaseStudy(id || '');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!study) {
    return (
      <div className="min-h-screen bg-deep-blue text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Case Study Not Found</h1>
          <button
            onClick={() => navigate('/case-studies')}
            className="text-sky-blue hover:text-white transition-colors"
          >
            ← Back to Case Studies
          </button>
        </div>
      </div>
    );
  }

  const initials = study.clientRole.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

  const InlineImage = ({ src, alt }: { src: string; alt: string }) => (
    <div className="my-6 sm:my-8">
      <img
        src={src}
        alt={alt}
        className="w-full rounded-2xl border border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.15)]"
        loading="lazy"
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-deep-blue text-white">
      <Navbar />

      {/* HERO — Dark */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-navy/50 to-deep-blue" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16">
          <p className="text-[11px] uppercase tracking-[0.2em] text-sky-blue font-semibold mb-6">
            {study.industry} — {study.client}
          </p>
          <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-snug mb-8">
            &ldquo;{study.quote}&rdquo;
          </blockquote>
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-sm font-bold text-white">
              {initials}
            </div>
            <div className="text-left">
              <p className="text-sm font-bold text-white">{study.clientRole}</p>
              <p className="text-xs text-white/40">{study.client}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CHALLENGE — Light */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] uppercase tracking-[0.2em] text-sky-blue font-semibold mb-4">The Challenge</p>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-navy tracking-tight mb-8 leading-tight">
            {study.challenge.headline}
          </h2>

          <p className="text-base text-charcoal/60 mb-6 leading-relaxed">
            {study.challenge.paragraphs[0]}
          </p>

          {study.id === 'chughtai-lab' && study.images?.gallery && study.images.gallery[0] && (
            <InlineImage src={study.images.gallery[0]} alt="Chughtai Lab riders" />
          )}
          {study.id === 'wellmeai' && study.images?.gallery && study.images.gallery[0] && (
            <InlineImage src={study.images.gallery[0]} alt="First responder" />
          )}
          {study.id === 'peer-ai' && study.images?.gallery && study.images.gallery[0] && (
            <InlineImage src={study.images.gallery[0]} alt="Team working on regulatory documents" />
          )}
          {study.id === 'doctor-notes' && study.images?.gallery && study.images.gallery[0] && (
            <InlineImage src={study.images.gallery[0]} alt="Doctor with patient and family" />
          )}
          {study.id === 'petsfirst' && study.images?.comparison && (
            <InlineImage src={study.images.comparison} alt="Traditional vs AI-powered support comparison" />
          )}

          {study.id === 'elm-street' && study.images?.gallery && study.images.gallery[0] && (
            <InlineImage src={study.images.gallery[0]} alt="BrokerBase dashboard with enriched data" />
          )}
          {study.id === 'mempals' && study.images?.gallery && study.images.gallery[0] && (
            <InlineImage src={study.images.gallery[0]} alt="Open book with study notes" />
          )}
          {study.id === 'squid-erp' && study.images?.gallery && study.images.gallery[0] && (
            <InlineImage src={study.images.gallery[0]} alt="Hand writing on a document" />
          )}
          {study.id === 'panopto' && study.images?.gallery && study.images.gallery[0] && (
            <InlineImage src={study.images.gallery[0]} alt="Modern enterprise office workspace" />
          )}
          {study.id === 'friendly-paws' && study.images?.gallery && study.images.gallery[0] && (
            <InlineImage src={study.images.gallery[0]} alt="AI chat booking conversation" />
          )}
          {study.id === 'narratize' && study.images?.gallery && study.images.gallery[0] && (
            <InlineImage src={study.images.gallery[0]} alt="Creative workspace with coffee and notebook" />
          )}
          {study.id === 'paradigm' && study.images?.gallery && study.images.gallery[0] && (
            <InlineImage src={study.images.gallery[0]} alt="Construction project search results dashboard" />
          )}
          {study.id === 'evo-systems' && study.images?.gallery && study.images.gallery[0] && (
            <InlineImage src={study.images.gallery[0]} alt="Team collaborating in office environment" />
          )}
          {study.id === 'cococure' && study.images?.gallery && study.images.gallery[0] && (
            <InlineImage src={study.images.gallery[0]} alt="Upscale restaurant interior dining room" />
          )}








          {study.id === 'hill-co-gem' && study.images?.gallery && study.images.gallery[0] && (
            <InlineImage src={study.images.gallery[0]} alt="AI content engine visualization" />
          )}
          {study.id === 'hill-co-research' && study.images?.gallery && study.images.gallery[0] && (
            <InlineImage src={study.images.gallery[0]} alt="Contact database on laptop" />
          )}
          {study.id === 'fine-jewelry-search' && study.images?.gallery && study.images.gallery[0] && (
            <InlineImage src={study.images.gallery[0]} alt="Visual search results on laptop" />
          )}
          {study.id === 'fine-jewelry-mfg' && study.images?.gallery && study.images.gallery[0] && (
            <InlineImage src={study.images.gallery[0]} alt="AI agent answering in Teams" />
          )}

          {study.challenge.paragraphs[1] && (
            <p className="text-base text-charcoal/60 mb-6 leading-relaxed">
              {study.challenge.paragraphs[1]}
            </p>
          )}

          {study.id === 'chughtai-lab' && study.images?.gallery && study.images.gallery[1] && (
            <InlineImage src={study.images.gallery[1]} alt="Blood sample collection" />
          )}
          {study.id === 'wellmeai' && study.images?.gallery && study.images.gallery[1] && (
            <InlineImage src={study.images.gallery[1]} alt="Person seeking support" />
          )}
          {study.id === 'peer-ai' && study.images?.gallery && study.images.gallery[1] && (
            <InlineImage src={study.images.gallery[1]} alt="Before workflow diagram" />
          )}
          {study.id === 'doctor-notes' && study.images?.gallery && study.images.gallery[1] && (
            <InlineImage src={study.images.gallery[1]} alt="Confused patient with papers" />
          )}
          {study.id === 'petsfirst' && study.images?.flow && (
            <InlineImage src={study.images.flow} alt="AI workflow automation flow" />
          )}

          {study.id === 'elm-street' && study.images?.gallery && study.images.gallery[1] && (
            <InlineImage src={study.images.gallery[1]} alt="Before and after spreadsheet comparison" />
          )}
          {study.id === 'mempals' && study.images?.gallery && study.images.gallery[1] && (
            <InlineImage src={study.images.gallery[1]} alt="Before MemPals workflow diagram" />
          )}
          {study.id === 'squid-erp' && study.images?.gallery && study.images.gallery[1] && (
            <InlineImage src={study.images.gallery[1]} alt="Before Estimate AI workflow diagram" />
          )}
          {study.id === 'panopto' && study.images?.gallery && study.images.gallery[1] && (
            <InlineImage src={study.images.gallery[1]} alt="AI SDR workflow steps cards" />
          )}
          {study.id === 'friendly-paws' && study.images?.gallery && study.images.gallery[1] && (
            <InlineImage src={study.images.gallery[1]} alt="Booking automation pipeline flow" />
          )}
          {study.id === 'narratize' && study.images?.gallery && study.images.gallery[1] && (
            <InlineImage src={study.images.gallery[1]} alt="Content workflow steps cards" />
          )}
          {study.id === 'paradigm' && study.images?.gallery && study.images.gallery[1] && (
            <InlineImage src={study.images.gallery[1]} alt="Microsoft Teams lead intelligence card" />
          )}
          {study.id === 'evo-systems' && study.images?.gallery && study.images.gallery[1] && (
            <InlineImage src={study.images.gallery[1]} alt="Order processing workflow steps" />
          )}
          {study.id === 'cococure' && study.images?.gallery && study.images.gallery[1] && (
            <InlineImage src={study.images.gallery[1]} alt="Before automation workflow diagram" />
          )}








          {study.id === 'hill-co-gem' && study.images?.gallery && study.images.gallery[1] && (
            <InlineImage src={study.images.gallery[1]} alt="AI Content Engine dashboard" />
          )}
          {study.id === 'hill-co-research' && study.images?.gallery && study.images.gallery[1] && (
            <InlineImage src={study.images.gallery[1]} alt="World map with research pins" />
          )}
          {study.id === 'fine-jewelry-mfg' && study.images?.gallery && study.images.gallery[1] && (
            <InlineImage src={study.images.gallery[1]} alt="Experts reviewing jewelry designs" />
          )}
          {study.id === 'fine-jewelry-mfg' && study.images?.gallery && study.images.gallery[2] && (
            <InlineImage src={study.images.gallery[2]} alt="AI knowledge agent on desktop monitor" />
          )}


          {study.challenge.paragraphs[2] && (
            <p className="text-base text-charcoal/60 mb-6 leading-relaxed">
              {study.challenge.paragraphs[2]}
            </p>
          )}

          {study.id === 'chughtai-lab' && study.images?.gallery && study.images.gallery[2] && (
            <InlineImage src={study.images.gallery[2]} alt="Before workflow" />
          )}

          {/* Before Tags — Blue Theme */}
          <div className="flex flex-wrap gap-3 mt-6">
            {study.challenge.beforeTags.map((tag) => (
              <span key={tag} className="px-4 py-2 rounded-full text-xs font-semibold text-sky-blue bg-sky-blue/10 border border-sky-blue/20">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTE 1 — Prominent Card */}
      {study.quotes[0] && (
        <section className="py-6 sm:py-8 bg-[#f8fafc]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white border border-navy/8 rounded-2xl p-8 sm:p-10 shadow-[0_8px_32px_rgba(0,168,232,0.08)] text-center relative overflow-hidden">
              {/* Subtle blue glow top */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-sky-blue/40 to-transparent" />
              <blockquote className="text-xl sm:text-2xl font-bold text-navy/80 leading-relaxed mb-6">
                &ldquo;{study.quotes[0].text}&rdquo;
              </blockquote>
              <p className="text-sm text-navy/40">{study.quotes[0].author} — {study.quotes[0].role}</p>
            </div>
          </div>
        </section>
      )}

      {/* SOLUTION — Light */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] uppercase tracking-[0.2em] text-sky-blue font-semibold mb-4">The Solution</p>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-navy tracking-tight mb-8 leading-tight">
            {study.solution.headline}
          </h2>
          <p className="text-base text-charcoal/60 mb-10 leading-relaxed">
            {study.solution.paragraph}
          </p>

          {study.id === 'chughtai-lab' && study.images?.gallery && study.images.gallery[3] && (
            <InlineImage src={study.images.gallery[3]} alt="Solution workflow" />
          )}
          {study.id === 'wellmeai' && study.images?.gallery && study.images.gallery[2] && (
            <InlineImage src={study.images.gallery[2]} alt="WellmeAI app screens" />
          )}
          {study.id === 'peer-ai' && study.images?.gallery && study.images.gallery[2] && (
            <InlineImage src={study.images.gallery[2]} alt="Solution architecture" />
          )}
          {study.id === 'doctor-notes' && study.images?.gallery && study.images.gallery[2] && (
            <InlineImage src={study.images.gallery[2]} alt="App screens" />
          )}
          {study.id === 'petsfirst' && study.images?.dashboard && (
            <InlineImage src={study.images.dashboard} alt="AI Support Dashboard with metrics" />
          )}

          {study.id === 'elm-street' && study.images?.gallery && study.images.gallery[2] && (
            <InlineImage src={study.images.gallery[2]} alt="AI enrichment pipeline visualization" />
          )}
          {study.id === 'mempals' && study.images?.gallery && study.images.gallery[2] && (
            <InlineImage src={study.images.gallery[2]} alt="MemPals solution steps cards" />
          )}
          {study.id === 'squid-erp' && study.images?.gallery && study.images.gallery[2] && (
            <InlineImage src={study.images.gallery[2]} alt="Estimate AI solution steps cards" />
          )}
          {study.id === 'panopto' && study.images?.gallery && study.images.gallery[2] && (
            <InlineImage src={study.images.gallery[2]} alt="Before and after Panopto comparison" />
          )}
          {study.id === 'friendly-paws' && study.images?.gallery && study.images.gallery[2] && (
            <InlineImage src={study.images.gallery[2]} alt="Bookings dashboard with growth metrics" />
          )}
          {study.id === 'narratize' && study.images?.gallery && study.images.gallery[2] && (
            <InlineImage src={study.images.gallery[2]} alt="Before and after content production comparison" />
          )}
          {study.id === 'paradigm' && study.images?.gallery && study.images.gallery[2] && (
            <InlineImage src={study.images.gallery[2]} alt="AI lead discovery pipeline architecture" />
          )}
          {study.id === 'evo-systems' && study.images?.gallery && study.images.gallery[2] && (
            <InlineImage src={study.images.gallery[2]} alt="Before and after Project Parse comparison" />
          )}
          {study.id === 'cococure' && study.images?.gallery && study.images.gallery[2] && (
            <InlineImage src={study.images.gallery[2]} alt="AI solution steps cards" />
          )}









          {study.id !== 'chughtai-lab' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
              {study.solution.steps.map((step) => (
                <div key={step.num} className="group relative bg-white border border-navy/10 rounded-2xl p-6 hover:border-sky-blue/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
                  <div className="absolute top-0 left-4 right-4 h-[2px] bg-gradient-to-r from-sky-blue/40 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <p className="text-[10px] text-sky-blue font-bold tracking-wider mb-4">{step.num}</p>
                  <h3 className="text-lg font-bold text-navy mb-3 group-hover:text-sky-blue transition-colors duration-300">{step.title}</h3>
                  <p className="text-sm text-charcoal/50 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          )}

          {study.solution.paragraphs.map((p, i) => (
            <div key={i}>
              <p className="text-base text-charcoal/60 mb-6 leading-relaxed">
                {p}
              </p>
              {study.id === 'chughtai-lab' && i === 0 && study.images?.gallery && study.images.gallery[4] && (
                <InlineImage src={study.images.gallery[4]} alt="Rider on the road" />
              )}
              {study.id === 'chughtai-lab' && i === 1 && study.images?.gallery && study.images.gallery[5] && (
                <InlineImage src={study.images.gallery[5]} alt="Operations dashboard" />
              )}
              {study.id === 'wellmeai' && i === 0 && study.images?.gallery && study.images.gallery[3] && (
                <InlineImage src={study.images.gallery[3]} alt="Peaceful rest" />
              )}
              {study.id === 'doctor-notes' && i === 0 && study.images?.gallery && study.images.gallery[3] && (
                <InlineImage src={study.images.gallery[3]} alt="Woman reviewing app on couch" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* QUOTE 2 — Prominent Card */}
      {study.quotes[1] && (
        <section className="py-6 sm:py-8 bg-[#f8fafc]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white border border-navy/8 rounded-2xl p-8 sm:p-10 shadow-[0_8px_32px_rgba(0,168,232,0.08)] text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-sky-blue/40 to-transparent" />
              <blockquote className="text-xl sm:text-2xl font-bold text-navy/80 leading-relaxed mb-6">
                &ldquo;{study.quotes[1].text}&rdquo;
              </blockquote>
              <p className="text-sm text-navy/40">{study.quotes[1].author} — {study.quotes[1].role}</p>
            </div>
          </div>
        </section>
      )}

      {/* RESULTS — Light */}
      <section className="pt-16 sm:pt-20 pb-10 sm:pb-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] uppercase tracking-[0.2em] text-sky-blue font-semibold mb-4">The Results</p>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-navy tracking-tight mb-8 leading-tight">
            {study.results.headline}
          </h2>
          <p className="text-base text-charcoal/60 mb-10 leading-relaxed">
            {study.results.paragraph}
          </p>

          {study.id === 'chughtai-lab' && study.images?.gallery && study.images.gallery[6] && (
            <InlineImage src={study.images.gallery[6]} alt="Before vs After comparison" />
          )}
          {study.id === 'wellmeai' && study.images?.gallery && study.images.gallery[4] && (
            <InlineImage src={study.images.gallery[4]} alt="User smiling at phone" />
          )}
          {study.id === 'peer-ai' && study.images?.gallery && study.images.gallery[3] && (
            <InlineImage src={study.images.gallery[3]} alt="Before vs After comparison" />
          )}
          {study.id === 'doctor-notes' && study.images?.gallery && study.images.gallery[4] && (
            <InlineImage src={study.images.gallery[4]} alt="Doctor with patient" />
          )}
          {study.id === 'petsfirst' && study.images?.chat && (
            <InlineImage src={study.images.chat} alt="PetsFirst AI chat conversation" />
          )}

          {study.id === 'elm-street' && study.images?.gallery && study.images.gallery[3] && (
            <InlineImage src={study.images.gallery[3]} alt="Elm Street analytics dashboard" />
          )}
          {study.id === 'mempals' && study.images?.gallery && study.images.gallery[3] && (
            <InlineImage src={study.images.gallery[3]} alt="Before and after MemPals comparison" />
          )}
          {study.id === 'squid-erp' && study.images?.gallery && study.images.gallery[3] && (
            <InlineImage src={study.images.gallery[3]} alt="Before and after Estimate AI comparison" />
          )}



          {study.id !== 'chughtai-lab' && study.id !== 'wellmeai' && study.id !== 'peer-ai' && study.id !== 'doctor-notes' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-14">
              <div className="relative bg-red-50 border border-red-200 rounded-2xl p-6 sm:p-8">
                <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-red-400/40 to-transparent rounded-full" />
                <p className="text-[10px] uppercase tracking-[0.2em] text-red-500 font-semibold mb-6">Before</p>
                <div className="space-y-4">
                  {study.results.beforeAfter.before.map((item) => (
                    <div key={item} className="flex items-center gap-3 border-b border-navy/5 pb-4 last:border-0 last:pb-0">
                      <X className="w-4 h-4 text-red-500 flex-shrink-0" />
                      <p className="text-sm text-navy/60">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative bg-emerald-50 border border-emerald-200 rounded-2xl p-6 sm:p-8">
                <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-emerald-400/40 to-transparent rounded-full" />
                <p className="text-[10px] uppercase tracking-[0.2em] text-emerald-600 font-semibold mb-6">After The Agentic</p>
                <div className="space-y-4">
                  {study.results.beforeAfter.after.map((item) => (
                    <div key={item} className="flex items-center gap-3 border-b border-navy/5 pb-4 last:border-0 last:pb-0">
                      <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                      <p className="text-sm text-navy/80">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Big Numbers / Key Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {study.results.bigNumbers.map((n, i) => (
              <div key={i} className="group relative bg-gradient-to-br from-sky-blue/[0.06] to-white border border-sky-blue/15 rounded-2xl p-6 sm:p-8 text-center shadow-[0_4px_16px_rgba(0,168,232,0.06)] hover:border-sky-blue/40 hover:shadow-[0_12px_40px_rgba(0,168,232,0.12)] hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                {/* Left accent bar */}
                <div className="absolute left-0 top-4 bottom-4 w-[3px] bg-gradient-to-b from-sky-blue to-sky-blue/30 rounded-r-full" />

                {/* Value */}
                <p className={`
                  font-extrabold text-sky-blue leading-none mb-3 tracking-tight
                  ${n.value.length <= 3 ? 'text-4xl sm:text-5xl' : ''}
                  ${n.value.length > 3 && n.value.length <= 6 ? 'text-3xl sm:text-4xl' : ''}
                  ${n.value.length > 6 ? 'text-2xl sm:text-3xl' : ''}
                `}>
                  {n.value}
                </p>

                {/* Label */}
                <p className="text-sm text-navy/50 font-medium leading-relaxed">{n.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTE 3 — Prominent Card */}
      {study.quotes[2] && (
        <section className="py-6 sm:py-8 bg-[#f8fafc]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white border border-navy/8 rounded-2xl p-8 sm:p-10 shadow-[0_8px_32px_rgba(0,168,232,0.08)] text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-sky-blue/40 to-transparent" />
              <blockquote className="text-xl sm:text-2xl font-bold text-navy/80 leading-relaxed mb-6">
                &ldquo;{study.quotes[2].text}&rdquo;
              </blockquote>
              <p className="text-sm text-navy/40">{study.quotes[2].author} — {study.quotes[2].role}</p>
            </div>
          </div>
        </section>
      )}

      {/* CONCLUSION — Light */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-navy tracking-tight mb-8 leading-tight">
            {study.conclusion.headline}
          </h2>
          {study.conclusion.paragraphs.map((p, i) => (
            <p key={i} className="text-base text-charcoal/60 mb-6 leading-relaxed">
              {p}
            </p>
          ))}
          {study.id === 'evo-systems' && study.images?.gallery && study.images.gallery[3] && (
            <InlineImage src={study.images.gallery[3]} alt="Team celebrating successful implementation" />
          )}
          {study.id === 'cococure' && study.images?.gallery && study.images.gallery[3] && (
            <InlineImage src={study.images.gallery[3]} alt="Before and after comparison" />
          )}



          {/* CTA Card — Prominent Blue */}
          <div className="mt-10 p-8 sm:p-12 bg-gradient-to-br from-navy to-[#1A1A40] border border-sky-blue/20 rounded-3xl text-center relative overflow-hidden shadow-[0_12px_48px_rgba(0,168,232,0.15)]">
            {/* Glow effect */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-sky-blue/20 rounded-full blur-3xl" />
            <div className="relative z-10">
              <p className="text-xl sm:text-2xl text-white font-bold mb-3">
                Have an idea worth building with AI?
              </p>
              <p className="text-base text-white/50 mb-8 max-w-lg mx-auto leading-relaxed">
                Tell us about your workflow. We&apos;ll show you what a custom AI system can do.
              </p>
              <a
                href="/ai-audit"
                className="inline-flex items-center px-10 py-4 bg-sky-blue text-navy text-sm font-bold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-sky-blue/40"
              >
                Book a discovery call
                <ArrowRight size={16} className="ml-2" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
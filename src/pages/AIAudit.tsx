import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Check, X, ArrowRight, Calendar, BarChart3, Search,
  ListOrdered, FileText, Clock, DollarSign, Users, Shield,
  Target, Zap,
} from 'lucide-react';
import { Navbar } from '@/sections/Navbar';
import { Footer } from '@/sections/Footer';

gsap.registerPlugin(ScrollTrigger);

function AnimatedNumber({ end, duration = 2000 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const started = useRef(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      if (started.current) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        started.current = true;
        const startTime = performance.now();
        const tick = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.floor(eased * end));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [end, duration]);

  return <span ref={ref} className="tabular-nums inline-block min-w-[2ch] text-right">{count}</span>;
}

export default function AIAudit() {
  useEffect(() => {
    window.scrollTo(0, 0);

    // Load Calendly widget
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    document.body.appendChild(script);

    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-label', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.2 });
      gsap.fromTo('.hero-title', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.4 });
      gsap.fromTo('.hero-desc', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: 0.6 });
      gsap.fromTo('.hero-cta', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: 0.8 });

      gsap.fromTo('.problem-card', { y: 60, opacity: 0, scale: 0.9 }, {
        y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.2)', stagger: 0.1,
        scrollTrigger: { trigger: '.problem-section', start: 'top 75%', toggleActions: 'play none none none' },
      });

      gsap.fromTo('.deliverable-card', { y: 70, opacity: 0, scale: 0.88 }, {
        y: 0, opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.3)', stagger: 0.12,
        scrollTrigger: { trigger: '.deliverables-section', start: 'top 75%', toggleActions: 'play none none none' },
      });

      gsap.fromTo('.why-card', { y: 50, opacity: 0, scale: 0.9 }, {
        y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.2)', stagger: 0.1,
        scrollTrigger: { trigger: '.why-section', start: 'top 75%', toggleActions: 'play none none none' },
      });

      gsap.fromTo('.faq-item', { y: 40, opacity: 0, scale: 0.92 }, {
        y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.3)', stagger: 0.08,
        scrollTrigger: { trigger: '.faq-section', start: 'top 80%', toggleActions: 'play none none none' },
      });

      gsap.fromTo('.cta-content', { y: 50, opacity: 0, scale: 0.95 }, {
        y: 0, opacity: 1, scale: 1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '.final-cta', start: 'top 85%', toggleActions: 'play none none none' },
      });
    });

    return () => {
      ctx.revert();
      document.body.removeChild(script);
    };
  }, []);

  const scrollToCalendar = () => {
    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0F0F2E] text-white">
      <Navbar />

      {/* HERO — DARK */}
      <section className="relative pt-28 pb-14 sm:pt-32 sm:pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A40]/50 to-[#0F0F2E]" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="hero-label text-[13px] uppercase tracking-[0.2em] text-[#00A8E8] font-semibold mb-4">
            The AI Audit — $3,000 Fixed Price
          </p>
          <h1 className="hero-title text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-5 leading-[1.1]">
            Know exactly where AI fits in your business in{' '}
            <span className="text-[#00A8E8]">14 days.</span>
          </h1>
          <p className="hero-desc text-base sm:text-lg text-white/50 max-w-2xl mx-auto mb-6 leading-relaxed">
            We map your operation, score your opportunities, and give you a prioritised roadmap your team can execute — not a list of software recommendations.
          </p>
          <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
            <button
              onClick={scrollToCalendar}
              className="inline-flex items-center px-8 py-4 bg-[#00A8E8] text-[#1A1A40] text-sm font-bold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#00A8E8]/30 cursor-pointer"
            >
              Book a Free Discovery Call <ArrowRight className="ml-2 w-4 h-4" />
            </button>
            <span className="text-xs text-white/40">30 minutes · No obligation</span>
          </div>
          <div className="flex items-center justify-center gap-6 text-xs text-white/30">
            <span className="inline-flex items-center"><Calendar className="w-3 h-3 mr-1" /> Max 4 audits per month</span>
            <span className="inline-flex items-center"><Users className="w-3 h-3 mr-1" /> 4–5 people from your team</span>
          </div>
          <p className="mt-6 text-xs text-white/20">
            Delivered for teams at UNICEF, NHS, Chughtai Lab, and 40+ SMEs across manufacturing, logistics, healthcare, and SaaS.
          </p>
        </div>
      </section>

      {/* THE PROBLEM — LIGHT */}
      <section className="problem-section py-14 sm:py-16 bg-[#f8fafc]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[13px] uppercase tracking-[0.2em] text-[#00A8E8] font-semibold mb-4">The Problem</p>
          <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-bold text-[#1A1A40] tracking-tight mb-6 leading-tight">
            You do not have an AI problem. You have a "where do I start?" problem.
          </h2>
          <p className="text-sm text-[#1A1A40]/50 mb-8 leading-relaxed">
            You have seen the demos. You have read the case studies. Your board wants a plan. But right now you are stuck between:
          </p>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {[
              'Buying tools before you know which processes to target',
              'Debating internally for months with no clear framework',
              'Wasting $4,000/month in senior team time on AI discussions',
              'The fear of investing in the wrong thing',
            ].map((item, i) => (
              <div key={i} className="problem-card group relative bg-white border border-[#1A1A40]/15 rounded-xl p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#00A8E8]/30 hover:shadow-[0_4px_20px_rgba(0,168,232,0.1)]">
                <div className="absolute top-0 left-4 right-4 h-[2px] bg-gradient-to-r from-[#00A8E8]/40 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#00A8E8]/5 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all duration-300 group-hover:bg-[#00A8E8]/10 group-hover:scale-110">
                    <X className="w-3 h-3 text-[#1A1A40]/30" strokeWidth={2.5} />
                  </div>
                  <p className="text-sm text-[#1A1A40]/70 leading-relaxed transition-colors duration-300 group-hover:text-[#1A1A40]">{item}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-base text-[#1A1A40]/80 font-medium text-center">
            The AI Audit replaces all of that with <span className="text-[#00A8E8]">14 days and a plan.</span>
          </p>
        </div>
      </section>

      {/* WHAT YOU GET — DARK */}
      <section className="deliverables-section py-14 sm:py-16 bg-[#0F0F2E]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-[13px] uppercase tracking-[0.2em] text-[#00A8E8] font-semibold mb-3">What You Get</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight">
              Five deliverables in 14 days. Not a single slide deck.
            </h2>
          </div>
          <div className="space-y-4">
            {[
              {
                days: 'Day 1–2',
                title: 'The Reality Check',
                desc: 'An honest conversation with your leadership team. We identify your top 5 time wasters, your 3 most error-prone processes, and the quick wins hiding in plain sight.',
                deliverable: 'One-Page Reality Check — top time wasters, error-prone processes, quick wins, hours that could be saved.',
                icon: Search,
              },
              {
                days: 'Day 3–7',
                title: 'Process Maps + Cost Analysis',
                desc: 'We pick your 3–5 highest-impact processes and map them step by step. Every pain point flagged. Every bottleneck costed.',
                deliverable: 'Process Maps with pain points marked in red, annual cost of current state, and "if automated" savings estimate.',
                icon: BarChart3,
              },
              {
                days: 'Day 8–9',
                title: 'Competitive Gap Analysis',
                desc: 'What are your competitors doing with AI? What off-the-shelf tools already exist? Where are you falling behind — and where can you leapfrog?',
                deliverable: 'Competitive Gap Analysis (2 pages) — what others are doing, available solutions, pricing, priority gaps.',
                icon: Target,
              },
              {
                days: 'Day 10–12',
                title: 'Prioritised Action List',
                desc: 'Every opportunity scored on three dimensions: Impact, Effort, and Readiness. Ranked. Sequenced. With budget requirements and expected ROI.',
                deliverable: 'Prioritised Action List — top 5 opportunities ranked with ROI. Delivered as a working Google Sheet you own.',
                icon: ListOrdered,
              },
              {
                days: 'Day 13–14',
                title: 'The Action Plan',
                desc: 'Your board-ready document. A 30-day sprint plan, 90-day roadmap, 12-month vision, budget breakdown, and success metrics. This is the plan your team executes on Day 15.',
                deliverable: 'The Action Plan (3–5 pages) — 30-day sprint, 90-day roadmap, 12-month vision, budget, success metrics.',
                icon: FileText,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="deliverable-card group relative bg-white/[0.03] border border-white/10 rounded-xl p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#00A8E8]/30 hover:shadow-[0_4px_20px_rgba(0,168,232,0.1)] hover:bg-white/[0.05]">
                  <div className="absolute top-0 left-4 right-4 h-[2px] bg-gradient-to-r from-[#00A8E8]/40 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 rounded-xl bg-[#00A8E8]/10 flex items-center justify-center transition-all duration-300 group-hover:bg-[#00A8E8]/20 group-hover:scale-110">
                        <Icon className="w-5 h-5 text-[#00A8E8]" />
                      </div>
                      <p className="text-[10px] text-[#00A8E8] font-bold mt-2 uppercase tracking-wider">{item.days}</p>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-white mb-2 transition-colors duration-300 group-hover:text-[#00A8E8]">{item.title}</h3>
                      <p className="text-xs text-white/45 leading-relaxed mb-3">{item.desc}</p>
                      <div className="bg-white/[0.03] rounded-lg p-3 border border-white/[0.06]">
                        <p className="text-[9px] uppercase tracking-[0.15em] text-[#00A8E8] font-semibold mb-1">Deliverable</p>
                        <p className="text-xs text-white/60 leading-relaxed">{item.deliverable}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY US — LIGHT */}
      <section className="why-section py-14 sm:py-16 bg-[#f8fafc]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-[13px] uppercase tracking-[0.2em] text-[#00A8E8] font-semibold mb-3">Why Us</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1A1A40] tracking-tight leading-tight">Why The Agentic AI Audit is different.</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { icon: DollarSign, title: 'Fixed Price', desc: '$3,000. No hourly billing. No scope creep. No surprises.' },
              { icon: Clock, title: '14 Days', desc: 'Two weeks. Not two months. Your team spends 4–5 hours total.' },
              { icon: Users, title: 'Built for SMEs', desc: 'Not enterprise consulting. We know what 50–500 person companies actually need.' },
              { icon: FileText, title: 'You Own Everything', desc: 'Google Sheets, Notion docs, PDFs. No proprietary software. No lock-in.' },
              { icon: Zap, title: 'Actionable, Not Theoretical', desc: 'Every recommendation includes: what to buy, who to hire, how to implement, and what ROI to expect.' },
              { icon: Shield, title: 'Money-Back Guarantee', desc: 'If you do not believe the audit was worth $3,000, we refund you. No questions.' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="why-card group relative bg-white border border-[#1A1A40]/15 rounded-xl p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#00A8E8]/30 hover:shadow-[0_4px_20px_rgba(0,168,232,0.1)]">
                  <div className="absolute top-0 left-4 right-4 h-[2px] bg-gradient-to-r from-[#00A8E8]/40 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="w-9 h-9 rounded-lg bg-[#00A8E8]/8 flex items-center justify-center mb-3 transition-all duration-300 group-hover:bg-[#00A8E8]/15 group-hover:scale-110">
                    <Icon className="w-4 h-4 text-[#00A8E8]" />
                  </div>
                  <h3 className="text-sm font-bold text-[#1A1A40] mb-1 transition-colors duration-300 group-hover:text-[#00A8E8]">{item.title}</h3>
                  <p className="text-xs text-[#1A1A40]/50 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ — DARK */}
      <section className="faq-section py-14 sm:py-16 bg-[#111122]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-[13px] uppercase tracking-[0.2em] text-[#00A8E8] font-semibold mb-3">FAQ</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-tight">Questions we get asked.</h2>
          </div>
          <div className="space-y-3">
            {[
              { q: 'What is the time commitment from my team?', a: '4–5 hours over 14 days. Two 90-minute workshops, one 30-minute review call, and async document review.' },
              { q: 'Do I need to prepare anything?', a: 'No. We bring the framework. You bring your operations knowledge. We do the rest.' },
              { q: 'What if I do not agree with the recommendations?', a: 'The audit is a conversation, not a dictation. We refine the plan based on your feedback before final delivery.' },
              { q: 'Can I use the audit to justify budget to my board?', a: 'Yes. Every recommendation includes cost, ROI, and implementation timeline. Board-ready by design.' },
              { q: 'What happens after the 14 days?', a: 'You can execute the plan yourself, hire us for implementation, or take it to any vendor. You own the roadmap.' },
              { q: 'Is the $3,000 really fixed?', a: 'Yes. No matter how complex your operation, the price is $3,000. We cap at 4 audits per month to maintain quality.' },
            ].map((faq, i) => (
              <div key={i} className="faq-item group bg-white/[0.03] border border-white/10 rounded-xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#00A8E8]/30 hover:shadow-[0_4px_20px_rgba(0,168,232,0.1)] hover:bg-white/[0.05]">
                <h3 className="text-sm font-bold text-white mb-2 transition-colors duration-300 group-hover:text-[#00A8E8]">{faq.q}</h3>
                <p className="text-xs text-white/40 leading-relaxed transition-colors duration-300 group-hover:text-white/60">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOOKING CTA — DARK */}
      <section id="book" className="final-cta py-14 sm:py-16 bg-[#0F0F2E]">
        <div className="cta-content max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight mb-4 leading-tight">
            Ready to know where AI fits in your business?
          </h2>
          <p className="text-base text-white/40 mb-2 max-w-xl mx-auto leading-relaxed">
            Book a free 30-minute discovery call. We will tell you if an AI Audit makes sense for your situation — no sales pitch, no obligation.
          </p>
          <p className="text-sm text-[#00A8E8] font-semibold mb-8">
            Only 4 spots per month. Next available: <AnimatedNumber end={12} /> days.
          </p>
          <button
            onClick={scrollToCalendar}
            className="inline-flex items-center px-10 py-4 bg-[#00A8E8] text-[#1A1A40] text-sm font-bold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#00A8E8]/30"
          >
            Book a Free Discovery Call <ArrowRight size={16} className="ml-2" />
          </button>
        </div>
      </section>

      {/* CALENDLY CALENDAR */}
      <section className="py-14 sm:py-16 bg-[#111122]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-4 leading-tight">
            Book a Free Discovery Call
          </h2>
          <p className="text-sm text-white/40 mb-8 max-w-xl mx-auto leading-relaxed">
            30 minutes. No obligation. We will tell you if an AI Audit makes sense for your situation.
          </p>
          <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-4 sm:p-6 overflow-hidden">
            <div
              className="calendly-inline-widget"
              data-url="https://calendly.com/moeedkhan-expert/30min"
              style={{ minWidth: '320px', height: '700px' }}
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
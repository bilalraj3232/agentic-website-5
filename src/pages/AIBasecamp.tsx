import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Check, X, ArrowRight, Users, MessageCircle, Target,
  Zap, Mail, Building2, Phone, User, CheckCircle,
} from 'lucide-react';
import { Navbar } from '@/sections/Navbar';
import { Footer } from '@/sections/Footer';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

export default function AIBasecamp() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    company: '',
    email: '',
    phone: '',
  });

  const whatYouGetRef = useRef<HTMLElement>(null);
  const whoForRef = useRef<HTMLElement>(null);
  const notForRef = useRef<HTMLElement>(null);
  const faqRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-label', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.2 });
      gsap.fromTo('.hero-title', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.4 });
      gsap.fromTo('.hero-desc', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: 0.6 });
      gsap.fromTo('.hero-badges', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: 0.8 });
      gsap.fromTo('.hero-form', { x: 60, opacity: 0, scale: 0.95 }, { x: 0, opacity: 1, scale: 1, duration: 1, ease: 'power3.out', delay: 0.5 });

      gsap.fromTo('.wyg-card', { y: 80, opacity: 0, scale: 0.85 }, {
        y: 0, opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.4)', stagger: 0.12,
        scrollTrigger: { trigger: whatYouGetRef.current, start: 'top 80%', toggleActions: 'play none none none' },
      });
      gsap.fromTo('.who-card', { y: 60, opacity: 0, scale: 0.9 }, {
        y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.2)', stagger: 0.1,
        scrollTrigger: { trigger: whoForRef.current, start: 'top 80%', toggleActions: 'play none none none' },
      });
      gsap.fromTo('.not-card', { y: 60, opacity: 0, scale: 0.9 }, {
        y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.2)', stagger: 0.1,
        scrollTrigger: { trigger: notForRef.current, start: 'top 80%', toggleActions: 'play none none none' },
      });
      gsap.fromTo('.faq-item', { y: 50, opacity: 0, scale: 0.92 }, {
        y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.3)', stagger: 0.08,
        scrollTrigger: { trigger: faqRef.current, start: 'top 80%', toggleActions: 'play none none none' },
      });
      gsap.fromTo('.cta-content', { y: 50, opacity: 0, scale: 0.95 }, {
        y: 0, opacity: 1, scale: 1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: ctaRef.current, start: 'top 85%', toggleActions: 'play none none none' },
      });
    });

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const response = await fetch('https://formspree.io/f/xrewjoqb', {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName: formData.fullName, company: formData.company, email: formData.email, phone: formData.phone, _gotcha: '' }),
      });
      if (response.ok) {
        setSubmitted(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        alert('Something went wrong. Please try again.');
      }
    } catch (error) {
      alert('Failed to submit. Please check your connection.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#0F0F2E] text-white flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center px-4 pt-32 pb-20">
          <div className="max-w-lg w-full text-center">
            <div className="w-16 h-16 rounded-full bg-[#00A8E8]/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-[#00A8E8]" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4 leading-tight">Application received.</h1>
            <p className="text-base text-[#00A8E8] font-semibold mb-4">We will review and get back to you within 24 hours.</p>
            <p className="text-sm text-white/40 mb-8 leading-relaxed">Check your inbox for a confirmation email. If you do not see it, check your spam folder.</p>
            <Link to="/" className="inline-flex items-center px-8 py-3 bg-[#00A8E8] text-[#1A1A40] text-sm font-bold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#00A8E8]/30">
              Back to Home <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F0F2E] text-white">
      <Navbar />

      {/* HERO - Dark */}
      <section className="relative pt-28 pb-14 sm:pt-32 sm:pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A40]/50 to-[#0F0F2E]" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-14 items-center">
            <div>
              <p className="hero-label text-[13px] uppercase tracking-[0.2em] text-[#00A8E8] font-semibold mb-4">AI Basecamp for SMEs</p>
              <h1 className="hero-title text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-5 leading-[1.1]">
                AI is powerful.<span className="text-[#00A8E8]"> It is also genuinely confusing.</span>
              </h1>
              <p className="hero-desc text-base sm:text-lg text-white/50 max-w-md mb-6 leading-relaxed">
                Make sense of it with other SME leaders in AI Basecamp — a free community where founders cut through the hype together, not alone.
              </p>
              <div className="hero-badges flex flex-wrap gap-3 mb-6">
                <span className="px-3 py-1.5 rounded-full text-[10px] uppercase tracking-wider text-white/40 bg-white/5 border border-white/10">Free to join</span>
                <span className="px-3 py-1.5 rounded-full text-[10px] uppercase tracking-wider text-white/40 bg-white/5 border border-white/10">Application required</span>
              </div>
              <p className="text-xs text-white/25">Attended by executives from UNICEF, NHS, Chughtai Lab, and 40+ SMEs</p>
            </div>

            <div className="hero-form bg-white/[0.03] border border-white/10 rounded-2xl p-5 sm:p-6 backdrop-blur-sm transition-all duration-300 hover:border-[#00A8E8]/40 hover:shadow-[0_0_40px_rgba(0,168,232,0.1)]">
              <div className="text-center mb-4">
                <h2 className="text-base font-bold text-white mb-0.5">Apply to Join AI Basecamp</h2>
                <p className="text-[11px] text-white/40">Free to join · Application required</p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                  <label htmlFor="fullName" className="block text-white/60 font-medium text-[11px] mb-1">Full Name <span className="text-red-400">*</span></label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/20" />
                    <input id="fullName" name="fullName" placeholder="Full Name" value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} className="w-full h-9 pl-9 pr-4 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-[#00A8E8] focus:ring-1 focus:ring-[#00A8E8]/20 transition-all duration-300 hover:border-white/25" required />
                  </div>
                </div>
                <div>
                  <label htmlFor="company" className="block text-white/60 font-medium text-[11px] mb-1">Company <span className="text-red-400">*</span></label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/20" />
                    <input id="company" name="company" placeholder="Company" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} className="w-full h-9 pl-9 pr-4 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-[#00A8E8] focus:ring-1 focus:ring-[#00A8E8]/20 transition-all duration-300 hover:border-white/25" required />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-white/60 font-medium text-[11px] mb-1">Email <span className="text-red-400">*</span></label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/20" />
                    <input id="email" name="email" type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full h-9 pl-9 pr-4 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-[#00A8E8] focus:ring-1 focus:ring-[#00A8E8]/20 transition-all duration-300 hover:border-white/25" required />
                  </div>
                </div>
                <div>
                  <label htmlFor="phone" className="block text-white/60 font-medium text-[11px] mb-1">Phone</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/20" />
                    <input id="phone" name="phone" type="tel" placeholder="Phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="w-full h-9 pl-9 pr-4 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-[#00A8E8] focus:ring-1 focus:ring-[#00A8E8]/20 transition-all duration-300 hover:border-white/25" />
                  </div>
                </div>
                <button type="submit" disabled={submitting} className="w-full h-9 bg-[#00A8E8] text-[#1A1A40] text-sm font-bold rounded-full transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-[#00A8E8]/30 disabled:opacity-50 disabled:cursor-not-allowed">
                  {submitting ? 'Submitting...' : 'Submit Application'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* What You Get - LIGHT with visible cards */}
      <section ref={whatYouGetRef} className="bg-[#f8fafc] py-14 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-[13px] uppercase tracking-[0.2em] text-[#00A8E8] font-semibold mb-3">What You Get</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1A1A40] tracking-tight leading-tight">What you get in AI Basecamp.</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Users, title: 'Weekly Live Sessions', desc: 'Every Tuesday, 30 min. No fluff. Real frameworks.' },
              { icon: MessageCircle, title: 'Private Community', desc: 'Slack group with 40+ SME leaders sharing wins and failures.' },
              { icon: Target, title: 'AI Playbooks', desc: 'Step-by-step guides for the most common SME automation use cases.' },
              { icon: Zap, title: 'Office Hours', desc: 'Monthly 1:1 with Moeed to review your AI roadmap.' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="wyg-card group relative bg-white border border-[#1A1A40]/10 rounded-xl p-5 sm:p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#00A8E8]/40 hover:shadow-[0_8px_30px_rgba(0,168,232,0.15)]">
                  <div className="absolute top-0 left-4 right-4 h-[2px] bg-gradient-to-r from-[#00A8E8]/60 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="w-10 h-10 rounded-xl bg-[#00A8E8]/8 flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-[#00A8E8]/15 group-hover:scale-110">
                    <Icon className="w-5 h-5 text-[#00A8E8]" />
                  </div>
                  <h3 className="text-sm font-bold text-[#1A1A40] mb-2 transition-colors duration-300 group-hover:text-[#00A8E8]">{item.title}</h3>
                  <p className="text-xs text-[#1A1A40]/50 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who It's For - DARK */}
      <section ref={whoForRef} className="py-14 sm:py-16 bg-[#0F0F2E]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-[13px] uppercase tracking-[0.2em] text-[#00A8E8] font-semibold mb-3">Who It Is For</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight">This is for SME leaders, not spectators.</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {[
              'You run an SME with 10–500 employees',
              'Your board asked about AI and you need answers',
              'You have budget to invest but no time to experiment',
              'You want to learn from people who have already shipped AI',
              'You are tired of generic AI webinars with no actionable output',
              'You want a community, not a course',
            ].map((text, i) => (
              <div key={i} className="who-card group flex items-start gap-3 bg-white/[0.03] border border-white/10 rounded-xl p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#00A8E8]/40 hover:shadow-[0_4px_20px_rgba(0,168,232,0.1)] hover:bg-white/[0.05]">
                <div className="w-6 h-6 rounded-full bg-[#00A8E8]/10 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all duration-300 group-hover:bg-[#00A8E8]/20 group-hover:scale-110">
                  <Check className="w-3.5 h-3.5 text-[#00A8E8]" />
                </div>
                <p className="text-sm text-white/60 leading-relaxed transition-colors duration-300 group-hover:text-white/80">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

 <section ref={notForRef} className="py-14 sm:py-16 bg-[#f8fafc]">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-10">
      <p className="text-[13px] uppercase tracking-[0.2em] text-[#00A8E8] font-semibold mb-3">
        Not For
      </p>
      <h2 className="text-2xl sm:text-3xl font-bold text-[#1A1A40] tracking-tight leading-tight">
        This is not for everyone.
      </h2>
    </div>
    <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
      {[
        'You are looking for a free course with no commitment',
        'You want to watch videos, not implement',
        'You are not willing to share your challenges with peers',
        'You expect AI to be a magic button with no effort',
      ].map((text, i) => (
        <div key={i} className="not-card group relative bg-white border border-[#1A1A40]/10 rounded-xl p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#00A8E8]/30 hover:shadow-[0_4px_20px_rgba(0,168,232,0.1)]">
          <div className="absolute top-0 left-4 right-4 h-[2px] bg-gradient-to-r from-[#00A8E8]/60 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#00A8E8]/5 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all duration-300 group-hover:bg-[#00A8E8]/10 group-hover:scale-110">
              <X className="w-3.5 h-3.5 text-[#1A1A40]/30" strokeWidth={2} />
            </div>
            <p className="text-sm text-[#1A1A40]/70 leading-relaxed font-medium transition-colors duration-300 group-hover:text-[#1A1A40]">
              {text}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* FAQ - DARK */}
      <section ref={faqRef} className="py-14 sm:py-16 bg-[#111122]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-[13px] uppercase tracking-[0.2em] text-[#00A8E8] font-semibold mb-3">FAQ</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-tight">Questions we get asked.</h2>
          </div>
          <div className="space-y-3">
            {[
              { q: 'Is it really free?', a: 'Yes. AI Basecamp is free to join. We do not charge membership fees.' },
              { q: 'What is the time commitment?', a: '30 minutes per week for the live session. Everything else is optional.' },
              { q: 'Do I need technical knowledge?', a: 'No. We speak business, not code. If you can run an SME, you can follow along.' },
              { q: 'Can I bring my team?', a: 'One seat per company. You can share playbooks internally.' },
              { q: 'What if I miss a session?', a: 'All sessions are recorded and shared in the community within 24 hours.' },
              { q: 'How do I get selected?', a: 'We review every application. We look for SME leaders who are actively implementing AI, not just curious.' },
            ].map((faq, i) => (
              <div key={i} className="faq-item group bg-white/[0.03] border border-white/10 rounded-xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#00A8E8]/40 hover:shadow-[0_4px_20px_rgba(0,168,232,0.1)] hover:bg-white/[0.05]">
                <h3 className="text-sm font-bold text-white mb-2 transition-colors duration-300 group-hover:text-[#00A8E8]">{faq.q}</h3>
                <p className="text-xs text-white/40 leading-relaxed transition-colors duration-300 group-hover:text-white/60">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA - DARK */}
      <section ref={ctaRef} className="py-14 sm:py-16 bg-[#0F0F2E]">
        <div className="cta-content max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight mb-4 leading-tight">Ready to cut through the AI hype?</h2>
          <p className="text-base text-white/40 mb-8 max-w-xl mx-auto leading-relaxed">Join 40+ SME leaders who are already shipping AI, not just talking about it.</p>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-flex items-center px-10 py-4 bg-[#00A8E8] text-[#1A1A40] text-sm font-bold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#00A8E8]/30">
            Apply to Join AI Basecamp <ArrowRight size={16} className="ml-2" />
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
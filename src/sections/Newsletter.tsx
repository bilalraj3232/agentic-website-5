import { useState } from 'react';
import { Mail, CheckCircle } from 'lucide-react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setSubmitting(true);
    try {
      const response = await fetch('https://formspree.io/f/xrewjoqb', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          formType: 'newsletter',
          _gotcha: '',
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        setEmail('');
      } else {
        alert('Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to submit. Please check your connection.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <section id="newsletter" className="bg-white py-24 sm:py-32 lg:py-40">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-bold text-navy tracking-[-0.03em] mb-4 leading-tight">
            You are in.
          </h2>
          <p className="text-base text-charcoal/60 mb-6 max-w-xl mx-auto leading-relaxed">
            Check your inbox for the AI Mandate Survival Checklist. Your first newsletter arrives Tuesday morning.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="text-sm text-sky-blue font-semibold hover:underline"
          >
            Subscribe another email
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="newsletter" className="bg-white py-24 sm:py-32 lg:py-40">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="gsap-reveal">
          <p className="text-[11px] uppercase tracking-[0.2em] text-sky-blue font-semibold mb-4">
            The AI Mandate Newsletter
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-bold text-navy tracking-[-0.03em] mb-4 leading-tight">
            Every Tuesday morning.
          </h2>
          <p className="text-base text-charcoal/60 mb-10 max-w-xl mx-auto leading-relaxed">
            One idea, one point of view, one action — for executives navigating AI
            transformation. No tool roundups. No hype. Just signal.
          </p>
        </div>

        <div className="gsap-reveal">
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <div className="relative flex-1">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-cool-gray" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full pl-11 pr-5 py-3.5 bg-surface border border-gray-200 rounded-full text-sm text-navy placeholder:text-cool-gray focus:outline-none focus:border-sky-blue focus:ring-2 focus:ring-sky-blue/20 transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="px-8 py-3.5 bg-sky-blue text-navy text-sm font-bold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-sky-blue/30 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? 'Subscribing...' : 'Subscribe'}
            </button>
          </form>
          <p className="mt-4 text-xs text-cool-gray">
            Get the AI Mandate Survival Checklist on signup.
          </p>
        </div>
      </div>
    </section>
  );
}
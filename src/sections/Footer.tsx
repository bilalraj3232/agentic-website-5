import { Linkedin, Instagram, Twitter } from 'lucide-react';

const workLinks = [
  { label: 'AI Basecamp', href: '/ai-basecamp' },
  { label: 'AI Audit \u2014 $3K', href: '#how-we-work' },
  { label: 'Contact', href: '#final-cta' },
];

const proofLinks = [
  { label: 'Case Studies', href: '#case-studies' },
  { label: 'AI for Healthcare', href: '#' },
  { label: 'AI for Retail', href: '#' },
  { label: 'AI for Software', href: '#' },
  { label: 'AI for Logistics', href: '#' },
];

const companyLinks = [
  { label: 'Careers', href: '#' },
  { label: 'Privacy Policy', href: '#' },
];

export function Footer() {
  return (
    <footer className="py-16 sm:py-20" style={{ backgroundColor: '#111122' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-14">
          {/* Logo + Description */}
<div className="sm:col-span-2 lg:col-span-1">
  <img
    src="/images/logo_white.png"
    alt="The Agentic"
    className="h-16 sm:h-18 w-auto mb-4"
  />
  <p className="text-sm text-white/30 leading-relaxed mb-6">
    Agentic AI solutions that automate complex enterprise workflows,
    accelerate decision-making, and drive measurable business
    outcomes.
  </p>
            <div className="flex gap-3">
              {[Linkedin, Instagram, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-white/30 hover:bg-sky-blue hover:text-navy transition-all duration-300"
                  aria-label="Social link"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Work With Us */}
          <div>
            <p className="text-[11px] uppercase tracking-[0.15em] text-white/50 font-semibold mb-4">
              Work With Us
            </p>
            <ul className="space-y-3">
              {workLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/30 hover:text-sky-blue transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Proof */}
          <div>
            <p className="text-[11px] uppercase tracking-[0.15em] text-white/50 font-semibold mb-4">
              Proof
            </p>
            <ul className="space-y-3">
              {proofLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/30 hover:text-sky-blue transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="text-[11px] uppercase tracking-[0.15em] text-white/50 font-semibold mb-4">
              Company
            </p>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/30 hover:text-sky-blue transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/20">
            &copy; 2026 The Agentic. All rights reserved.
          </p>
          <p className="text-xs text-white/20">
            theagentic.us
          </p>
        </div>
      </div>
    </footer>
  );
}

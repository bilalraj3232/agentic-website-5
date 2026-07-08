import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'AI Basecamp', href: '/ai-basecamp' },
  { label: 'AI Audit', href: '/ai-audit' },
  { label: 'Case Studies', href: '/case-studies' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'navbar-scrolled'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[72px]">
            {/* LOGO - switches white/blue based on scroll */}
            <Link to="/" className="flex items-center">
              <img
  src={scrolled ? '/images/logo_blue.png' : '/images/logo_white.png'}
  alt="The Agentic"
  className="h-12 sm:h-14 w-auto transition-opacity duration-300"  // changed from h-8 sm:h-10
/>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`text-sm font-medium transition-colors duration-200 hover:text-sky-blue ${
                    scrolled ? 'text-navy/80' : 'text-white/80'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="hidden md:block">
              <Link
                to="/ai-basecamp"
                className="inline-flex items-center px-5 py-2.5 bg-sky-blue text-navy text-sm font-bold rounded-full transition-all duration-300 hover:scale-[1.05] hover:shadow-lg hover:shadow-sky-blue/25"
              >
                Join AI Basecamp
              </Link>
            </div>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`md:hidden p-2 transition-colors ${
                scrolled ? 'text-navy' : 'text-white'
              }`}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-[60] mobile-menu-overlay transition-all duration-500 ${
          mobileOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="flex flex-col h-full p-6">
          <div className="flex justify-between items-center mb-12">
            {/* Mobile logo - always white on dark overlay */}
            <Link to="/" onClick={() => setMobileOpen(false)}>
              <img
                src="/images/logo_white.png"
                alt="The Agentic"
                className="h-8 sm:h-10 w-auto"
              />
            </Link>
            <button
              onClick={() => setMobileOpen(false)}
              className="text-white p-2"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>
          <div className="flex flex-col gap-6">
            {navLinks.map((link, i) => (
              <Link
                key={link.label}
                to={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-3xl font-semibold text-white hover:text-sky-blue transition-colors"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/ai-basecamp"
              onClick={() => setMobileOpen(false)}
              className="mt-6 inline-flex items-center justify-center px-6 py-3 bg-sky-blue text-navy text-lg font-bold rounded-full"
            >
              Join AI Basecamp
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
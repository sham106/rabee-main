import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { BrandMark } from '../common/BrandMark';
import { CONTACT_DETAILS, PUBLIC_NAV_LINKS } from '../../data/siteContent';

export function PublicNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 backdrop-blur-xl ${
        scrolled
          ? 'bg-white/95 border-b border-[#111315]/10 shadow-[0_8px_30px_-12px_rgba(17,19,21,0.14)]'
          : 'bg-white/76 border-b border-white/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E30613] rounded-sm shrink-0"
          aria-label="RABEE Home"
        >
          <BrandMark />
        </Link>

        {/* Zone 2: Primary Text Links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6 lg:gap-7">
          {PUBLIC_NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 ${
                  isActive
                    ? 'text-[#111315] font-semibold border-[#E30613]'
                    : 'text-[#181B1E]/80 border-transparent hover:text-[#111315] hover:border-[#111315]/25'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Quick Call + Primary Action */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          <a
            href={CONTACT_DETAILS.telHref}
            className="hidden lg:inline-flex items-center gap-1.5 text-sm font-semibold text-[#111315]/85 hover:text-[#C10510] transition-colors whitespace-nowrap tabular-nums py-1.5"
            aria-label={`Call RABEE on ${CONTACT_DETAILS.phoneDisplay}`}
          >
            <Phone className="w-3.5 h-3.5 text-[#E30613] shrink-0" aria-hidden="true" />
            <span>{CONTACT_DETAILS.phoneDisplay}</span>
          </a>

          <Link
            to="/contact?subject=Delivery+Request"
            className="inline-flex items-center px-4 py-2.5 min-h-[42px] text-sm font-semibold text-[#FFFFFF] bg-[#E30613] hover:bg-[#C10510] rounded-xl shadow-[0_10px_20px_-10px_rgba(227,6,19,0.65)] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315]"
          >
            Schedule a Delivery
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-public-nav"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-[#111315] hover:bg-[#111315]/[0.06] rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-[#E30613] cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-public-nav"
          className="md:hidden border-t border-[#111315]/10 bg-[#FFFFFF]/96 backdrop-blur-xl px-4 pt-3 pb-5 space-y-2 shadow-xl"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {PUBLIC_NAV_LINKS.map((item) => {
              const isActive =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3.5 py-3 min-h-[48px] flex items-center justify-between text-base font-medium rounded-xl transition-colors ${
                    isActive
                      ? 'bg-[#F4F4F6] text-[#111315] font-semibold'
                      : 'text-[#181B1E]/85 hover:bg-[#F4F4F6]/60 hover:text-[#111315]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-mono font-semibold text-[#C10510]" aria-hidden="true">
                      Current
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="pt-3 mt-2 border-t border-[#111315]/10 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <Link
              to="/contact?subject=Delivery+Request"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center px-4 py-3 min-h-[48px] text-sm font-semibold text-[#FFFFFF] bg-[#E30613] hover:bg-[#C10510] rounded-xl shadow-[0_10px_20px_-10px_rgba(227,6,19,0.65)] transition-colors"
            >
              <span>Schedule a Delivery</span>
            </Link>
            <a
              href={CONTACT_DETAILS.telHref}
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[48px] text-sm font-semibold text-[#111315] bg-[#F4F4F6] hover:bg-[#E8E8EC] border border-[#111315]/12 rounded-xl transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#E30613] shrink-0" aria-hidden="true" />
              <span>Call {CONTACT_DETAILS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

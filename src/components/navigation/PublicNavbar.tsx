import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, Phone, X } from 'lucide-react';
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
    const onScroll = () => setScrolled(window.scrollY > 10);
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
      className={`sticky top-0 z-40 w-full transition-all duration-200 backdrop-blur-xl backdrop-saturate-150 border-b ${
        scrolled
          ? 'bg-white/85 border-[#111315]/18 shadow-[0_10px_30px_-14px_rgba(17,19,21,0.16)]'
          : 'bg-[radial-gradient(ellipse_55%_140%_at_72%_0%,rgba(227,6,19,0.06),transparent_70%),linear-gradient(90deg,rgba(255,255,255,0.72)_0%,rgba(255,248,246,0.62)_55%,rgba(255,239,236,0.52)_100%)] border-[#111315]/15 shadow-[inset_0_-1px_0_rgba(255,255,255,0.7),0_8px_28px_-14px_rgba(17,19,21,0.10)]'
      }`}
    >

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[68px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E30613] rounded-sm shrink-0"
          aria-label="RABEE Home"
        >
          <BrandMark />
        </Link>

        {/* Zone 2: Clean Editorial Primary Links */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-6 lg:gap-8 h-full"
        >
          {PUBLIC_NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative inline-flex items-center h-full text-sm tracking-[-0.01em] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E30613] ${
                  isActive
                    ? 'font-semibold text-[#111315]'
                    : 'font-medium text-[#181B1E]/75 hover:text-[#111315]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] rounded-full transition-opacity duration-150 ${
                      isActive ? 'bg-[#E30613] opacity-100' : 'bg-[#111315]/20 opacity-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Direct Telephone Utility + Primary Action */}
        <div className="hidden md:flex items-center gap-4 lg:gap-5 shrink-0">
          <a
            href={CONTACT_DETAILS.telHref}
            className="hidden lg:inline-flex items-center gap-2 text-sm font-semibold text-[#111315]/85 hover:text-[#C10510] transition-colors whitespace-nowrap tabular-nums py-1.5"
            aria-label={`Call RABEE on ${CONTACT_DETAILS.phoneDisplay}`}
          >
            <Phone className="w-3.5 h-3.5 text-[#E30613] shrink-0" aria-hidden="true" />
            <span>{CONTACT_DETAILS.phoneDisplay}</span>
          </a>

          <span className="hidden lg:block h-5 w-px bg-[#111315]/12" aria-hidden="true" />

          <Link
            to="/contact?subject=Delivery+Request"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[40px] text-sm font-semibold text-[#FFFFFF] bg-[#E30613] hover:bg-[#C10510] rounded-lg shadow-[0_6px_16px_-6px_rgba(227,6,19,0.55)] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315]"
          >
            <span>Schedule a Delivery</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Actions: Quick Call Icon + Menu Toggle */}
        <div className="flex md:hidden items-center gap-1.5 shrink-0">
          <a
            href={CONTACT_DETAILS.telHref}
            aria-label={`Call RABEE on ${CONTACT_DETAILS.phoneDisplay}`}
            className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-[#111315] hover:bg-white/60 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-[#E30613]"
          >
            <Phone className="w-4 h-4 text-[#E30613]" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-public-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-[#111315] hover:bg-white/60 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-[#E30613] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Full-Width Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-public-nav"
          className="md:hidden border-t border-[#111315]/10 bg-white/92 backdrop-blur-xl px-4 pt-2 pb-5 shadow-[0_20px_40px_-15px_rgba(17,19,21,0.18)]"
        >
          <nav aria-label="Mobile navigation" className="divide-y divide-[#111315]/[0.06]">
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
                  className={`py-3.5 px-2 min-h-[48px] flex items-center justify-between text-base transition-colors ${
                    isActive
                      ? 'font-semibold text-[#111315]'
                      : 'font-medium text-[#181B1E]/80 hover:text-[#111315]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className={`w-1 h-4 rounded-full ${
                        isActive ? 'bg-[#E30613]' : 'bg-transparent'
                      }`}
                    />
                    <span>{item.label}</span>
                  </span>
                  <ArrowRight
                    className={`w-4 h-4 ${
                      isActive ? 'text-[#E30613]' : 'text-[#181B1E]/30'
                    }`}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </nav>

          <div className="pt-4 mt-2 border-t border-[#111315]/10 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <Link
              to="/contact?subject=Delivery+Request"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[48px] text-sm font-semibold text-[#FFFFFF] bg-[#E30613] hover:bg-[#C10510] rounded-lg shadow-[0_8px_18px_-6px_rgba(227,6,19,0.55)] transition-colors"
            >
              <span>Schedule a Delivery</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
            <a
              href={CONTACT_DETAILS.telHref}
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[48px] text-sm font-semibold text-[#111315] bg-[#F4F4F6] hover:bg-[#E8E8EC] border border-[#111315]/12 rounded-lg transition-colors tabular-nums"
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

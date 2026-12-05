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
    const onScroll = () => setScrolled(window.scrollY > 14);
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
    <header className="sticky top-0 z-40 pointer-events-none px-3 sm:px-6 lg:px-8 pt-2.5 sm:pt-3">
      <div className="max-w-7xl mx-auto">
        <div
          className={`pointer-events-auto h-14 sm:h-[62px] px-3.5 sm:px-5 rounded-2xl backdrop-blur-xl transition-all duration-200 flex items-center justify-between gap-3 lg:gap-6 ${
            scrolled
              ? 'bg-white/95 border border-[#111315]/12 shadow-[0_16px_40px_-14px_rgba(17,19,21,0.22)]'
              : 'bg-white/78 border border-white/90 ring-1 ring-[#111315]/8 shadow-[0_12px_32px_-12px_rgba(17,19,21,0.18)]'
          }`}
        >
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E30613] rounded-md shrink-0"
            aria-label="RABEE Home"
          >
            <BrandMark />
          </Link>

          {/* Zone 2: Segmented Glass Track Links */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-[#111315]/[0.05] border border-[#111315]/[0.06]"
          >
            {PUBLIC_NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-3.5 py-2 text-[13px] lg:text-sm font-semibold rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E30613] ${
                    isActive
                      ? 'bg-[#111315] text-[#FFFFFF] shadow-sm'
                      : 'text-[#181B1E]/80 hover:text-[#111315] hover:bg-white/75'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Quick Call + Dominant CTA */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <a
              href={CONTACT_DETAILS.telHref}
              className="hidden xl:inline-flex items-center gap-2 px-3 py-2 min-h-[40px] text-sm font-semibold text-[#111315] bg-white/80 hover:bg-white border border-[#111315]/12 hover:border-[#E30613]/40 rounded-xl transition-colors whitespace-nowrap tabular-nums"
              aria-label={`Call RABEE on ${CONTACT_DETAILS.phoneDisplay}`}
            >
              <Phone className="w-3.5 h-3.5 text-[#E30613] shrink-0" aria-hidden="true" />
              <span>{CONTACT_DETAILS.phoneDisplay}</span>
            </a>

            <Link
              to="/contact?subject=Delivery+Request"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[40px] text-[13px] lg:text-sm font-semibold text-[#FFFFFF] bg-[#E30613] hover:bg-[#C10510] rounded-xl shadow-[0_10px_22px_-10px_rgba(227,6,19,0.75)] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315]"
            >
              <span>Schedule a Delivery</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-public-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-[#111315] bg-[#111315]/[0.05] hover:bg-[#111315]/10 rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-[#E30613] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Floating Mobile Navigation Drawer */}
        {mobileOpen && (
          <div
            id="mobile-public-nav"
            className="pointer-events-auto md:hidden mt-2 rounded-2xl border border-[#111315]/12 bg-white/96 backdrop-blur-xl px-4 pt-3 pb-4 space-y-2 shadow-[0_24px_50px_-15px_rgba(17,19,21,0.28)]"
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
                        ? 'bg-[#111315] text-[#FFFFFF] font-semibold'
                        : 'text-[#181B1E]/85 hover:bg-[#F4F4F6] hover:text-[#111315]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="text-xs font-mono font-semibold text-[#FF8A91]" aria-hidden="true">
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
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[48px] text-sm font-semibold text-[#FFFFFF] bg-[#E30613] hover:bg-[#C10510] rounded-xl shadow-[0_10px_20px_-10px_rgba(227,6,19,0.65)] transition-colors"
              >
                <span>Schedule a Delivery</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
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
      </div>
    </header>
  );
}

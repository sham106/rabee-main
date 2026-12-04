import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, ShieldCheck, X } from 'lucide-react';
import { BrandMark } from '../common/BrandMark';
import { PUBLIC_NAV_LINKS } from '../../data/siteContent';

export function PublicNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#111315]/10">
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
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
          {PUBLIC_NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 ${
                  isActive
                    ? 'text-[#111315] border-[#E30613]'
                    : 'text-[#181B1E]/75 border-transparent hover:text-[#111315] hover:border-[#111315]/25'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Primary action + quiet staff link */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          <Link
            to="/driver/login"
            className="hidden lg:inline-flex items-center gap-1.5 text-xs font-medium text-[#181B1E]/65 hover:text-[#111315] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E30613] rounded-sm"
          >
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Driver Portal</span>
          </Link>
          <Link
            to="/contact?subject=Delivery+Request"
            className="inline-flex items-center px-4 py-2.5 min-h-[42px] text-sm font-semibold text-[#FFFFFF] bg-[#E30613] hover:bg-[#C10510] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315]"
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
          className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-[#111315] hover:bg-[#F4F4F6] rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-[#E30613]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-public-nav"
          className="md:hidden border-t border-[#111315]/10 bg-[#FFFFFF]/98 backdrop-blur-xl px-4 pt-3 pb-5 space-y-2 shadow-xl"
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
                  className={`px-3.5 py-3 min-h-[48px] flex items-center justify-between text-base font-medium rounded-lg transition-colors ${
                    isActive
                      ? 'bg-[#F4F4F6] text-[#111315] font-semibold'
                      : 'text-[#181B1E]/85 hover:bg-[#F4F4F6]/60 hover:text-[#111315]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-mono text-[#C10510]" aria-hidden="true">
                      Current
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
          <div className="pt-3 mt-2 border-t border-[#111315]/10 grid grid-cols-1 gap-2.5">
            <Link
              to="/contact?subject=Delivery+Request"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center px-4 py-3 min-h-[48px] text-sm font-semibold text-[#FFFFFF] bg-[#E30613] hover:bg-[#C10510] rounded-lg transition-colors"
            >
              <span>Schedule a Delivery</span>
            </Link>
            <Link
              to="/driver/login"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[48px] text-sm font-semibold text-[#111315] border border-[#111315]/20 hover:bg-[#F4F4F6] rounded-lg transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-[#E30613]" aria-hidden="true" />
              <span>Driver Portal</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

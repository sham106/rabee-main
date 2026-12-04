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
    <header className="sticky top-0 z-40 bg-[#FCFCFA]/95 backdrop-blur-md border-b border-[#0F3842]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D99B26] rounded-sm shrink-0"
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
                    ? 'text-[#0F3842] border-[#D99B26]'
                    : 'text-[#10191C]/75 border-transparent hover:text-[#0F3842] hover:border-[#0F3842]/25'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Distinct Driver Portal Action */}
        <div className="hidden md:flex items-center shrink-0">
          <Link
            to="/driver/login"
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] text-xs font-semibold tracking-wide text-[#FCFCFA] bg-[#0F3842] hover:bg-[#0A272E] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B26]"
          >
            <ShieldCheck className="w-4 h-4 text-[#D99B26] shrink-0" aria-hidden="true" />
            <span>Driver Portal</span>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-public-nav"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-[#0F3842] hover:bg-[#EFF3F4] rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-[#D99B26]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-public-nav"
          className="md:hidden border-t border-[#0F3842]/10 bg-[#FCFCFA]/98 backdrop-blur-xl px-4 pt-3 pb-5 space-y-2 shadow-xl"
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
                      ? 'bg-[#EFF3F4] text-[#0F3842] font-semibold'
                      : 'text-[#10191C]/85 hover:bg-[#EFF3F4]/60 hover:text-[#0F3842]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-mono text-[#94660E]" aria-hidden="true">
                      Current
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
          <div className="pt-3 mt-2 border-t border-[#0F3842]/10 grid grid-cols-1 gap-2.5">
            <Link
              to="/contact?subject=Delivery+Request"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center px-4 py-3 min-h-[48px] text-sm font-semibold text-[#10191C] bg-[#D99B26] hover:bg-[#C28618] rounded-lg transition-colors"
            >
              <span>Schedule a Delivery</span>
            </Link>
            <Link
              to="/driver/login"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[48px] text-sm font-semibold text-[#FCFCFA] bg-[#0F3842] hover:bg-[#0A272E] rounded-lg transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-[#D99B26]" aria-hidden="true" />
              <span>Driver Portal</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

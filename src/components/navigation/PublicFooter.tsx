import React from 'react';
import { Link } from 'react-router-dom';
import { BrandMark } from '../common/BrandMark';
import { CONTACT_PLACEHOLDERS, PUBLIC_NAV_LINKS, SERVICES_CONTENT } from '../../data/siteContent';

export function PublicFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#142B45] text-[#FAFAF8]/85 border-t border-[#142B45]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block focus-visible:outline-2 focus-visible:outline-[#E87932]">
              <BrandMark variant="light" />
            </Link>
            <p className="text-sm text-[#FAFAF8]/75 leading-relaxed max-w-sm">
              Delivery and logistics operations in Mauritius, structured around dependable parcel
              handling, clear accountability, and responsive business support.
            </p>
            <p className="text-xs text-[#FAFAF8]/55">
              Mauritius Operations · Corporate &amp; Commercial Logistics
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#FAFAF8] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {PUBLIC_NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[#FAFAF8]/75 hover:text-[#FAFAF8] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/driver/login"
                  className="text-[#E87932] hover:text-[#FAFAF8] font-medium transition-colors"
                >
                  Driver Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#FAFAF8] mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES_CONTENT.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="text-[#FAFAF8]/75 hover:text-[#FAFAF8] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Placeholders */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#FAFAF8] mb-4">
                Contact Details
              </h3>
              <ul className="space-y-2 text-sm text-[#FAFAF8]/75">
                <li>{CONTACT_PLACEHOLDERS.addressLines[0]}</li>
                <li>{CONTACT_PLACEHOLDERS.addressLines[1]}</li>
                <li className="pt-1 tabular-nums">{CONTACT_PLACEHOLDERS.phonePlaceholder}</li>
                <li>{CONTACT_PLACEHOLDERS.emailPlaceholder}</li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#FAFAF8]/90 mb-2">
                Social Channels
              </p>
              <p className="text-xs text-[#FAFAF8]/60">
                LinkedIn · Facebook · Instagram (Official links pending publication)
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#FAFAF8]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FAFAF8]/60">
          <p>&copy; {currentYear} RABEE. All rights reserved. Mauritius.</p>
          <p>Corporate Website &amp; Driver Verification Platform</p>
        </div>
      </div>
    </footer>
  );
}

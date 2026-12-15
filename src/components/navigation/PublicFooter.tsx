import React from 'react';
import { Link } from 'react-router-dom';
import { BrandMark } from '../common/BrandMark';
import { CONTACT_DETAILS, PUBLIC_NAV_LINKS, SERVICES_CONTENT } from '../../data/siteContent';

export function PublicFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#C10510] text-[#FFFFFF]/90 border-t border-[#9A040C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Brand Summary */}
          <div className="col-span-2 lg:col-span-4 space-y-3.5">
            <Link to="/" className="inline-block focus-visible:outline-2 focus-visible:outline-[#FFFFFF]">
              <BrandMark variant="light" />
            </Link>
            <p className="text-sm text-[#FFFFFF]/85 leading-relaxed max-w-sm">
              Quick parcel delivery, zero unscheduled delays, and attentive door-to-door service
              across Mauritius.
            </p>
            <p className="text-xs text-[#FFFFFF]/70">
              Mauritius Express Courier · Door-to-Door Delivery
            </p>
          </div>

          {/* Navigation */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.04em] text-[#FFFFFF] mb-3.5">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              {PUBLIC_NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-block py-0.5 text-[#FFFFFF]/85 hover:text-[#FFFFFF] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="col-span-1 lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.04em] text-[#FFFFFF] mb-3.5">
              Services
            </h3>
            <ul className="space-y-2 text-sm">
              {SERVICES_CONTENT.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="inline-block py-0.5 text-[#FFFFFF]/85 hover:text-[#FFFFFF] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="col-span-2 lg:col-span-3 space-y-4">
            <div>
              <h3 className="text-xs font-semibold tracking-[0.04em] text-[#FFFFFF] mb-3.5">
                Contact Details
              </h3>
              <ul className="space-y-1.5 text-sm text-[#FFFFFF]/85">
                <li>{CONTACT_DETAILS.addressLines[0]}</li>
                <li>{CONTACT_DETAILS.addressLines[1]}</li>
                <li className="pt-1 tabular-nums">
                  <a
                    href={CONTACT_DETAILS.telHref}
                    className="hover:text-[#FFFFFF] underline decoration-[#FFFFFF]/35 underline-offset-4 hover:decoration-[#FFFFFF] transition-colors"
                  >
                    {CONTACT_DETAILS.phoneDisplay}
                  </a>
                </li>
                <li className="break-all">
                  <a
                    href={CONTACT_DETAILS.emailHref}
                    className="hover:text-[#FFFFFF] underline decoration-[#FFFFFF]/35 underline-offset-4 hover:decoration-[#FFFFFF] transition-colors"
                  >
                    {CONTACT_DETAILS.email}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.04em] text-[#FFFFFF] mb-1.5">
                Operating Hours
              </p>
              <p className="text-xs text-[#FFFFFF]/75 tabular-nums">
                {CONTACT_DETAILS.hoursDisplay}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#FFFFFF]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#FFFFFF]/75">
          <p>&copy; {currentYear} RABEE LTD. All rights reserved. Mauritius.</p>
          {/* Attribution required by the photo's CC BY 2.0 licence */}
          <p>
            Le Morne photo:{' '}
            <a
              href="https://commons.wikimedia.org/wiki/File:Aerial_view_of_the_peninsula_Le_Morne_in_Mauritius_(53698115579).jpg"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-white"
            >
              dronepicr
            </a>
            ,{' '}
            <a
              href="https://creativecommons.org/licenses/by/2.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-white"
            >
              CC BY 2.0
            </a>
            , cropped
          </p>
        </div>
      </div>
    </footer>
  );
}

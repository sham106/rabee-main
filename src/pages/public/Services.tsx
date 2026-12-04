import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SafeImage } from '../../components/common/SafeImage';
import { SERVICES_CONTENT } from '../../data/siteContent';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export default function Services() {
  useDocumentTitle(
    'Services – RABEE Fast Door-to-Door Delivery in Mauritius',
    'Explore RABEE quick parcel delivery, scheduled business dispatch, and verified doorstep handover services across Mauritius.'
  );

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#0F3842]/10 bg-[#EFF3F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-16 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.03em] text-[#94660E] mb-2.5">
              Our Services
            </p>
            <h1 className="text-[clamp(1.85rem,5vw,3rem)] font-bold tracking-tight text-[#0F3842] leading-[1.1] text-balance">
              Quick dispatch and direct door delivery without the wait.
            </h1>
            <p className="mt-3.5 sm:mt-5 text-[15px] sm:text-lg text-[#10191C]/80 leading-relaxed max-w-[62ch]">
              Every RABEE service is built around three non-negotiables: fast route staging,
              zero unnecessary holding delays, and polite delivery straight to your door.
            </p>
          </div>
        </div>
      </section>

      {/* Individual Service Sections */}
      <section className="py-8 sm:py-16 lg:py-20 bg-[#FCFCFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-[#0F3842]/10">
          {SERVICES_CONTENT.map((service, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={service.id}
                id={service.id}
                className="py-8 sm:py-14 first:pt-1 last:pb-1 scroll-mt-20 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-stretch"
              >
                <div
                  className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[300px] rounded-xl overflow-hidden border border-[#0F3842]/12 bg-[#EFF3F4]">
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 flex flex-col justify-center py-1 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <p className="text-xs font-mono font-medium text-[#94660E] tabular-nums mb-2">
                    {service.index} · {service.tagline}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#0F3842] leading-tight text-balance">
                    {service.title}
                  </h2>
                  <p className="mt-3.5 sm:mt-4 text-base text-[#10191C]/85 leading-relaxed max-w-[60ch]">
                    {service.description}
                  </p>

                  <ul className="mt-5 pt-5 border-t border-[#0F3842]/12 space-y-2 text-sm text-[#10191C]/85">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="text-[#94660E] font-mono shrink-0" aria-hidden="true">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-4 text-xs text-[#10191C]/65">
                    {service.scopeNote}
                  </p>

                  <div className="mt-6 sm:mt-7">
                    <Link
                      to={`/contact?subject=${encodeURIComponent(`Service Enquiry: ${service.title}`)}`}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] text-sm font-semibold text-[#FCFCFA] bg-[#0F3842] hover:bg-[#0A272E] rounded-md transition-colors whitespace-nowrap"
                    >
                      <span>Arrange This Service</span>
                      <ArrowRight className="w-4 h-4 text-[#D99B26]" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Bottom Enquiry Banner */}
      <section className="py-10 sm:py-16 bg-[#EFF3F4] border-t border-[#0F3842]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F3842]">
              Need a fast, reliable delivery schedule?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#10191C]/80">
              Tell us your pickup location, parcel volume, and target delivery times—our team
              will set up a direct schedule that keeps your parcels moving on time.
            </p>
          </div>
          <Link
            to="/contact?subject=Delivery+Schedule+Enquiry"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] text-sm font-semibold text-[#10191C] bg-[#D99B26] hover:bg-[#C28618] rounded-md transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>Schedule a Delivery</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

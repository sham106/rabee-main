import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SafeImage } from '../../components/common/SafeImage';
import { SERVICES_CONTENT } from '../../data/siteContent';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export default function Services() {
  useDocumentTitle(
    'Services – RABEE Delivery & Logistics',
    'Explore RABEE delivery and logistics services in Mauritius, including parcel delivery, business logistics, and last-mile dispatch.'
  );

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#142B45]/10 bg-[#F0F2F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#E87932] mb-3">
              Services
            </p>
            <h1 className="text-[clamp(1.85rem,3.6vw,3rem)] font-bold tracking-tight text-[#142B45] leading-[1.12] text-balance">
              Focused logistics capabilities built to scale with your business.
            </h1>
            <p className="mt-4 sm:mt-5 text-base sm:text-lg text-[#252B33]/80 leading-relaxed max-w-[62ch]">
              Below is an overview of RABEE&apos;s core service areas. Service tiers, coverage
              schedules, and commercial terms are structured cleanly so specific operational
              programs can be tailored to your requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Individual Service Sections */}
      <section className="py-10 sm:py-16 lg:py-20 bg-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-[#142B45]/10">
          {SERVICES_CONTENT.map((service, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={service.id}
                id={service.id}
                className="py-10 sm:py-12 first:pt-2 last:pb-2 scroll-mt-20 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-stretch"
              >
                <div
                  className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[280px] rounded-lg overflow-hidden border border-[#142B45]/10 bg-[#F0F2F4]">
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
                  <p className="text-xs font-mono font-medium text-[#E87932] mb-2">
                    {service.index}.
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-semibold text-[#142B45] leading-tight">
                    {service.title}
                  </h2>
                  <p className="mt-3.5 sm:mt-4 text-base text-[#252B33]/85 leading-relaxed max-w-[60ch]">
                    {service.description}
                  </p>
                  <p className="mt-3.5 sm:mt-4 text-xs text-[#252B33]/65">
                    {service.scopeNote}
                  </p>

                  <div className="mt-6 sm:mt-7">
                    <Link
                      to={`/contact?subject=${encodeURIComponent(`Service Enquiry: ${service.title}`)}`}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] text-sm font-semibold text-[#FAFAF8] bg-[#142B45] hover:bg-[#0E1F33] rounded-md transition-colors whitespace-nowrap"
                    >
                      <span>Enquire About This Service</span>
                      <ArrowRight className="w-4 h-4 text-[#E87932]" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Bottom Enquiry Banner */}
      <section className="py-12 sm:py-16 bg-[#F0F2F4] border-t border-[#142B45]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#142B45]">
              Need a tailored logistics arrangement?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#252B33]/80">
              Share your parcel volume, pickup schedule, or distribution goals with our team
              and we will follow up directly.
            </p>
          </div>
          <Link
            to="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] text-sm font-semibold text-[#142B45] bg-[#E87932] hover:bg-[#D46722] hover:text-[#FAFAF8] rounded-md transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>Contact Our Team</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { SafeImage } from '../../components/common/SafeImage';
import { SectionHeader } from '../../components/common/SectionHeader';
import {
  SERVICES_CONTENT,
  SITE_IMAGES,
  WHY_CHOOSE_RABEE,
} from '../../data/siteContent';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export default function Home() {
  useDocumentTitle(
    'RABEE – Delivery & Logistics Solutions in Mauritius',
    'Reliable delivery and logistics solutions designed to keep businesses and people connected across Mauritius.'
  );

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-[#142B45]/10 bg-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="md:col-span-6 lg:col-span-5 flex flex-col justify-between py-1">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#E87932] mb-3 sm:mb-4">
                  Mauritius · Delivery &amp; Logistics
                </p>
                <h1 className="text-[clamp(2.1rem,4vw,3.45rem)] font-bold tracking-tight text-[#142B45] leading-[1.08] text-balance">
                  Moving Your Deliveries Forward.
                </h1>
                <p className="mt-4 sm:mt-5 text-base sm:text-lg text-[#252B33]/80 leading-relaxed max-w-[46ch]">
                  Reliable delivery and logistics solutions designed to keep businesses and
                  people connected across Mauritius.
                </p>

                <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                  <Link
                    to="/services"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] text-sm font-semibold text-[#142B45] bg-[#E87932] hover:bg-[#D46722] hover:text-[#FAFAF8] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142B45]"
                  >
                    <span>Explore Our Services</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 min-h-[48px] text-sm font-semibold text-[#142B45] border border-[#142B45]/25 hover:border-[#142B45] hover:bg-[#142B45] hover:text-[#FAFAF8] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E87932]"
                  >
                    Contact Our Team
                  </Link>
                </div>
              </div>

              {/* Subtle Operational Identity Note */}
              <div className="mt-8 lg:mt-10 pt-5 border-t border-[#142B45]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs text-[#252B33]/75">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#142B45] shrink-0" aria-hidden="true" />
                  <span>Structured parcel verification &amp; accountable handover</span>
                </div>
                <Link
                  to="/driver/login"
                  className="font-semibold text-[#142B45] hover:text-[#E87932] transition-colors whitespace-nowrap shrink-0 py-1"
                >
                  Driver Portal &rarr;
                </Link>
              </div>
            </div>

            {/* Hero Visual Stage: Logistics Fleet Photo with Subtle Geometric Overlay */}
            <div className="md:col-span-6 lg:col-span-7">
              <div className="relative aspect-[16/10] md:aspect-auto md:h-full md:min-h-[380px] lg:min-h-[440px] overflow-hidden rounded-lg border border-[#142B45]/12 bg-[#F0F2F4]">
                <SafeImage
                  src={SITE_IMAGES.heroFleet}
                  alt="RABEE commercial delivery vehicle being loaded with parcels at a modern Mauritius logistics bay"
                  className="w-full h-full object-cover"
                  priority
                />

                {/* Subtle, Non-Intrusive Architectural Geometric Overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#142B45]/30 via-transparent to-[#142B45]/10"
                />
                <svg
                  aria-hidden="true"
                  viewBox="0 0 800 500"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 w-full h-full"
                >
                  {/* Subtle inner architectural framing */}
                  <rect
                    x="18"
                    y="18"
                    width="764"
                    height="464"
                    rx="4"
                    fill="none"
                    stroke="rgba(250, 250, 248, 0.28)"
                    strokeWidth="1"
                  />
                  {/* Delicate diagonal forward-motion vector lines */}
                  <line
                    x1="600"
                    y1="18"
                    x2="782"
                    y2="200"
                    stroke="rgba(250, 250, 248, 0.22)"
                    strokeWidth="1"
                  />
                  <line
                    x1="650"
                    y1="18"
                    x2="782"
                    y2="150"
                    stroke="rgba(232, 121, 50, 0.55)"
                    strokeWidth="1.5"
                  />
                  {/* Crisp corner registration ticks */}
                  <path
                    d="M 18 52 L 18 18 L 52 18"
                    fill="none"
                    stroke="#E87932"
                    strokeWidth="2.5"
                    strokeLinecap="square"
                  />
                  <path
                    d="M 748 482 L 782 482 L 782 448"
                    fill="none"
                    stroke="rgba(250, 250, 248, 0.65)"
                    strokeWidth="2"
                    strokeLinecap="square"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Grounded 3-Column Operational Strip Below Hero Split */}
          <div className="mt-10 sm:mt-12 pt-7 sm:pt-8 border-t border-[#142B45]/10 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <div>
              <p className="text-xs font-semibold text-[#E87932] tracking-wide mb-1.5">
                01. Disciplined Handling
              </p>
              <p className="text-sm text-[#252B33]/80 leading-relaxed">
                Organized collection, secure vehicle loading, and attentive stewardship from dispatch to arrival.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#E87932] tracking-wide mb-1.5">
                02. Business &amp; Private Consignments
              </p>
              <p className="text-sm text-[#252B33]/80 leading-relaxed">
                Adaptable delivery workflows built to support commercial teams and individual recipients alike.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#E87932] tracking-wide mb-1.5">
                03. Digital Verification Readiness
              </p>
              <p className="text-sm text-[#252B33]/80 leading-relaxed">
                Field drivers use dedicated barcode payment verification before completing parcel handovers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 sm:py-18 lg:py-24 bg-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 sm:mb-12">
            <SectionHeader
              kicker="Our Services"
              title="Delivery and logistics built around operational clarity."
              description="Our service capabilities cover parcel courier movements, commercial distribution, and verified final-leg handovers. Specifications remain structured for ongoing expansion."
            />
            <Link
              to="/services"
              className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[#142B45] hover:text-[#E87932] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>View all services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {SERVICES_CONTENT.map((service, idx) => (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="group flex flex-col bg-[#FAFAF8] border border-[#142B45]/12 rounded-lg overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F0F2F4] border-b border-[#142B45]/10">
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-mono font-medium text-[#E87932] mb-2">
                      {service.index}.
                    </p>
                    <h3 className="text-lg font-semibold text-[#142B45] leading-snug">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#252B33]/80 leading-relaxed">
                      {service.summary}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#142B45]/10">
                    <Link
                      to={`/services#${service.id}`}
                      className="inline-flex items-center gap-1.5 min-h-[36px] text-xs font-semibold text-[#142B45] hover:text-[#E87932] transition-colors"
                    >
                      <span>Service overview</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose RABEE Section */}
      <section className="py-12 sm:py-18 lg:py-24 bg-[#F0F2F4] border-y border-[#142B45]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker="Why Choose RABEE"
            title="Grounded standards for every consignment."
            description="We focus on the fundamentals that businesses and recipients rely on: clear communication, disciplined operations, and respectful service."
            className="mb-10 sm:mb-12"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {WHY_CHOOSE_RABEE.map((pillar) => (
              <div
                key={pillar.id}
                className="bg-[#FAFAF8] border border-[#142B45]/10 rounded-lg p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="block text-xs font-mono font-medium text-[#E87932] mb-2.5">
                    {pillar.index}.
                  </span>
                  <h3 className="text-base font-semibold text-[#142B45] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#252B33]/80 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-12 sm:py-18 lg:py-24 bg-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-stretch">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[340px] rounded-lg overflow-hidden border border-[#142B45]/10 bg-[#F0F2F4]">
                <SafeImage
                  src={SITE_IMAGES.operationsTeam}
                  alt="RABEE operations coordinators reviewing dispatch schedules at a modern logistics office"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center py-1">
              <SectionHeader
                kicker="About RABEE"
                title="Built to connect businesses and recipients with confidence."
              />
              <p className="mt-4 sm:mt-5 text-base text-[#252B33]/80 leading-relaxed max-w-[60ch]">
                RABEE operates in Mauritius with a clear purpose: to deliver dependable,
                methodical logistics services supported by attentive coordination and
                straightforward field processes.
              </p>
              <p className="mt-4 text-base text-[#252B33]/80 leading-relaxed max-w-[60ch]">
                Rather than overpromising, we invest in practical operational discipline—ensuring
                goods are handled carefully, schedules are communicated clearly, and drivers
                have reliable verification tools at the point of delivery.
              </p>

              <div className="mt-7 sm:mt-8">
                <Link
                  to="/about"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] text-sm font-semibold text-[#FAFAF8] bg-[#142B45] hover:bg-[#0E1F33] rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Read About RABEE</span>
                  <ArrowRight className="w-4 h-4 text-[#E87932]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Contact CTA */}
      <section className="bg-[#142B45] text-[#FAFAF8] border-t border-[#142B45]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#E87932] mb-3">
                Business &amp; Partner Enquiries
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#FAFAF8] leading-snug text-balance">
                Looking for a dependable delivery partner in Mauritius?
              </h2>
              <p className="mt-3 text-base text-[#FAFAF8]/75 leading-relaxed">
                Speak with our team to discuss your delivery requirements, commercial
                distribution needs, or partnership enquiries.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] text-sm font-semibold text-[#142B45] bg-[#E87932] hover:bg-[#D46722] hover:text-[#FAFAF8] rounded-md transition-colors whitespace-nowrap"
              >
                <span>Contact Our Team</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

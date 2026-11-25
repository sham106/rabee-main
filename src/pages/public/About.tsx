import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SafeImage } from '../../components/common/SafeImage';
import { SectionHeader } from '../../components/common/SectionHeader';
import { CORE_VALUES, SITE_IMAGES } from '../../data/siteContent';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export default function About() {
  useDocumentTitle(
    'About Us – RABEE Delivery & Logistics',
    'Learn about RABEE, our mission, vision, core values, and disciplined approach to delivery and logistics in Mauritius.'
  );

  return (
    <div>
      {/* Editorial Page Header */}
      <section className="border-b border-[#142B45]/10 bg-[#F0F2F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#E87932] mb-3">
              About Us
            </p>
            <h1 className="text-[clamp(1.85rem,3.6vw,3rem)] font-bold tracking-tight text-[#142B45] leading-[1.12] text-balance">
              Dependable logistics built on clarity and accountability.
            </h1>
            <p className="mt-4 sm:mt-5 text-base sm:text-lg text-[#252B33]/80 leading-relaxed max-w-[60ch]">
              RABEE is a Mauritian delivery and logistics company focused on connecting
              businesses, partners, and recipients through structured operations and
              professional service.
            </p>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-12 sm:py-18 lg:py-20 bg-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <SectionHeader
                kicker="Who We Are"
                title="A practical, customer-focused logistics partner."
              />
              <div className="mt-4 sm:mt-5 space-y-4 text-base text-[#252B33]/80 leading-relaxed max-w-[62ch]">
                <p>
                  Modern businesses and recipients expect more than movement from point A to
                  point B—they expect predictability, careful handling, and transparent
                  communication throughout the delivery cycle.
                </p>
                <p>
                  RABEE is structured to meet these expectations through disciplined dispatch
                  workflows, trained field personnel, and purpose-built verification tools.
                  As our operations grow, our digital platform is designed to scale alongside
                  the needs of our commercial clients and logistics teams.
                </p>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[300px] rounded-lg overflow-hidden border border-[#142B45]/10 bg-[#F0F2F4]">
                <SafeImage
                  src={SITE_IMAGES.operationsTeam}
                  alt="RABEE operations and dispatch planning team reviewing logistics routes"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 sm:py-20 bg-[#F0F2F4] border-y border-[#142B45]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#FAFAF8] border border-[#142B45]/10 rounded-lg p-8">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#E87932] mb-3">
                Our Mission
              </p>
              <h2 className="text-xl sm:text-2xl font-semibold text-[#142B45] leading-snug mb-4">
                Deliver every consignment with consistency, care, and clear accountability.
              </h2>
              <p className="text-sm sm:text-base text-[#252B33]/80 leading-relaxed">
                To provide Mauritian businesses and individuals with dependable parcel and
                logistics services supported by organized operations, attentive personnel, and
                accurate handover verification.
              </p>
            </div>

            <div className="bg-[#FAFAF8] border border-[#142B45]/10 rounded-lg p-8">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#E87932] mb-3">
                Our Vision
              </p>
              <h2 className="text-xl sm:text-2xl font-semibold text-[#142B45] leading-snug mb-4">
                Set a trusted standard for modern delivery operations in Mauritius.
              </h2>
              <p className="text-sm sm:text-base text-[#252B33]/80 leading-relaxed">
                To grow as a respected logistics partner known for operational discipline,
                thoughtful adoption of digital field tools, and lasting relationships with the
                clients and communities we serve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-20 bg-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker="Core Values"
            title="Principles guiding daily operations."
            className="mb-12"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {CORE_VALUES.map((val, index) => (
              <div
                key={val.id}
                className="pt-6 border-t border-[#142B45]/15"
              >
                <span className="text-xs font-mono font-medium text-[#E87932]">
                  0{index + 1}.
                </span>
                <h3 className="mt-2 text-lg font-semibold text-[#142B45]">{val.title}</h3>
                <p className="mt-2 text-sm sm:text-base text-[#252B33]/80 leading-relaxed max-w-[58ch]">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach to Delivery & Logistics */}
      <section className="py-16 sm:py-20 bg-[#F0F2F4] border-t border-[#142B45]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <SectionHeader
                kicker="Operational Approach"
                title="How we manage the delivery lifecycle."
                description="Our workflows keep parcel movement structured from initial intake through final verification."
              />
              <div className="mt-8">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#142B45] hover:text-[#E87932] transition-colors"
                >
                  <span>Explore our services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="bg-[#FAFAF8] border border-[#142B45]/10 rounded-lg p-6">
                <p className="text-xs font-mono text-[#E87932] mb-1.5">01. Intake &amp; Staging</p>
                <h3 className="text-base font-semibold text-[#142B45]">
                  Orderly sorting and documentation
                </h3>
                <p className="mt-2 text-sm text-[#252B33]/80 leading-relaxed">
                  Consignments are checked, labelled clearly, and staged by route priority so
                  dispatch teams start every run with verified manifests.
                </p>
              </div>

              <div className="bg-[#FAFAF8] border border-[#142B45]/10 rounded-lg p-6">
                <p className="text-xs font-mono text-[#E87932] mb-1.5">02. Coordinated Transit</p>
                <h3 className="text-base font-semibold text-[#142B45]">
                  Secure vehicle loading and route discipline
                </h3>
                <p className="mt-2 text-sm text-[#252B33]/80 leading-relaxed">
                  Parcels are loaded systematically to safeguard packaging integrity and
                  streamline access at each stop.
                </p>
              </div>

              <div className="bg-[#FAFAF8] border border-[#142B45]/10 rounded-lg p-6">
                <p className="text-xs font-mono text-[#E87932] mb-1.5">03. Verified Handover</p>
                <h3 className="text-base font-semibold text-[#142B45]">
                  Point-of-delivery payment confirmation
                </h3>
                <p className="mt-2 text-sm text-[#252B33]/80 leading-relaxed">
                  Drivers verify parcel payment status through the RABEE Driver Portal prior to
                  handover, reducing disputes and supporting accurate record-keeping.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SafeImage } from '../../components/common/SafeImage';
import { SectionHeader } from '../../components/common/SectionHeader';
import { CORE_VALUES, SITE_IMAGES } from '../../data/siteContent';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export default function About() {
  useDocumentTitle(
    'About RABEE – On-Time Door-to-Door Delivery in Mauritius',
    'Learn how RABEE delivers quick parcel dispatch, zero delays, courteous service, and reliable door-to-door arrival across Mauritius.'
  );

  return (
    <div>
      {/* Editorial Page Header */}
      <section className="border-b border-[#111315]/10 bg-[#F4F4F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-16 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.03em] text-[#C10510] mb-2.5">
              About RABEE
            </p>
            <h1 className="text-[clamp(1.85rem,5vw,3rem)] font-bold tracking-tight text-[#111315] leading-[1.1] text-balance">
              Built to end late deliveries and impersonal drop-offs.
            </h1>
            <p className="mt-3.5 sm:mt-5 text-[15px] sm:text-lg text-[#181B1E]/80 leading-relaxed max-w-[60ch]">
              RABEE is a Mauritian express courier and logistics partner dedicated to quick
              dispatch, zero unscheduled delays, attentive service, and true doorstep delivery
              that arrives on time.
            </p>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-9 sm:py-16 lg:py-20 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <SectionHeader
                kicker="Who We Are"
                title="A courier built around keeping promises at your door."
              />
              <div className="mt-4 sm:mt-5 space-y-4 text-base text-[#181B1E]/80 leading-relaxed max-w-[62ch]">
                <p>
                  Waiting days for a local parcel—or having a driver drop it at an outer gate
                  without warning—frustrates customers and hurts businesses. We built RABEE to
                  do the opposite: move fast, communicate clearly, and deliver straight to the
                  recipient’s door.
                </p>
                <p>
                  Every run follows tight departure cutoffs, careful load organization, and
                  instant barcode payment verification at delivery so parcels clear quickly and
                  courteously without last-minute friction.
                </p>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[300px] rounded-xl overflow-hidden border border-[#111315]/12 bg-[#F4F4F6]">
                <SafeImage
                  src={SITE_IMAGES.operationsTeam}
                  alt="RABEE operations coordinators planning punctual door-to-door delivery routes"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-10 sm:py-20 bg-[#F4F4F6] border-y border-[#111315]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
            <div className="bg-[#FFFFFF] border border-[#111315]/12 rounded-xl p-5 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.03em] text-[#C10510] mb-2">
                Our Mission
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-[#111315] leading-snug mb-3 sm:mb-4">
                Ensure every parcel reaches your door quickly, safely, and on time.
              </h2>
              <p className="text-sm sm:text-base text-[#181B1E]/80 leading-relaxed">
                To eliminate avoidable delays across Mauritius by pairing rapid dispatch
                staging with respectful, uniformed couriers who complete every handover directly
                at the recipient’s doorstep.
              </p>
            </div>

            <div className="bg-[#FFFFFF] border border-[#111315]/12 rounded-xl p-5 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.03em] text-[#C10510] mb-2">
                Our Standard
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-[#111315] leading-snug mb-3 sm:mb-4">
                Deliver speed paired with genuine service quality.
              </h2>
              <p className="text-sm sm:text-base text-[#181B1E]/80 leading-relaxed">
                To be the courier businesses and individuals trust without second thought—known
                for punctual arrivals, careful handling, and courteous human support at every
                step.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-10 sm:py-20 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker="Core Commitments"
            title="Four rules that keep every run on schedule."
            className="mb-8 sm:mb-12"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {CORE_VALUES.map((val, index) => (
              <div
                key={val.id}
                className="pt-5 sm:pt-6 border-t border-[#111315]/15"
              >
                <span className="text-xs font-mono font-semibold text-[#C10510] tabular-nums">
                  0{index + 1}.
                </span>
                <h3 className="mt-1.5 sm:mt-2 text-lg font-bold text-[#111315]">{val.title}</h3>
                <p className="mt-2 text-sm sm:text-base text-[#181B1E]/80 leading-relaxed max-w-[58ch]">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach to Zero-Delay Door Delivery */}
      <section className="py-10 sm:py-20 bg-[#F4F4F6] border-t border-[#111315]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <SectionHeader
                kicker="Zero-Delay Workflow"
                title="From collection to your doorstep without wasted hours."
                description="Every step in our dispatch sequence is designed to keep parcels moving toward timely arrival."
              />
              <div className="mt-6 sm:mt-8">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[#111315] hover:text-[#C10510] transition-colors"
                >
                  <span>Explore delivery services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              <div className="bg-[#FFFFFF] border border-[#111315]/12 rounded-xl p-5 sm:p-6">
                <p className="text-xs font-mono font-medium text-[#C10510] tabular-nums mb-1.5">
                  01 · Prompt Collection &amp; Staging
                </p>
                <h3 className="text-base font-bold text-[#111315]">
                  Sorted directly onto outbound runs
                </h3>
                <p className="mt-2 text-sm text-[#181B1E]/80 leading-relaxed">
                  Parcels are checked and assigned to route vehicles right away so consignments
                  do not sit overnight waiting for batch clearance.
                </p>
              </div>

              <div className="bg-[#FFFFFF] border border-[#111315]/12 rounded-xl p-5 sm:p-6">
                <p className="text-xs font-mono font-medium text-[#C10510] tabular-nums mb-1.5">
                  02 · Punctual Route Dispatch
                </p>
                <h3 className="text-base font-bold text-[#111315]">
                  Fixed departures and careful load protection
                </h3>
                <p className="mt-2 text-sm text-[#181B1E]/80 leading-relaxed">
                  Vehicles depart on disciplined schedules with organized cargo staging,
                  preventing transit delays and protecting fragile parcels.
                </p>
              </div>

              <div className="bg-[#FFFFFF] border border-[#111315]/12 rounded-xl p-5 sm:p-6">
                <p className="text-xs font-mono font-medium text-[#C10510] tabular-nums mb-1.5">
                  03 · Direct Door Handover
                </p>
                <h3 className="text-base font-bold text-[#111315]">
                  Polite arrival and instant payment verification
                </h3>
                <p className="mt-2 text-sm text-[#181B1E]/80 leading-relaxed">
                  Couriers deliver straight to the recipient’s door and verify parcel payment
                  readiness in seconds through the RABEE Driver Portal.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

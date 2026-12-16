import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  MAURITIUS_HUBS,
  MauritiusHub,
  MauritiusRouteMap,
} from '../../components/home/MauritiusRouteMap';
import { QuickActions } from '../../components/home/QuickActions';
import { CONTACT_DETAILS, SITE_IMAGES } from '../../data/siteContent';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const primaryButton =
  'inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[52px] text-[15px] font-semibold text-white bg-[#E30613] hover:bg-[#C10510] rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315]';
const secondaryButton =
  'inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[52px] text-[15px] font-semibold text-[#111315] bg-white border border-[#111315]/20 hover:border-[#111315]/50 rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E30613]';

export default function Home() {
  useDocumentTitle(
    'RABEE – Fast, On-Time Door Delivery Across Mauritius',
    'Door-to-door parcel delivery across Mauritius. Schedule a pickup, request delivery for your business, or apply to drive with RABEE.'
  );

  const [activeHub, setActiveHub] = useState<MauritiusHub>(MAURITIUS_HUBS[0]);

  return (
    <div>
      {/* Hero: text then photo on phones and tablets; photo behind a glass panel on desktop */}
      <section className="relative overflow-hidden bg-white lg:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 lg:py-12 lg:min-h-[clamp(580px,40vw,760px)] lg:flex lg:items-center">
          <div className="relative z-10 lg:w-[43%] lg:rounded-3xl lg:border lg:border-white/70 lg:bg-white/80 lg:backdrop-blur-md lg:p-8 lg:shadow-[0_24px_60px_-28px_rgba(17,19,21,0.45)]">
            <h1 className="text-[clamp(2.25rem,4.8vw,3.9rem)] leading-[1.02] tracking-[-0.035em] font-bold text-[#111315]">
              Collected fast.{' '}
              <span className="block text-balance text-[#E30613]">At your door on time.</span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#181B1E] max-w-[38ch]">
              Door-to-door parcel delivery across Mauritius.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
              <Link to="/pickup" className={primaryButton}>
                Schedule a pickup
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={CONTACT_DETAILS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={secondaryButton}
              >
                <MessageCircle className="w-4 h-4 text-[#E30613]" aria-hidden="true" />
                WhatsApp us
              </a>
            </div>
          </div>
        </div>

        <div className="relative mt-8 aspect-square sm:aspect-[16/10] lg:mt-0 lg:absolute lg:inset-0 lg:aspect-auto">
          <img
            src={SITE_IMAGES.doorstepDelivery}
            alt="RABEE courier handing a parcel to a smiling customer at the front door, with a RABEE van parked behind"
            width={2688}
            height={1512}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover object-[86%_50%] lg:object-[50%_24%]"
          />
        </div>
      </section>

      <QuickActions />

      {/* Coverage */}
      <section className="py-10 sm:py-16 lg:py-20 bg-white" aria-labelledby="coverage-title">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div>
            <h2
              id="coverage-title"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#111315] leading-[1.08]"
            >
              North to south, we deliver.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#181B1E]/80 max-w-[40ch]">
              Choose a town on the map to send a parcel there.
            </p>
            <Link
              to={`/pickup?to=${encodeURIComponent(activeHub.name)}`}
              className={`mt-6 w-full sm:w-auto sm:min-w-[300px] ${primaryButton}`}
            >
              Send a parcel to {activeHub.name}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <MauritiusRouteMap
            activeHubId={activeHub.id}
            onSelectHub={setActiveHub}
            showReadout={false}
          />
        </div>
      </section>
    </div>
  );
}

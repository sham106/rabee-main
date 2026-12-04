import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SafeImage } from '../../components/common/SafeImage';
import { SectionHeader } from '../../components/common/SectionHeader';
import {
  MAURITIUS_HUBS,
  MauritiusHub,
  MauritiusRouteMap,
} from '../../components/home/MauritiusRouteMap';
import {
  DISPATCH_STAGES,
  HERO_DISPATCH_MODES,
  HERO_PILLARS,
  SERVICES_CONTENT,
  SITE_IMAGES,
  WHY_CHOOSE_RABEE,
} from '../../data/siteContent';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export default function Home() {
  useDocumentTitle(
    'RABEE – Fast, On-Time Door Delivery Across Mauritius',
    'Quick parcel delivery, zero delays, courteous service, and direct door-to-door handover across Mauritius—ensuring every parcel reaches you on time.'
  );

  const prefersReducedMotion = useReducedMotion();
  const [activeHub, setActiveHub] = useState<MauritiusHub>(MAURITIUS_HUBS[0]);
  const [selectedDispatchId, setSelectedDispatchId] = useState<string>(HERO_DISPATCH_MODES[0].id);
  const selectedDispatch =
    HERO_DISPATCH_MODES.find((mode) => mode.id === selectedDispatchId) || HERO_DISPATCH_MODES[0];

  const [activeStageId, setActiveStageId] = useState<string>(DISPATCH_STAGES[0].id);
  const activeStage =
    DISPATCH_STAGES.find((stage) => stage.id === activeStageId) || DISPATCH_STAGES[0];

  const featuredService = SERVICES_CONTENT[0];
  const secondaryServices = SERVICES_CONTENT.slice(1);

  return (
    <div>
      {/* Hero Section: Red Editorial Split + White Studio Stage (Animated Mauritius Map & Fleet Van) */}
      <section className="relative overflow-hidden bg-[#C10510] text-[#FFFFFF] border-b border-[#9A040C]">
        {/* Crisp Architectural Grid & Specular Crimson Depth */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#9A040C] via-[#C10510] to-[#B0050F]" />
          <svg
            viewBox="0 0 1440 720"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full opacity-[0.07]"
          >
            <defs>
              <pattern id="rabee-hero-grid" width="72" height="72" patternUnits="userSpaceOnUse">
                <path d="M 72 0 L 0 0 0 72" fill="none" stroke="#FFFFFF" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#rabee-hero-grid)" />
          </svg>
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { opacity: [0.28, 0.52, 0.28], scale: [1, 1.06, 1] }
            }
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-28 right-[8%] w-[440px] h-[440px] rounded-full bg-[#FF424E]/30 blur-[120px]"
          />
          <div className="absolute -bottom-36 left-[4%] w-[360px] h-[360px] rounded-full bg-[#730309]/45 blur-[110px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Left 5 Columns: Editorial Masthead + Interactive Quick Dispatch Dock */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex flex-col justify-between gap-6"
            >
              <div>
                <p className="text-xs font-mono font-medium tracking-[0.02em] text-[#FFE4E6] mb-2.5 sm:mb-3">
                  Mauritius Express Courier
                </p>
                <h1 className="text-[clamp(2.2rem,5vw,3.85rem)] leading-[1.03] tracking-[-0.03em] text-balance">
                  <span className="block font-bold text-[#FFFFFF]">Collected fast.</span>
                  <span className="block font-medium text-[#FFE4E6]">At your door on time.</span>
                </h1>
                <p className="mt-4 text-[15px] sm:text-base text-[#FFFFFF]/90 leading-relaxed max-w-[40ch]">
                  Direct door-to-door courier routes across Mauritius—moving parcels straight from
                  pickup to your doorstep without warehouse delays.
                </p>
              </div>

              {/* Interactive Dispatch Selector & Single Primary Action */}
              <div className="relative rounded-2xl p-5 sm:p-6 bg-[#8F040C]/90 backdrop-blur-xl border border-[#FFFFFF]/22 shadow-[0_24px_56px_-16px_rgba(65,0,5,0.48)] overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#FFFFFF]/80 to-transparent"
                />

                <p className="text-xs font-mono font-medium text-[#FFE4E6]">
                  Quick Dispatch Request
                </p>

                <div
                  role="tablist"
                  aria-label="Delivery request type"
                  className="mt-3 grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#730309]/90 border border-[#FFFFFF]/18"
                >
                  {HERO_DISPATCH_MODES.map((mode) => {
                    const isActive = mode.id === selectedDispatch.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setSelectedDispatchId(mode.id)}
                        className={`min-h-[42px] px-2 text-[11px] sm:text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isActive
                            ? 'bg-[#FFFFFF] text-[#111315] shadow-xs'
                            : 'text-[#FFFFFF]/85 hover:text-[#FFFFFF] hover:bg-[#FFFFFF]/12'
                        }`}
                      >
                        {mode.tabLabel}
                      </button>
                    );
                  })}
                </div>

                <motion.div
                  key={selectedDispatch.id}
                  role="tabpanel"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-4"
                >
                  <p className="text-sm sm:text-base font-semibold text-[#FFFFFF]">
                    {selectedDispatch.windowTitle}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[#FFFFFF]/85 leading-relaxed">
                    {selectedDispatch.promise}
                  </p>
                  <p className="mt-3 pt-3 border-t border-[#FFFFFF]/18 text-[11px] sm:text-xs font-mono text-[#FFE4E6]">
                    {selectedDispatch.flowNote}
                  </p>
                </motion.div>

                <div className="mt-5">
                  <Link
                    to={`/contact?subject=${encodeURIComponent(selectedDispatch.subject)}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] text-sm font-semibold text-[#FFFFFF] bg-[#111315] hover:bg-[#090A0B] rounded-xl border border-[#FFFFFF]/15 shadow-[0_12px_28px_-8px_rgba(17,19,21,0.5)] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
                  >
                    <span>Schedule {selectedDispatch.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>

                  <div className="mt-3.5 pt-3 border-t border-[#FFFFFF]/18 flex items-center justify-between gap-3 text-xs">
                    <Link
                      to="/services"
                      className="font-medium text-[#FFFFFF]/90 hover:text-[#FFFFFF] transition-colors whitespace-nowrap py-0.5"
                    >
                      Compare services &rarr;
                    </Link>
                    <Link
                      to="/driver/login"
                      className="font-semibold text-[#FFFFFF] underline decoration-[#FFFFFF]/45 underline-offset-4 hover:decoration-[#FFFFFF] transition-colors whitespace-nowrap py-0.5"
                    >
                      Driver Portal &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right 7 Columns: Pure White Studio Showcase (Animated Mauritius Map + Attached Rabee Van) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 rounded-2xl overflow-hidden bg-[#FFFFFF] text-[#111315] border border-[#FFFFFF]/45 shadow-[0_32px_72px_-18px_rgba(65,0,5,0.58)] flex flex-col justify-between"
            >
              {/* Crisp Architectural Header Bar */}
              <div className="px-4 py-3 sm:px-6 border-b border-[#111315]/10 flex items-center justify-between gap-3 bg-[#FFFFFF]">
                <span className="text-xs font-mono font-semibold text-[#C10510] whitespace-nowrap">
                  Island-Wide Route Network
                </span>
                <span className="text-xs font-medium text-[#181B1E]/75 tabular-nums truncate">
                  {activeHub.name} · {activeHub.dispatchWindow}
                </span>
              </div>

              {/* Unified White Studio Stage: Interactive Mauritius Map + Loaded Rabee Van */}
              <div className="grid grid-cols-1 md:grid-cols-12 flex-1 bg-[#FFFFFF] items-stretch relative">
                {/* Interactive Animated Mauritius Map */}
                <div className="md:col-span-6 p-4 sm:p-5 flex flex-col justify-between relative z-10">
                  <MauritiusRouteMap activeHubId={activeHub.id} onSelectHub={setActiveHub} />
                </div>

                {/* Attached Rabee LTD Van & Parcels */}
                <div className="md:col-span-6 relative overflow-hidden bg-[#FFFFFF] h-[300px] sm:h-[350px] md:h-auto md:min-h-[430px] flex items-end justify-end">
                  {/* Subtle trajectory guide connecting the van loading bay toward the island map */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 260 220"
                    className="hidden md:block pointer-events-none absolute top-4 left-0 w-44 h-36 opacity-50"
                  >
                    <motion.path
                      d="M 195 52 Q 95 20 8 88"
                      fill="none"
                      stroke="#E30613"
                      strokeWidth="1.5"
                      strokeDasharray="5 6"
                      initial={false}
                      animate={prefersReducedMotion ? undefined : { strokeDashoffset: [22, 0] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                    />
                  </svg>

                  <SafeImage
                    src={SITE_IMAGES.heroStudioVan}
                    alt="RABEE LTD courier delivery van with open rear doors stacked with branded parcels"
                    className="w-full h-full object-contain object-right-bottom scale-[1.3] sm:scale-[1.36] md:scale-[1.44] origin-[95%_76%]"
                    priority
                  />
                </div>
              </div>

              {/* Docked 3-Pillar Operational Rail */}
              <div className="bg-[#F4F4F6] border-t border-[#111315]/10 px-4 py-3.5 sm:px-6 sm:py-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#111315]/12">
                  {HERO_PILLARS.map((pillar) => (
                    <div
                      key={pillar.index}
                      className="py-2 first:pt-0 last:pb-0 sm:py-0 sm:px-5 sm:first:pl-0 sm:last:pr-0 flex sm:block items-baseline justify-between gap-3"
                    >
                      <p className="text-xs font-mono font-semibold text-[#C10510] tabular-nums whitespace-nowrap">
                        {pillar.index} · {pillar.title}
                      </p>
                      <p className="text-xs sm:text-[13px] text-[#181B1E]/80 sm:mt-1 text-right sm:text-left">
                        {pillar.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Asymmetric Bento Services Showcase */}
      <section className="py-10 sm:py-16 lg:py-24 bg-[#F4F4F6] border-b border-[#111315]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-5 mb-7 sm:mb-12">
            <SectionHeader
              kicker="Delivery Services"
              title="Built for speed at pickup and care at your door."
              description="Whether sending a single urgent parcel or running daily retail orders, every RABEE service is engineered to remove delays."
            />
            <Link
              to="/services"
              className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[#111315] hover:text-[#C10510] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>Compare all services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="space-y-5 sm:space-y-8">
            {/* Marquee Featured Service Card (Full-width Asymmetric Split) */}
            <motion.article
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 lg:grid-cols-12 rounded-xl overflow-hidden border border-[#9A040C] bg-[#C10510] text-[#FFFFFF]"
            >
              <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[360px] bg-[#8F040C] overflow-hidden">
                <SafeImage
                  src={featuredService.image}
                  alt={featuredService.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-5 p-5 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-mono font-medium text-[#FFE4E6] tabular-nums mb-2">
                    {featuredService.index} · {featuredService.tagline}
                  </p>
                  <h3 className="text-xl sm:text-[1.75rem] font-bold text-[#FFFFFF] leading-snug tracking-tight text-balance">
                    {featuredService.title}
                  </h3>
                  <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-[#FFFFFF]/88 leading-relaxed">
                    {featuredService.summary}
                  </p>

                  <ul className="mt-4 sm:mt-5 pt-4 sm:pt-5 border-t border-[#FFFFFF]/20 space-y-2 text-sm text-[#FFFFFF]/92">
                    {featuredService.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="text-[#FFE4E6] font-mono shrink-0" aria-hidden="true">
                          —
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 sm:mt-7 pt-4 sm:pt-5 border-t border-[#FFFFFF]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <span className="text-xs text-[#FFFFFF]/75">{featuredService.scopeNote}</span>
                  <Link
                    to={`/services#${featuredService.id}`}
                    className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-[#FFFFFF] hover:text-[#FFE4E6] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
                  >
                    <span>Explore details</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.article>

            {/* Supporting Two-Column Services */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
              {secondaryServices.map((service, idx) => (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="group flex flex-col bg-[#FFFFFF] border border-[#111315]/12 rounded-xl overflow-hidden"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#F4F4F6] border-b border-[#111315]/10">
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-5 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-mono font-medium text-[#C10510] tabular-nums mb-2">
                        {service.index} · {service.tagline}
                      </p>
                      <h3 className="text-lg sm:text-xl font-bold text-[#111315] leading-snug">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm sm:text-base text-[#181B1E]/80 leading-relaxed">
                        {service.summary}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#111315]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <span className="text-xs text-[#181B1E]/65">{service.scopeNote}</span>
                      <Link
                        to={`/services#${service.id}`}
                        className="inline-flex items-center gap-1.5 min-h-[36px] text-xs font-semibold text-[#111315] hover:text-[#C10510] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
                      >
                        <span>Service details</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Red Brand Band: Interactive Zero-Delay Dispatch Standard */}
      <section className="py-10 sm:py-20 lg:py-24 bg-[#C10510] text-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.03em] text-[#FFE4E6] mb-2">
                The On-Time Standard
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[2.125rem] font-bold tracking-tight text-[#FFFFFF] leading-[1.15] text-balance">
                How we ensure every parcel arrives without delay.
              </h2>
              <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[#FFFFFF]/88 leading-relaxed max-w-[46ch]">
                Most late parcels stall in warehouse queues before they ever reach a vehicle. Our
                three-stage flow keeps consignments moving continuously to your doorstep.
              </p>

              {/* Interactive Stage Selector — clean 3-col single row on mobile */}
              <div
                role="tablist"
                aria-label="RABEE zero-delay dispatch stages"
                className="mt-6 sm:mt-7 grid grid-cols-3 gap-1.5 sm:gap-2 p-1.5 bg-[#8F040C] border border-[#FFFFFF]/20 rounded-lg"
              >
                {DISPATCH_STAGES.map((stage) => {
                  const isActive = stage.id === activeStage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveStageId(stage.id)}
                      className={`min-h-[44px] px-2 sm:px-3.5 py-2 text-[11px] sm:text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#FFFFFF] text-[#111315] shadow-xs'
                          : 'text-[#FFFFFF]/85 hover:text-[#FFFFFF] hover:bg-[#FFFFFF]/12'
                      }`}
                    >
                      {stage.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Stage Detail Panel */}
            <div className="lg:col-span-7">
              <motion.div
                key={activeStage.id}
                role="tabpanel"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#8F040C] border border-[#FFFFFF]/20 rounded-xl p-5 sm:p-8 lg:p-10 space-y-5 sm:space-y-6"
              >
                <div>
                  <p className="text-xs font-mono font-medium text-[#FFE4E6] tabular-nums mb-2">
                    {activeStage.step} · {activeStage.label}
                  </p>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#FFFFFF] leading-snug text-balance">
                    {activeStage.headline}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#FFFFFF]/88 leading-relaxed max-w-[60ch]">
                    {activeStage.summary}
                  </p>
                </div>

                <div className="pt-6 border-t border-[#FFFFFF]/20 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <p className="text-xs text-[#FFFFFF]/70 mb-1">Delay Prevention Rule</p>
                    <p className="text-sm font-semibold text-[#FFFFFF]">
                      {activeStage.commitment}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#FFFFFF]/70 mb-1">What You Experience</p>
                    <p className="text-sm font-semibold text-[#FFE4E6]">
                      {activeStage.doorstepDetail}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Split: Why RABEE Stands Apart */}
      <section className="py-10 sm:py-16 lg:py-24 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-14 items-stretch">
            <div className="lg:col-span-5">
              <div className="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[380px] rounded-xl overflow-hidden border border-[#111315]/12 bg-[#F4F4F6]">
                <SafeImage
                  src={SITE_IMAGES.operationsTeam}
                  alt="RABEE dispatch coordinators organizing same-day delivery routes in Mauritius"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center py-1">
              <SectionHeader
                kicker="Why RABEE"
                title="Fast delivery means nothing without attentive service at the door."
                description="Across Mauritius, customers remember two things: did the parcel arrive on time, and how were they treated when it arrived? We build our entire operation around getting both right."
              />

              <div className="mt-7 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 sm:gap-y-6">
                {WHY_CHOOSE_RABEE.map((pillar) => (
                  <div key={pillar.id} className="pt-4 border-t border-[#111315]/15">
                    <span className="block text-xs font-mono font-semibold text-[#C10510] tabular-nums mb-1.5">
                      {pillar.index}.
                    </span>
                    <h3 className="text-base font-bold text-[#111315] mb-1.5">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#181B1E]/80 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 sm:mt-8">
                <Link
                  to="/about"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] text-sm font-semibold text-[#FFFFFF] bg-[#111315] hover:bg-[#090A0B] rounded-lg sm:rounded-md transition-colors whitespace-nowrap"
                >
                  <span>How RABEE Operates</span>
                  <ArrowRight className="w-4 h-4 text-[#FF4D55]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Contact CTA */}
      <section className="bg-[#F4F4F6] border-t border-[#111315]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.03em] text-[#C10510] mb-2">
                Send With Confidence
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111315] leading-snug text-balance">
                Ready for quick, on-time door delivery across Mauritius?
              </h2>
              <p className="mt-3 text-base text-[#181B1E]/80 leading-relaxed">
                Speak with the RABEE team to arrange a delivery, set up daily business pickups,
                or discuss reliable door-to-door distribution.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 shrink-0">
              <Link
                to="/contact?subject=Delivery+Request"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] text-sm font-semibold text-[#FFFFFF] bg-[#E30613] hover:bg-[#C10510] rounded-md transition-colors whitespace-nowrap"
              >
                <span>Schedule a Delivery</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

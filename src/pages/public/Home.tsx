import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SafeImage } from '../../components/common/SafeImage';
import { SectionHeader } from '../../components/common/SectionHeader';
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
      {/* Hero Section: Asymmetric Editorial Masthead + Frosted Glass-Glow Dispatch Dock */}
      <section className="relative overflow-hidden bg-[#0A272E] text-[#FCFCFA] border-b border-[#FCFCFA]/10">
        {/* Atmospheric Deep Petrol Backdrop & Subtle Radial Glass-Glow */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <SafeImage
            src={SITE_IMAGES.heroFleet}
            alt=""
            className="w-full h-full object-cover opacity-20 md:opacity-25 scale-[1.04]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A272E]/95 via-[#0F3842]/88 to-[#0A272E]" />
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { opacity: [0.38, 0.62, 0.38], scale: [1, 1.07, 1] }
            }
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-24 right-[6%] w-[420px] h-[420px] rounded-full bg-[#D99B26]/20 blur-[120px]"
          />
          <div className="absolute -bottom-32 left-[8%] w-[360px] h-[360px] rounded-full bg-[#1C6373]/30 blur-[110px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 sm:pt-12 sm:pb-14 lg:pt-14 lg:pb-16">
          {/* Asymmetric Editorial Type Masthead (Zero Twin-Button Cliché) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-end pb-6 sm:pb-9 lg:pb-10"
          >
            <div className="lg:col-span-8">
              <p className="text-xs font-mono font-medium tracking-[0.02em] text-[#D99B26] mb-2.5 sm:mb-3">
                Mauritius Door-to-Door Courier
              </p>
              <h1 className="text-[clamp(2.2rem,6.6vw,4.35rem)] leading-[1.03] tracking-[-0.03em] text-balance">
                <span className="block font-bold text-[#FCFCFA]">Collected fast.</span>
                <span className="block font-medium text-[#D99B26]">At your door on time.</span>
              </h1>
            </div>

            <div className="lg:col-span-4 lg:pb-1 border-t border-[#FCFCFA]/12 pt-4 lg:border-t-0 lg:pt-0">
              <p className="text-[15px] sm:text-base text-[#FCFCFA]/82 leading-relaxed max-w-[38ch]">
                No sorting bottlenecks or late drop-offs. RABEE collects quickly and delivers
                straight to the recipient’s door across Mauritius.
              </p>
              <Link
                to="/services"
                className="group inline-flex items-center gap-2 mt-3.5 py-1 text-sm font-semibold text-[#FCFCFA] hover:text-[#D99B26] transition-colors whitespace-nowrap"
              >
                <span>Compare delivery services</span>
                <ArrowRight
                  className="w-4 h-4 text-[#D99B26] transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.div>

          {/* Asymmetric 8:4 Frosted Cinema Canvas + Interactive Quick Dispatch Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch">
            {/* Left 8 Columns: Cinema Fleet Showcase + Hairline-Divided Operational Rail */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8 rounded-2xl overflow-hidden border border-[#FCFCFA]/18 bg-[#0F3842] shadow-[0_28px_70px_-18px_rgba(0,0,0,0.6)] flex flex-col justify-between"
            >
              <div className="relative aspect-[16/9] lg:aspect-auto lg:flex-1 lg:min-h-[340px] overflow-hidden bg-[#0A272E]">
                <motion.div
                  initial={prefersReducedMotion ? false : { scale: 1.04, opacity: 0.85 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full"
                >
                  <SafeImage
                    src={SITE_IMAGES.heroFleet}
                    alt="RABEE commercial delivery vehicle loaded for prompt door-to-door dispatch across Mauritius"
                    className="w-full h-full object-cover"
                    priority
                  />
                </motion.div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A272E]/75 via-transparent to-[#0A272E]/15"
                />

                {/* Minimal Architectural Registration Marks */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 800 450"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 w-full h-full"
                >
                  <path
                    d="M 22 58 L 22 22 L 58 22"
                    fill="none"
                    stroke="#D99B26"
                    strokeWidth="2.5"
                    strokeLinecap="square"
                  />
                  <path
                    d="M 742 428 L 778 428 L 778 392"
                    fill="none"
                    stroke="rgba(252, 252, 250, 0.72)"
                    strokeWidth="2"
                    strokeLinecap="square"
                  />
                </svg>
              </div>

              {/* Docked Frosted Spec Rail (Hairline Vertical Rules, Zero Box Clutter) */}
              <div className="bg-[#0A272E]/84 backdrop-blur-xl border-t border-[#FCFCFA]/15 px-4 py-3.5 sm:px-6 sm:py-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#FCFCFA]/12">
                  {HERO_PILLARS.map((pillar) => (
                    <div
                      key={pillar.index}
                      className="py-2 first:pt-0 last:pb-0 sm:py-0 sm:px-5 sm:first:pl-0 sm:last:pr-0 flex sm:block items-baseline justify-between gap-3"
                    >
                      <p className="text-xs font-mono font-semibold text-[#D99B26] tabular-nums whitespace-nowrap">
                        {pillar.index} · {pillar.title}
                      </p>
                      <p className="text-xs sm:text-[13px] text-[#FCFCFA]/80 sm:mt-1 text-right sm:text-left">
                        {pillar.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right 4 Columns: Frosted Glass-Glow Interactive Quick Dispatch Card */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 relative rounded-2xl p-5 sm:p-6 bg-[#FCFCFA]/9 backdrop-blur-2xl border border-[#FCFCFA]/22 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.52)] flex flex-col justify-between overflow-hidden"
            >
              {/* Specular Gold Rim + Subtle Compositor Light Sweep */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#D99B26]/85 to-transparent"
              />
              {!prefersReducedMotion && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-0.5 overflow-hidden"
                >
                  <motion.div
                    animate={{ x: ['-100%', '220%'] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#D99B26]/65 to-transparent"
                  />
                </div>
              )}

              <div>
                <p className="text-xs font-mono font-medium text-[#D99B26]">
                  Quick Dispatch Request
                </p>
                <h2 className="text-lg sm:text-xl font-bold text-[#FCFCFA] mt-1 tracking-tight">
                  Choose what you are sending
                </h2>

                {/* Interactive Single-Line Delivery Type Selector */}
                <div
                  role="tablist"
                  aria-label="Delivery request type"
                  className="mt-4 grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#0A272E]/85 border border-[#FCFCFA]/15"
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
                            ? 'bg-[#D99B26] text-[#10191C]'
                            : 'text-[#FCFCFA]/80 hover:text-[#FCFCFA] hover:bg-[#FCFCFA]/10'
                        }`}
                      >
                        {mode.tabLabel}
                      </button>
                    );
                  })}
                </div>

                {/* Live-Updated Dispatch Summary */}
                <motion.div
                  key={selectedDispatch.id}
                  role="tabpanel"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-5"
                >
                  <p className="text-sm sm:text-base font-semibold text-[#FCFCFA]">
                    {selectedDispatch.windowTitle}
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#FCFCFA]/78 leading-relaxed">
                    {selectedDispatch.promise}
                  </p>
                  <p className="mt-4 pt-3.5 border-t border-[#FCFCFA]/12 text-[11px] sm:text-xs font-mono text-[#D99B26]">
                    {selectedDispatch.flowNote}
                  </p>
                </motion.div>
              </div>

              {/* Single Unmistakable Primary Action + Quiet Driver Link */}
              <div className="mt-6">
                <Link
                  to={`/contact?subject=${encodeURIComponent(selectedDispatch.subject)}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] text-sm font-semibold text-[#10191C] bg-[#D99B26] hover:bg-[#C28618] rounded-xl shadow-[0_12px_28px_-8px_rgba(217,155,38,0.45)] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCFCFA]"
                >
                  <span>Schedule {selectedDispatch.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>

                <div className="mt-3.5 pt-3 border-t border-[#FCFCFA]/12 flex items-center justify-between gap-2 text-xs text-[#FCFCFA]/72">
                  <span>Courier field verification</span>
                  <Link
                    to="/driver/login"
                    className="font-semibold text-[#D99B26] hover:text-[#FCFCFA] transition-colors whitespace-nowrap py-0.5"
                  >
                    Driver Portal &rarr;
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Asymmetric Bento Services Showcase */}
      <section className="py-10 sm:py-16 lg:py-24 bg-[#EFF3F4] border-b border-[#0F3842]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-5 mb-7 sm:mb-12">
            <SectionHeader
              kicker="Delivery Services"
              title="Built for speed at pickup and care at your door."
              description="Whether sending a single urgent parcel or running daily retail orders, every RABEE service is engineered to remove delays."
            />
            <Link
              to="/services"
              className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[#0F3842] hover:text-[#94660E] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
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
              className="grid grid-cols-1 lg:grid-cols-12 rounded-xl overflow-hidden border border-[#0F3842]/15 bg-[#0F3842] text-[#FCFCFA]"
            >
              <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[360px] bg-[#0A272E] overflow-hidden">
                <SafeImage
                  src={featuredService.image}
                  alt={featuredService.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-5 p-5 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-mono font-medium text-[#D99B26] tabular-nums mb-2">
                    {featuredService.index} · {featuredService.tagline}
                  </p>
                  <h3 className="text-xl sm:text-[1.75rem] font-bold text-[#FCFCFA] leading-snug tracking-tight text-balance">
                    {featuredService.title}
                  </h3>
                  <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-[#FCFCFA]/80 leading-relaxed">
                    {featuredService.summary}
                  </p>

                  <ul className="mt-4 sm:mt-5 pt-4 sm:pt-5 border-t border-[#FCFCFA]/15 space-y-2 text-sm text-[#FCFCFA]/90">
                    {featuredService.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="text-[#D99B26] font-mono shrink-0" aria-hidden="true">
                          —
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 sm:mt-7 pt-4 sm:pt-5 border-t border-[#FCFCFA]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <span className="text-xs text-[#FCFCFA]/65">{featuredService.scopeNote}</span>
                  <Link
                    to={`/services#${featuredService.id}`}
                    className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-[#D99B26] hover:text-[#FCFCFA] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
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
                  className="group flex flex-col bg-[#FCFCFA] border border-[#0F3842]/12 rounded-xl overflow-hidden"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#EFF3F4] border-b border-[#0F3842]/10">
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-5 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-mono font-medium text-[#94660E] tabular-nums mb-2">
                        {service.index} · {service.tagline}
                      </p>
                      <h3 className="text-lg sm:text-xl font-bold text-[#0F3842] leading-snug">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm sm:text-base text-[#10191C]/80 leading-relaxed">
                        {service.summary}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#0F3842]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <span className="text-xs text-[#10191C]/65">{service.scopeNote}</span>
                      <Link
                        to={`/services#${service.id}`}
                        className="inline-flex items-center gap-1.5 min-h-[36px] text-xs font-semibold text-[#0F3842] hover:text-[#94660E] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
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

      {/* Dark Maritime Band: Interactive Zero-Delay Dispatch Standard */}
      <section className="py-10 sm:py-20 lg:py-24 bg-[#0F3842] text-[#FCFCFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.03em] text-[#D99B26] mb-2">
                The On-Time Standard
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[2.125rem] font-bold tracking-tight text-[#FCFCFA] leading-[1.15] text-balance">
                How we ensure every parcel arrives without delay.
              </h2>
              <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[#FCFCFA]/80 leading-relaxed max-w-[46ch]">
                Most late parcels stall in warehouse queues before they ever reach a vehicle. Our
                three-stage flow keeps consignments moving continuously to your doorstep.
              </p>

              {/* Interactive Stage Selector — clean 3-col single row on mobile */}
              <div
                role="tablist"
                aria-label="RABEE zero-delay dispatch stages"
                className="mt-6 sm:mt-7 grid grid-cols-3 gap-1.5 sm:gap-2 p-1.5 bg-[#0A272E] border border-[#FCFCFA]/12 rounded-lg"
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
                          ? 'bg-[#D99B26] text-[#10191C]'
                          : 'text-[#FCFCFA]/80 hover:text-[#FCFCFA] hover:bg-[#FCFCFA]/10'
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
                className="bg-[#0A272E] border border-[#FCFCFA]/12 rounded-xl p-5 sm:p-8 lg:p-10 space-y-5 sm:space-y-6"
              >
                <div>
                  <p className="text-xs font-mono font-medium text-[#D99B26] tabular-nums mb-2">
                    {activeStage.step} · {activeStage.label}
                  </p>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#FCFCFA] leading-snug text-balance">
                    {activeStage.headline}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#FCFCFA]/80 leading-relaxed max-w-[60ch]">
                    {activeStage.summary}
                  </p>
                </div>

                <div className="pt-6 border-t border-[#FCFCFA]/15 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <p className="text-xs text-[#FCFCFA]/60 mb-1">Delay Prevention Rule</p>
                    <p className="text-sm font-semibold text-[#FCFCFA]">
                      {activeStage.commitment}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#FCFCFA]/60 mb-1">What You Experience</p>
                    <p className="text-sm font-semibold text-[#D99B26]">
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
      <section className="py-10 sm:py-16 lg:py-24 bg-[#FCFCFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-14 items-stretch">
            <div className="lg:col-span-5">
              <div className="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[380px] rounded-xl overflow-hidden border border-[#0F3842]/12 bg-[#EFF3F4]">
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
                  <div key={pillar.id} className="pt-4 border-t border-[#0F3842]/15">
                    <span className="block text-xs font-mono font-semibold text-[#94660E] tabular-nums mb-1.5">
                      {pillar.index}.
                    </span>
                    <h3 className="text-base font-bold text-[#0F3842] mb-1.5">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#10191C]/80 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 sm:mt-8">
                <Link
                  to="/about"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] text-sm font-semibold text-[#FCFCFA] bg-[#0F3842] hover:bg-[#0A272E] rounded-lg sm:rounded-md transition-colors whitespace-nowrap"
                >
                  <span>How RABEE Operates</span>
                  <ArrowRight className="w-4 h-4 text-[#D99B26]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Contact CTA */}
      <section className="bg-[#EFF3F4] border-t border-[#0F3842]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.03em] text-[#94660E] mb-2">
                Send With Confidence
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F3842] leading-snug text-balance">
                Ready for quick, on-time door delivery across Mauritius?
              </h2>
              <p className="mt-3 text-base text-[#10191C]/80 leading-relaxed">
                Speak with the RABEE team to arrange a delivery, set up daily business pickups,
                or discuss reliable door-to-door distribution.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 shrink-0">
              <Link
                to="/contact?subject=Delivery+Request"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] text-sm font-semibold text-[#10191C] bg-[#D99B26] hover:bg-[#C28618] rounded-md transition-colors whitespace-nowrap"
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

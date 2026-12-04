import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, MapPin, PackageSearch, Send } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SafeImage } from '../../components/common/SafeImage';
import { SectionHeader } from '../../components/common/SectionHeader';
import { HillsBackdrop } from '../../components/home/HillsBackdrop';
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

// Mauritian dusk: brand red at the horizon, deepening to maroon overhead.
const HERO_BACKGROUND: React.CSSProperties = {
  backgroundImage:
    'radial-gradient(ellipse 70% 50% at 70% 78%, rgba(255,140,110,0.5), transparent 70%), linear-gradient(180deg, #3E0207 0%, #7A040A 36%, #B8060F 66%, #E30613 100%)',
};

const TRUST_ITEMS = [
  ...HERO_PILLARS,
  {
    index: '04',
    title: 'Island Coverage',
    detail: `${MAURITIUS_HUBS.length} active corridors, coast to highlands`,
  },
];

export default function Home() {
  useDocumentTitle(
    'RABEE – Fast, On-Time Door Delivery Across Mauritius',
    'Quick parcel delivery, zero delays, courteous service, and direct door-to-door handover across Mauritius—ensuring every parcel reaches you on time.'
  );

  const prefersReducedMotion = useReducedMotion();
  const [activeHub, setActiveHub] = useState<MauritiusHub>(MAURITIUS_HUBS[0]);
  const [cardMode, setCardMode] = useState<'send' | 'track'>('send');
  const [trackingRef, setTrackingRef] = useState('');
  const [selectedDispatchId, setSelectedDispatchId] = useState<string>(HERO_DISPATCH_MODES[0].id);
  const selectedDispatch =
    HERO_DISPATCH_MODES.find((mode) => mode.id === selectedDispatchId) || HERO_DISPATCH_MODES[0];

  const [activeStageId, setActiveStageId] = useState<string>(DISPATCH_STAGES[0].id);
  const activeStage =
    DISPATCH_STAGES.find((stage) => stage.id === activeStageId) || DISPATCH_STAGES[0];
  const activeStageIndex = DISPATCH_STAGES.findIndex((stage) => stage.id === activeStage.id);

  const featuredService = SERVICES_CONTENT[0];
  const secondaryServices = SERVICES_CONTENT.slice(1);

  return (
    <div>
      {/* Hero: Mauritian dusk — red sky, layered hills, large island route map */}
      <section
        className="relative isolate overflow-hidden text-white"
        style={HERO_BACKGROUND}
      >
        <HillsBackdrop className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-[clamp(190px,34vw,400px)]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-36 sm:pt-12 sm:pb-44 lg:pt-14 lg:pb-56">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: promise + Send / Track card */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 min-w-0"
            >
              <p className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-white/90 bg-white/10 border border-white/20 rounded-full pl-2.5 pr-3 py-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FFB4B8]" aria-hidden="true" />
                Mauritius Express Courier
              </p>
              <h1 className="mt-4 text-[clamp(2.1rem,6.4vw,3.75rem)] leading-[1.04] tracking-[-0.03em] text-balance">
                <span className="block font-bold text-white">Collected fast.</span>
                <span className="block font-medium text-[#FFD9DB]">At your door on time.</span>
              </h1>
              <p className="mt-4 text-[15px] sm:text-base text-white/90 leading-relaxed max-w-[44ch]">
                Direct door-to-door courier routes across Mauritius, from the northern coast to the
                southern hills, without warehouse delays.
              </p>

              {/* Send / Track card */}
              <div className="mt-6 sm:mt-8 rounded-2xl bg-white text-[#111315] p-3.5 sm:p-5 shadow-[0_28px_60px_-18px_rgba(40,0,4,0.75)]">
                <div
                  role="tablist"
                  aria-label="What would you like to do?"
                  className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#F4F4F6]"
                >
                  {(
                    [
                      { id: 'send', label: 'Send a parcel', Icon: Send },
                      { id: 'track', label: 'Track a parcel', Icon: PackageSearch },
                    ] as const
                  ).map(({ id, label, Icon }) => {
                    const isActive = cardMode === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        role="tab"
                        id={`hero-tab-${id}`}
                        aria-selected={isActive}
                        aria-controls={`hero-panel-${id}`}
                        onClick={() => setCardMode(id)}
                        className={`min-h-[44px] px-2 inline-flex items-center justify-center gap-2 text-[13px] sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E30613] ${
                          isActive
                            ? 'bg-white text-[#111315] shadow-sm'
                            : 'text-[#181B1E]/70 hover:text-[#111315]'
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#E30613]' : ''}`}
                          aria-hidden="true"
                        />
                        <span className="whitespace-nowrap">{label}</span>
                      </button>
                    );
                  })}
                </div>

                {cardMode === 'send' ? (
                  <div
                    role="tabpanel"
                    id="hero-panel-send"
                    aria-labelledby="hero-tab-send"
                    className="mt-4 space-y-4"
                  >
                    <fieldset>
                      <legend className="text-xs font-semibold text-[#181B1E]/70 mb-1.5">
                        What are you sending?
                      </legend>
                      <div className="grid grid-cols-3 gap-1.5">
                        {HERO_DISPATCH_MODES.map((mode) => {
                          const isActive = mode.id === selectedDispatch.id;
                          return (
                            <button
                              key={mode.id}
                              type="button"
                              aria-pressed={isActive}
                              onClick={() => setSelectedDispatchId(mode.id)}
                              className={`min-h-[44px] px-1.5 text-xs sm:text-[13px] font-semibold rounded-lg border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E30613] ${
                                isActive
                                  ? 'border-[#E30613] bg-[#FFF1F2] text-[#9A040C]'
                                  : 'border-[#111315]/15 text-[#181B1E]/80 hover:border-[#111315]/40'
                              }`}
                            >
                              {mode.tabLabel}
                            </button>
                          );
                        })}
                      </div>
                      <p className="mt-2 text-[13px] text-[#181B1E]/75 leading-snug">
                        <span className="font-semibold text-[#111315]">
                          {selectedDispatch.windowTitle}.
                        </span>{' '}
                        {selectedDispatch.flowNote}
                      </p>
                    </fieldset>

                    <div>
                      <label
                        htmlFor="hero-area"
                        className="block text-xs font-semibold text-[#181B1E]/70 mb-1.5"
                      >
                        Delivering to
                      </label>
                      <div className="relative">
                        <MapPin
                          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#E30613]"
                          aria-hidden="true"
                        />
                        <select
                          id="hero-area"
                          value={activeHub.id}
                          onChange={(e) => {
                            const hub = MAURITIUS_HUBS.find((h) => h.id === e.target.value);
                            if (hub) setActiveHub(hub);
                          }}
                          className="w-full min-h-[48px] appearance-none rounded-lg border border-[#111315]/20 bg-white pl-9 pr-9 text-base text-[#111315] focus:outline-2 focus:outline-offset-2 focus:outline-[#E30613]"
                        >
                          {MAURITIUS_HUBS.map((hub) => (
                            <option key={hub.id} value={hub.id}>
                              {hub.name} · {hub.region}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#181B1E]/60"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <Link
                      to={`/contact?subject=${encodeURIComponent(
                        `${selectedDispatch.subject} – ${activeHub.name}`
                      )}`}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[50px] text-sm font-semibold text-white bg-[#E30613] hover:bg-[#C10510] rounded-xl shadow-[0_12px_24px_-10px_rgba(227,6,19,0.7)] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315]"
                    >
                      <span>Schedule {selectedDispatch.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                ) : (
                  <div
                    role="tabpanel"
                    id="hero-panel-track"
                    aria-labelledby="hero-tab-track"
                    className="mt-4 space-y-4"
                  >
                    <div>
                      <label
                        htmlFor="hero-ref"
                        className="block text-xs font-semibold text-[#181B1E]/70 mb-1.5"
                      >
                        Parcel reference
                      </label>
                      <input
                        id="hero-ref"
                        type="text"
                        value={trackingRef}
                        onChange={(e) => setTrackingRef(e.target.value)}
                        autoComplete="off"
                        autoCapitalize="characters"
                        placeholder="e.g. RB-123456"
                        className="w-full min-h-[48px] rounded-lg border border-[#111315]/20 bg-white px-3.5 text-base text-[#111315] placeholder:text-[#181B1E]/40 focus:outline-2 focus:outline-offset-2 focus:outline-[#E30613]"
                      />
                      <p className="mt-2 text-[13px] text-[#181B1E]/75 leading-snug">
                        Share your reference and a RABEE coordinator will confirm where your parcel is.
                      </p>
                    </div>
                    <Link
                      to={`/contact?subject=${encodeURIComponent(
                        trackingRef.trim()
                          ? `Parcel Status Request – ${trackingRef.trim()}`
                          : 'Parcel Status Request'
                      )}`}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[50px] text-sm font-semibold text-white bg-[#111315] hover:bg-[#090A0B] rounded-xl transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E30613]"
                    >
                      <span>Request status update</span>
                      <ArrowRight className="w-4 h-4 shrink-0 text-[#FF4D55]" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>

              <Link
                to="/services"
                className="mt-4 inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-white/95 hover:text-white underline decoration-white/40 underline-offset-4 hover:decoration-white transition-colors"
              >
                Compare services <span aria-hidden="true">&rarr;</span>
              </Link>
            </motion.div>

            {/* Right: the island */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 min-w-0"
            >
              <div className="flex items-center justify-between gap-3 mb-2 text-xs sm:text-[13px]">
                <span className="font-semibold text-white">Island-wide route network</span>
                <span className="text-white/80 tabular-nums truncate">
                  {MAURITIUS_HUBS.length} corridors · {activeHub.dispatchWindow}
                </span>
              </div>
              <MauritiusRouteMap activeHubId={activeHub.id} onSelectHub={setActiveHub} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust strip: sits on the charcoal foreground hill */}
      <section className="bg-[#111315] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-5">
            {TRUST_ITEMS.map((item) => (
              <div key={item.index} className="flex items-baseline gap-3 sm:block">
                <dt className="text-xs font-mono font-semibold text-[#FF6B73] tabular-nums whitespace-nowrap">
                  {item.index} · {item.title}
                </dt>
                <dd className="sm:mt-1 text-[13px] sm:text-sm text-white/75">{item.detail}</dd>
              </div>
            ))}
          </dl>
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
              className="grid grid-cols-1 lg:grid-cols-12 rounded-xl overflow-hidden border border-[#111315] bg-[#111315] text-[#FFFFFF]"
            >
              <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[360px] bg-[#1D2024] overflow-hidden">
                <SafeImage
                  src={featuredService.image}
                  alt={featuredService.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-5 p-5 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-mono font-medium text-[#FF6B73] tabular-nums mb-2">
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
                        <span className="text-[#FF6B73] font-mono shrink-0" aria-hidden="true">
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
                {/* Route stepper: shows how far along the dispatch journey this stage is */}
                <div className="flex items-center" aria-hidden="true">
                  {DISPATCH_STAGES.map((stage, i) => {
                    const reached = i <= activeStageIndex;
                    return (
                      <React.Fragment key={stage.id}>
                        <span
                          className={`shrink-0 w-3.5 h-3.5 rounded-full border-2 transition-colors ${
                            reached ? 'bg-white border-white' : 'border-white/40'
                          }`}
                        />
                        {i < DISPATCH_STAGES.length - 1 && (
                          <span
                            className={`flex-1 h-0.5 mx-1.5 rounded-full transition-colors ${
                              i < activeStageIndex ? 'bg-white' : 'bg-white/25'
                            }`}
                          />
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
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
      <section className="bg-[#FFFFFF] border-t border-[#111315]/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 lg:pt-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-7 lg:py-20">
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
              <div className="mt-6 sm:mt-7">
                <Link
                  to="/contact?subject=Delivery+Request"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[50px] text-sm font-semibold text-[#FFFFFF] bg-[#E30613] hover:bg-[#C10510] rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>Schedule a Delivery</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* RABEE van, cropped so the vehicle sits on the section's bottom edge */}
            <div className="lg:col-span-5 relative h-[200px] sm:h-[260px] lg:h-[380px] self-end">
              <SafeImage
                src={SITE_IMAGES.heroStudioVan}
                alt="RABEE LTD courier delivery van with open rear doors stacked with branded parcels"
                className="absolute right-0 bottom-[-27%] h-[160%] w-auto max-w-none mix-blend-multiply select-none"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

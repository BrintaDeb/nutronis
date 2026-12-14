import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileUp,
  FlaskConical,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { AudienceMode, PincodeInfo, Product } from '../types/pharma';
import { computeDiscountPercent, formatCurrency } from '../utils/pharmaLogic';
import { GlassHoverCard, SWISS_EASE } from './ScrollReveal';

const CHRONIC_BANNER_IMAGE =
  '/src/assets/images/promo_chronic_care_banner_1797199270269.jpg';
const ATELIER_BANNER_IMAGE =
  '/src/assets/images/hero_biotech_atelier_1797199023736.jpg';

interface HeroSectionProps {
  audienceMode: AudienceMode;
  onAudienceModeChange: (mode: AudienceMode) => void;
  pincodeInfo: PincodeInfo;
  heroHeadline: string;
  featuredProducts: Product[];
  onExploreFormulations: () => void;
  onOpenQuickRx: () => void;
  onOpenBulkOrder: () => void;
  onJumpToVerifyBatch: () => void;
  onJumpToHcp: () => void;
  onInspectProduct: (product: Product) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  audienceMode,
  onAudienceModeChange,
  pincodeInfo,
  heroHeadline,
  featuredProducts,
  onExploreFormulations,
  onOpenQuickRx,
  onOpenBulkOrder,
  onJumpToVerifyBatch,
  onJumpToHcp,
  onInspectProduct,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [activeProductIndex, setActiveProductIndex] = useState(0);
  const [imgFailed, setImgFailed] = useState<Record<number, boolean>>({});

  const current = featuredProducts[activeProductIndex] ?? featuredProducts[0];
  const discountPct = computeDiscountPercent(current.price, current.mrp);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const moleculeParallaxY = useTransform(scrollYProgress, [0, 1], [0, -18]);

  const slides = [
    {
      kicker:
        audienceMode === 'b2b'
          ? 'Institutional Supply · Pan-India Cold-Chain'
          : `${pincodeInfo.etaLabel} to ${pincodeInfo.city} (${pincodeInfo.pincode})`,
      headline: heroHeadline,
      subcopy:
        audienceMode === 'b2b'
          ? 'Direct WHO-GMP procurement with lot-level HPLC certificates, GST billing, and tiered wholesale rates.'
          : 'Genuine WHO-GMP medicines & clinical nutraceuticals — save up to 20% on MRP with instant lot verification.',
      primaryCta: 'Shop Medicines',
      onPrimary: onExploreFormulations,
      secondaryCta: 'Upload Prescription',
      onSecondary: onOpenQuickRx,
      image: CHRONIC_BANNER_IMAGE,
      imageAlt: 'Nutronis pharmaceutical cartons, amber bottle, and blister packs on travertine counter',
    },
    {
      kicker: 'Chronic Care & Metabolic Wellness · Up to 20% Off MRP',
      headline: 'Verified Cardiology & Diabetes Refills.',
      subcopy:
        'Scheduled monthly refills, 2–8°C validated parenteral logistics, and licensed pharmacist verification on every Rx order.',
      primaryCta: 'Browse Chronic Care',
      onPrimary: onExploreFormulations,
      secondaryCta: 'B2B Bulk Order',
      onSecondary: onOpenBulkOrder,
      image: ATELIER_BANNER_IMAGE,
      imageAlt: 'Minimalist amber apothecary bottle and architectural medicine box on sunlit stone',
    },
  ];

  const activeSlide = slides[slideIndex];

  const quickActions = [
    {
      id: 'quick-rx',
      title: 'Order via Rx',
      desktopTitle: 'Order via Prescription',
      subtitle: '15-min pharmacist check',
      icon: FileUp,
      medallion: 'from-[#0B6B63] to-[#073B37] text-white',
      onClick: onOpenQuickRx,
    },
    {
      id: 'quick-verify',
      title: 'Verify Batch',
      desktopTitle: 'Verify Batch & COA',
      subtitle: 'Live HPLC purity check',
      icon: FlaskConical,
      medallion: 'from-[#0F766E] to-[#14B8A6] text-white',
      onClick: onJumpToVerifyBatch,
    },
    {
      id: 'quick-hcp',
      title: 'Doctors & HCP',
      desktopTitle: 'Clinician & HCP Desk',
      subtitle: 'Samples & dosing guides',
      icon: Stethoscope,
      medallion: 'from-[#1E3A38] to-[#0B1716] text-[#E2BC76]',
      onClick: onJumpToHcp,
    },
    {
      id: 'quick-b2b',
      title: 'B2B Wholesale',
      desktopTitle: 'B2B Bulk & Pharmacy',
      subtitle: 'Wholesale tiers & WhatsApp',
      icon: Building2,
      medallion: 'from-[#9A7432] to-[#71521E] text-white',
      onClick: onOpenBulkOrder,
    },
  ];

  return (
    <section
      ref={heroRef}
      id="top"
      className="biotech-ambient-canvas relative overflow-x-clip border-b border-[#DCE5E2]"
    >
      <div className="mx-auto max-w-7xl px-3.5 pt-4 pb-8 sm:px-6 sm:pt-6 sm:pb-10 lg:px-8 lg:pt-8 lg:pb-12">
        {/* Compact Mobile Audience Mode Switcher */}
        <div
          role="group"
          aria-label="Mobile audience mode"
          className="mb-4 inline-flex w-full items-center rounded-xl border border-[#DCE5E2] bg-white/90 p-1 shadow-xs sm:hidden"
        >
          <button
            type="button"
            onClick={() => onAudienceModeChange('consumer')}
            aria-pressed={audienceMode === 'consumer'}
            className={`min-h-[38px] flex-1 rounded-lg text-xs font-semibold transition-all ${
              audienceMode === 'consumer'
                ? 'bg-[#072E2B] text-white shadow-xs'
                : 'text-[#455755]'
            }`}
          >
            Consumer
          </button>
          <button
            type="button"
            onClick={() => onAudienceModeChange('b2b')}
            aria-pressed={audienceMode === 'b2b'}
            className={`min-h-[38px] flex-1 rounded-lg text-xs font-semibold transition-all ${
              audienceMode === 'b2b'
                ? 'bg-gradient-to-r from-[#0B6B63] to-[#08544E] text-white shadow-xs'
                : 'text-[#455755]'
            }`}
          >
            Healthcare / B2B
          </button>
        </div>

        {/* Main Split Architectural Apothecary Stage */}
        <div className="grid grid-cols-1 items-stretch gap-4 sm:gap-5 lg:grid-cols-12">
          {/* Left 8 Cols: Signature Obsidian-Viridian Aurora Editorial Campaign Banner */}
          <div className="obsidian-aurora-surface relative flex min-h-[310px] flex-col justify-between overflow-hidden rounded-2xl border border-[#14B8A6]/25 text-white shadow-[0_28px_64px_-30px_rgba(4,26,25,0.68)] sm:min-h-[360px] lg:col-span-8">
            {/* Subtle Architectural Grid + Breathing Ambient Orbs */}
            <div className="obsidian-grid-overlay pointer-events-none absolute inset-0 opacity-65" aria-hidden="true" />
            <div
              aria-hidden="true"
              className="aurora-orb pointer-events-none absolute -top-16 -left-12 h-60 w-60 rounded-full bg-[#14B8A6]/22 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="aurora-orb-delayed pointer-events-none absolute -right-10 -bottom-20 h-56 w-56 rounded-full bg-[#D9B36C]/18 blur-3xl"
            />

            {/* Right-aligned Studio Photography Backdrop with Calibrated Contrast Scrim */}
            <AnimatePresence mode="wait">
              <motion.div
                key={slideIndex}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: SWISS_EASE }}
                className="pointer-events-none absolute inset-0"
              >
                {!imgFailed[slideIndex] && (
                  <img
                    src={activeSlide.image}
                    alt={activeSlide.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setImgFailed((prev) => ({ ...prev, [slideIndex]: true }))
                    }
                    className="h-full w-full object-cover object-right opacity-70 sm:opacity-80"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-r from-[#041A19] via-[#062826]/92 to-[#072E2B]/30" />
              </motion.div>
            </AnimatePresence>

            {/* Banner Foreground Content */}
            <div className="relative z-10 flex flex-1 flex-col justify-between p-5 sm:p-8 lg:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`copy-${slideIndex}-${audienceMode}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: SWISS_EASE }}
                  className="max-w-lg"
                >
                  <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.01em] text-[#E2BC76]">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[#7DD3C0]" aria-hidden="true" />
                    <span>{activeSlide.kicker}</span>
                  </div>

                  <h1 className="font-display mt-3 text-[28px] leading-[1.1] font-medium tracking-[-0.025em] text-white sm:mt-4 sm:text-4xl lg:text-[46px] lg:leading-[1.06]">
                    {activeSlide.headline}
                  </h1>

                  <p className="mt-3 max-w-md text-sm leading-relaxed tracking-[0.01em] text-[#DCECE8]/90 sm:mt-4 sm:text-[15px]">
                    {activeSlide.subcopy}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-7 sm:gap-3">
                    <button
                      type="button"
                      onClick={activeSlide.onPrimary}
                      className="btn-glass-sheen group inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-white to-[#ECF7F5] px-5 text-xs font-semibold text-[#041A19] shadow-[0_12px_24px_-12px_rgba(0,0,0,0.45)] whitespace-nowrap"
                    >
                      <span>{activeSlide.primaryCta}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#0B6B63] transition-transform group-hover:translate-x-0.5" />
                    </button>
                    <button
                      type="button"
                      onClick={activeSlide.onSecondary}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4.5 text-xs font-medium text-white backdrop-blur-md transition-colors hover:border-[#D9B36C]/60 hover:bg-white/16 active:scale-[0.98] whitespace-nowrap"
                    >
                      <span>{activeSlide.secondaryCta}</span>
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Bottom Banner Controls & Compliance Ledger Line */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-3.5 sm:mt-8 sm:pt-4">
                <div className="flex items-center gap-2 text-[11px] tracking-[0.01em] text-[#C8E4DD]">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#E2BC76]" aria-hidden="true" />
                  <span>WHO-GMP · ISO 9001:2015 · Free Delivery ₹1,500+</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] text-[#9BC4BB] tabular-nums">
                    0{slideIndex + 1} / 0{slides.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
                    }
                    aria-label="Previous hero banner slide"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 bg-white/10 text-white transition-colors hover:border-[#D9B36C]/60 hover:bg-white/20 active:scale-95"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIndex((prev) => (prev + 1) % slides.length)
                    }
                    aria-label="Next hero banner slide"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 bg-white/10 text-white transition-colors hover:border-[#D9B36C]/60 hover:bg-white/20 active:scale-95"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right 4 Cols: Architectural Clinical Specimen & Molecular Spotlight Card */}
          <motion.div
            style={{ y: moleculeParallaxY }}
            className="flex flex-col lg:col-span-4"
          >
            <GlassHoverCard className="flex flex-1 flex-col justify-between rounded-2xl border border-[#DCE5E2] bg-white p-4 sm:p-5">
              <div className="flex items-center justify-between border-b border-[#DCE5E2]/80 pb-3 text-[11px]">
                <span className="font-mono font-semibold text-[#0B6B63] tabular-nums">
                  {current.coa.batchCode} · Verified
                </span>
                <div
                  role="group"
                  aria-label="Featured formulations"
                  className="inline-flex items-center gap-1"
                >
                  {featuredProducts.slice(0, 3).map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveProductIndex(idx)}
                      aria-label={`Spotlight ${item.name}`}
                      aria-pressed={idx === activeProductIndex}
                      className={`h-7 w-8 rounded-lg font-mono text-[10px] font-semibold transition-all ${
                        idx === activeProductIndex
                          ? 'bg-gradient-to-r from-[#0B6B63] to-[#072E2B] text-white shadow-xs'
                          : 'bg-[#EEF3F1] text-[#617370] hover:text-[#0B1716]'
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              {/* Smooth Floating Rotating & Hover-Pulsing SVG Molecular Graphic */}
              <div
                data-testid="hero-molecule-stage"
                className="group/molecule clinical-grid-backdrop relative my-3 flex cursor-pointer items-center justify-center rounded-xl border border-[#DCE5E2]/90 bg-gradient-to-br from-[#F6F8F7] via-white to-[#ECF7F5]/80 py-4 transition-colors duration-200 hover:border-[#0B6B63]/35 hover:bg-[#ECF7F5]/70 sm:my-3.5 sm:py-5"
              >
                <svg
                  viewBox="0 0 320 132"
                  className="h-24 w-full max-w-[260px] overflow-visible sm:h-28 sm:max-w-[270px]"
                  role="img"
                  aria-label={`Molecular structure for ${current.name}`}
                >
                  <line x1="16" y1="66" x2="304" y2="66" stroke="#CBD7D3" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="160" y1="12" x2="160" y2="120" stroke="#CBD7D3" strokeWidth="1" strokeDasharray="3 3" />

                  <g className="molecule-float">
                    <g className="molecule-pulse-layer">
                      <polygon
                        points="96,34 124,50 124,82 96,98 68,82 68,50"
                        fill="#ECF7F5"
                        stroke="#0B6B63"
                        strokeWidth="1.7"
                      />
                      <polygon
                        points="96,43 116,54 116,78 96,89 76,78 76,54"
                        fill="none"
                        stroke="#D9B36C"
                        strokeWidth="1.1"
                        strokeDasharray="4 2"
                      />
                      <line x1="124" y1="66" x2="176" y2="66" stroke="#0B1716" strokeWidth="1.6" />
                      <line x1="124" y1="61" x2="176" y2="61" stroke="#0B1716" strokeWidth="1" opacity="0.45" />
                      <polygon
                        points="204,36 230,51 230,81 204,96 176,81 176,51"
                        fill="#FFFFFF"
                        stroke="#0B1716"
                        strokeWidth="1.6"
                      />
                      <line x1="230" y1="51" x2="264" y2="34" stroke="#0B6B63" strokeWidth="1.6" />
                      <line x1="230" y1="81" x2="264" y2="98" stroke="#455755" strokeWidth="1.5" />
                      <line x1="68" y1="50" x2="40" y2="36" stroke="#455755" strokeWidth="1.5" />

                      <circle cx="96" cy="34" r="5" fill="none" stroke="#14B8A6" strokeWidth="1.2" className="molecule-node-halo" />
                      <circle cx="176" cy="66" r="5.5" fill="none" stroke="#D9B36C" strokeWidth="1.2" className="molecule-node-halo" />
                      <circle cx="264" cy="34" r="6" fill="none" stroke="#14B8A6" strokeWidth="1.2" className="molecule-node-halo" />

                      <circle cx="96" cy="34" r="3.5" fill="#0B6B63" />
                      <circle cx="124" cy="66" r="4" fill="#0B1716" />
                      <circle cx="176" cy="66" r="4" fill="#D9B36C" />
                      <circle cx="264" cy="34" r="4.5" fill="#0B6B63" />
                      <circle cx="264" cy="98" r="3.5" fill="#455755" />
                      <circle cx="40" cy="36" r="3.5" fill="#455755" />

                      <text x="273" y="37" fill="#0B6B63" fontSize="10" fontFamily="JetBrains Mono, monospace">
                        OH
                      </text>
                      <text x="14" y="39" fill="#455755" fontSize="10" fontFamily="JetBrains Mono, monospace">
                        CH3
                      </text>
                    </g>
                  </g>
                </svg>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: SWISS_EASE }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-[11px] text-[#617370]">
                        {current.therapeuticArea} · {current.type}
                      </div>
                      <h2 className="font-display truncate text-lg font-medium tracking-[-0.015em] text-[#0B1716]">
                        {current.name}
                      </h2>
                    </div>
                    <div className="shrink-0 text-right font-mono tabular-nums">
                      <div className="text-sm font-semibold text-[#0B1716]">
                        {audienceMode === 'b2b'
                          ? formatCurrency(current.b2bUnitPrice)
                          : formatCurrency(current.price)}
                      </div>
                      {audienceMode === 'consumer' && discountPct > 0 && (
                        <div className="text-[10px] font-semibold text-[#0B6B63]">
                          {discountPct}% off MRP
                        </div>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onInspectProduct(current)}
                    className="group/link mt-3 inline-flex min-h-[42px] w-full items-center justify-between rounded-xl border border-[#DCE5E2] bg-gradient-to-r from-[#F6F8F7] to-[#ECF7F5]/65 px-3.5 text-xs font-semibold text-[#0B1716] transition-all hover:border-[#0B6B63]/45 hover:text-[#0B6B63]"
                  >
                    <span>Inspect Clinical Profile &amp; COA</span>
                    <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5" />
                  </button>
                </motion.div>
              </AnimatePresence>
            </GlassHoverCard>
          </motion.div>
        </div>

        {/* 4 Eye-Catching Jewel-Medallion Quick-Action Service Cards (2x2 on Phone, 4-col on Desktop) */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-5 sm:gap-3.5 lg:grid-cols-4">
          {quickActions.map((action, idx) => {
            const Icon = action.icon;
            return (
              <motion.button
                key={action.id}
                type="button"
                data-testid={action.id}
                onClick={action.onClick}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05 + idx * 0.045, ease: SWISS_EASE }}
                className="glass-hover-card group flex flex-col items-start gap-2.5 rounded-2xl border border-[#DCE5E2] bg-white p-3.5 text-left sm:flex-row sm:items-center sm:gap-3.5 sm:p-4"
              >
                <span
                  className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br shadow-[0_8px_16px_-8px_rgba(4,26,25,0.45)] transition-transform duration-200 group-hover:scale-105 ${action.medallion}`}
                >
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[13px] font-semibold text-[#0B1716] transition-colors group-hover:text-[#0B6B63] sm:text-sm">
                    <span className="sm:hidden">{action.title}</span>
                    <span className="hidden sm:inline">{action.desktopTitle}</span>
                  </div>
                  <div className="mt-0.5 truncate text-[11px] text-[#617370] sm:text-xs">
                    {action.subtitle}
                  </div>
                </div>
                <ChevronRight className="hidden h-4 w-4 shrink-0 text-[#96A7A3] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#0B6B63] sm:block" />
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

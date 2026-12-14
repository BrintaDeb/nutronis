import React, { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Bone,
  Brain,
  HeartPulse,
  ShieldPlus,
  Sparkles,
} from 'lucide-react';
import { Product, TherapeuticArea } from '../types/pharma';
import { GlassHoverCard, ScrollReveal } from './ScrollReveal';

const DERMA_PROMO_IMAGE =
  '/src/assets/images/product_electrolyte_derma_1797199272238.jpg';
const COLDCHAIN_PROMO_IMAGE =
  '/src/assets/images/apothecary_vial_studio_1797199023509.jpg';

interface HealthConditionsStripProps {
  products: Product[];
  activeArea: TherapeuticArea | 'All';
  onSelectArea: (area: TherapeuticArea) => void;
  onOpenB2bDrawer: () => void;
}

const CONDITION_TILES: Array<{
  area: TherapeuticArea;
  label: string;
  tagline: string;
  icon: React.FC<{ className?: string }>;
  accentBg: string;
}> = [
  {
    area: 'Cardiology',
    label: 'Heart Care',
    tagline: 'Lipids & BP',
    icon: HeartPulse,
    accentBg: 'from-[#0B6B63]/14 to-[#14B8A6]/8 text-[#0B6B63]',
  },
  {
    area: 'Metabolic Health',
    label: 'Diabetes & Iron',
    tagline: 'Glycemic & IV',
    icon: Activity,
    accentBg: 'from-[#072E2B]/14 to-[#0B6B63]/8 text-[#072E2B]',
  },
  {
    area: 'Neuro-Wellness',
    label: 'Neuro & Sleep',
    tagline: 'Cognition & Calm',
    icon: Brain,
    accentBg: 'from-[#1E3A5F]/14 to-[#0B6B63]/8 text-[#1E3A5F]',
  },
  {
    area: 'Immunity',
    label: 'Immunity & ORS',
    tagline: 'D3+K2 & Hydration',
    icon: ShieldPlus,
    accentBg: 'from-[#0F766E]/14 to-[#D9B36C]/12 text-[#0B6B63]',
  },
  {
    area: 'Dermatology',
    label: 'Derma & SPF',
    tagline: 'Barrier & Sun',
    icon: Sparkles,
    accentBg: 'from-[#B5893C]/18 to-[#D9B36C]/8 text-[#8A6421]',
  },
  {
    area: 'Orthopedics',
    label: 'Bone & Joint',
    tagline: 'Collagen & Mobility',
    icon: Bone,
    accentBg: 'from-[#2D4744]/14 to-[#0B6B63]/8 text-[#2D4744]',
  },
];

export const HealthConditionsStrip: React.FC<HealthConditionsStripProps> = ({
  products,
  activeArea,
  onSelectArea,
  onOpenB2bDrawer,
}) => {
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});

  const countForArea = (area: TherapeuticArea) =>
    products.filter((p) => p.therapeuticArea === area).length;

  const handleTileClick = (area: TherapeuticArea) => {
    onSelectArea(area);
    document.getElementById('formulations')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="overflow-x-clip border-b border-[#DCE5E2] bg-white py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <ScrollReveal>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="editorial-kicker">
                <span className="editorial-kicker-index">01</span>
                <span aria-hidden="true">·</span>
                <span>Browse by Health Need</span>
              </p>
              <h2 className="font-display mt-1.5 text-2xl font-medium tracking-[-0.02em] text-[#0B1716] sm:mt-2 sm:text-3xl">
                Shop by Health Condition
              </h2>
            </div>
            <a
              href="#formulations"
              className="nav-link-underline inline-flex items-center gap-1 py-0.5 text-xs font-semibold text-[#0B6B63] whitespace-nowrap"
            >
              <span>All {products.length}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </ScrollReveal>

        {/* Swipeable App-Style Horizontal Rail on Phone -> 6-Col Grid on Desktop */}
        <div className="-mx-3.5 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-3.5 pb-2 no-scrollbar sm:mx-0 sm:mt-7 sm:grid sm:grid-cols-3 sm:gap-3.5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-6">
          {CONDITION_TILES.map((tile, idx) => {
            const Icon = tile.icon;
            const isSelected = activeArea === tile.area;
            const count = countForArea(tile.area);
            return (
              <ScrollReveal
                key={tile.area}
                delay={idx * 0.03}
                className="w-[148px] shrink-0 snap-start sm:w-auto"
              >
                <button
                  type="button"
                  data-testid={`condition-tile-${tile.area.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                  onClick={() => handleTileClick(tile.area)}
                  aria-pressed={isSelected}
                  className={`glass-hover-card group flex w-full flex-col items-start rounded-2xl border p-3.5 text-left sm:p-4 ${
                    isSelected
                      ? 'border-[#0B6B63] bg-gradient-to-br from-[#ECF7F5] to-white shadow-[0_12px_24px_-16px_rgba(11,107,99,0.45)]'
                      : 'border-[#DCE5E2] bg-gradient-to-b from-white to-[#F6F8F7]/85'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200 ${
                        isSelected
                          ? 'border-[#0B6B63] bg-gradient-to-br from-[#0B6B63] to-[#072E2B] text-white shadow-xs'
                          : `border-[#DCE5E2]/80 bg-gradient-to-br ${tile.accentBg} group-hover:scale-105 group-hover:border-[#0B6B63] group-hover:from-[#0B6B63] group-hover:to-[#072E2B] group-hover:text-white`
                      }`}
                    >
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#617370] tabular-nums">
                      0{count}
                    </span>
                  </div>
                  <div className="mt-3.5 text-[13px] font-semibold text-[#0B1716] transition-colors group-hover:text-[#0B6B63] sm:mt-4 sm:text-sm">
                    {tile.label}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#617370]">
                    {tile.tagline}
                  </div>
                </button>
              </ScrollReveal>
            );
          })}
        </div>

        {/* 2 Eye-Catching Editorial Feature Cards (Contrast Pairing: Luminous Porcelain + Obsidian Velvet) */}
        <div className="mt-5 grid grid-cols-1 gap-3.5 sm:mt-7 sm:gap-4 md:grid-cols-2">
          <ScrollReveal direction="left" delay={0.04}>
            <GlassHoverCard className="group relative flex min-h-[164px] items-center justify-between overflow-hidden rounded-2xl border border-[#DCE5E2] bg-gradient-to-br from-[#E6F6F3] via-white to-[#FBF5E8]/70 p-5 sm:min-h-[180px] sm:p-6">
              <div className="relative z-10 max-w-[64%]">
                <div className="text-xs font-semibold text-[#0B6B63]">
                  Dermatology · Save 15% on MRP
                </div>
                <h3 className="font-display mt-1.5 text-lg font-medium tracking-[-0.015em] text-[#0B1716] sm:text-xl">
                  Clinical Photoprotection &amp; Barrier Care
                </h3>
                <button
                  type="button"
                  onClick={() => handleTileClick('Dermatology')}
                  className="btn-glass-sheen mt-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#0B6B63] to-[#08544E] px-4 text-xs font-semibold text-white"
                >
                  <span>Shop Derma</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
              {!failedImgs.derma && (
                <img
                  src={DERMA_PROMO_IMAGE}
                  alt="Minimalist dermatology SPF gel tube and clinical supplement jar"
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImgs((prev) => ({ ...prev, derma: true }))
                  }
                  className="pointer-events-none absolute top-0 right-0 h-full w-[46%] object-cover [mask-image:linear-gradient(to_right,transparent,black_30%)] transition-transform duration-500 group-hover:scale-105"
                />
              )}
            </GlassHoverCard>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.07}>
            <div className="obsidian-aurora-surface group relative flex min-h-[164px] items-center justify-between overflow-hidden rounded-2xl border border-[#14B8A6]/25 p-5 text-white shadow-[0_18px_36px_-22px_rgba(4,26,25,0.65)] transition-transform duration-200 hover:-translate-y-0.5 sm:min-h-[180px] sm:p-6">
              <div className="relative z-10 max-w-[64%]">
                <div className="text-xs font-semibold text-[#E2BC76]">
                  2°C–8°C Validated Cold-Chain
                </div>
                <h3 className="font-display mt-1.5 text-lg font-medium tracking-[-0.015em] text-white sm:text-xl">
                  Hospital Parenterals &amp; Bulk Supply
                </h3>
                <button
                  type="button"
                  onClick={onOpenB2bDrawer}
                  className="btn-glass-sheen mt-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-white px-4 text-xs font-semibold text-[#041A19] hover:bg-[#ECF7F5]"
                >
                  <span>Request B2B Quote</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#0B6B63]" />
                </button>
              </div>
              {!failedImgs.cold && (
                <img
                  src={COLDCHAIN_PROMO_IMAGE}
                  alt="Sterile clinical glass vial and frosted apothecary dropper bottle"
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImgs((prev) => ({ ...prev, cold: true }))
                  }
                  className="pointer-events-none absolute top-0 right-0 h-full w-[48%] object-cover opacity-80 [mask-image:linear-gradient(to_right,transparent,black_35%)] transition-transform duration-500 group-hover:scale-105"
                />
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

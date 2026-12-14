import React, { useState } from 'react';
import {
  Activity,
  ChevronDown,
  ChevronUp,
  Cpu,
  Microscope,
  ThermometerSnowflake,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PIPELINE_CANDIDATES } from '../data/nutronisData';
import { PipelineStage } from '../types/pharma';
import { GlassHoverCard, ScrollReveal, SWISS_EASE } from './ScrollReveal';

const CLEANROOM_IMAGE =
  '/src/assets/images/science_cleanroom_editorial_1797199024628.jpg';

const QUALITY_PILLARS = [
  {
    index: '01',
    title: 'Formulation R&D',
    metric: '4.8× Bioavailability',
    detail: 'Liposomal and extended-release delivery matrices.',
    icon: Microscope,
  },
  {
    index: '02',
    title: 'Cleanroom Production',
    metric: 'ISO Class 7 / 5',
    detail: 'Closed-loop compression and sterile aseptic filling.',
    icon: Cpu,
  },
  {
    index: '03',
    title: 'Stability & Purity',
    metric: '36-Month ICH Q1A',
    detail: 'Batch-level HPLC assay and heavy-metal screening.',
    icon: Activity,
  },
  {
    index: '04',
    title: 'Cold-Chain Transit',
    metric: '2°C–8°C Validated',
    detail: 'Thermal shippers monitored end-to-end.',
    icon: ThermometerSnowflake,
  },
];

const PIPELINE_STAGES: PipelineStage[] = [
  'Phase I',
  'Phase II',
  'Phase III',
  'Regulatory Review',
];

export const SciencePipelineSection: React.FC = () => {
  const [stageFilter, setStageFilter] = useState<PipelineStage | 'All'>('All');
  const [expandedCode, setExpandedCode] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const visibleCandidates =
    stageFilter === 'All'
      ? PIPELINE_CANDIDATES
      : PIPELINE_CANDIDATES.filter((c) => c.stage === stageFilter);

  return (
    <section
      id="science"
      className="biotech-ambient-canvas scroll-mt-20 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Cleanroom Banner with Calibrated Scrim */}
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-xl border border-[#DCE5E2] bg-[#062523]">
            {!imgFailed && (
              <img
                src={CLEANROOM_IMAGE}
                alt="Nutronis Swiss pharmaceutical analytical laboratory with frosted glass and stainless steel instruments"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-64 w-full object-cover opacity-82 sm:h-80"
              />
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#062523]/92 via-[#072E2B]/35 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end sm:p-8">
              <div className="max-w-xl">
                <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.01em] text-[#9BE3D3]">
                  <span className="font-mono text-[11px] text-[#7DD3C0] tabular-nums">04</span>
                  <span aria-hidden="true">·</span>
                  <span>Science &amp; Quality</span>
                </p>
                <h2 className="font-display mt-2 text-3xl font-medium tracking-[-0.02em] text-white sm:text-4xl">
                  Pharmaceutical Rigor at Every Step
                </h2>
              </div>
              <div className="font-mono text-xs text-[#C8E4DD]">
                WHO-GMP · ISO 9001:2015
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* 4 Concise Architectural Quality Pillars */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {QUALITY_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <ScrollReveal key={pillar.index} delay={idx * 0.05} className="flex">
                <GlassHoverCard className="group flex w-full flex-col justify-between rounded-xl border border-[#DCE5E2] bg-white p-5">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[#8FA19D] tabular-nums">
                        {pillar.index}
                      </span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DCE5E2] bg-[#EEF3F1] text-[#0B6B63] transition-colors duration-200 group-hover:border-[#0B6B63] group-hover:bg-[#0B6B63] group-hover:text-white">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-4 text-sm font-semibold text-[#0B1716]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#617370]">
                      {pillar.detail}
                    </p>
                  </div>
                  <div className="mt-4 border-t border-[#DCE5E2]/80 pt-3 font-mono text-xs font-medium text-[#0B6B63] tabular-nums">
                    {pillar.metric}
                  </div>
                </GlassHoverCard>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Sleek Collapsible R&D Pipeline Ledger */}
        <ScrollReveal delay={0.07}>
          <div className="mt-8 rounded-xl border border-[#DCE5E2] bg-white p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-[#DCE5E2] pb-5 md:flex-row md:items-center">
              <h3 className="font-display text-2xl font-medium tracking-[-0.015em] text-[#0B1716]">
                R&amp;D Pipeline
              </h3>

              <div
                role="group"
                aria-label="Filter pipeline stage"
                className="flex flex-wrap items-center gap-1 rounded-lg border border-[#DCE5E2] bg-[#EEF3F1] p-1"
              >
                {(['All', ...PIPELINE_STAGES] as const).map((stage) => (
                  <button
                    key={stage}
                    type="button"
                    onClick={() => setStageFilter(stage)}
                    aria-pressed={stageFilter === stage}
                    className={`whitespace-nowrap rounded-md px-3 py-1 text-xs font-medium transition-all ${
                      stageFilter === stage
                        ? 'bg-[#0B6B63] text-white shadow-xs'
                        : 'text-[#455755] hover:text-[#0B1716]'
                    }`}
                  >
                    {stage}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-2 divide-y divide-[#DCE5E2]/80">
              {visibleCandidates.map((candidate) => {
                const isExpanded = expandedCode === candidate.code;
                return (
                  <div
                    key={candidate.code}
                    className="-mx-3 rounded-lg px-3 py-4 transition-colors duration-150 hover:bg-[#ECF7F5]/45"
                  >
                    <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-12">
                      <div className="lg:col-span-5">
                        <div className="flex items-center gap-2 text-xs text-[#617370]">
                          <span className="font-mono font-medium text-[#0B6B63]">
                            {candidate.code}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{candidate.therapeuticArea}</span>
                        </div>
                        <div className="mt-0.5 text-sm font-semibold text-[#0B1716]">
                          {candidate.name}
                        </div>
                      </div>

                      <div className="lg:col-span-5">
                        <div className="grid grid-cols-4 gap-1.5">
                          {PIPELINE_STAGES.map((stageName, idx) => {
                            const stepNum = idx + 1;
                            const reached = stepNum <= candidate.stageIndex;
                            const isCurrent = stepNum === candidate.stageIndex;
                            return (
                              <div key={stageName}>
                                <div className="h-1.5 overflow-hidden rounded-full bg-[#DCE5E2]">
                                  {reached && (
                                    <motion.div
                                      initial={{ scaleX: 0 }}
                                      whileInView={{ scaleX: 1 }}
                                      viewport={{ once: true, amount: 'some' }}
                                      transition={{
                                        duration: 0.45,
                                        delay: idx * 0.07,
                                        ease: SWISS_EASE,
                                      }}
                                      className="h-full origin-left rounded-full bg-[#0B6B63]"
                                    />
                                  )}
                                </div>
                                <div
                                  className={`mt-1 text-[10px] leading-tight ${
                                    isCurrent
                                      ? 'font-semibold text-[#0B6B63]'
                                      : 'text-[#8FA19D]'
                                  }`}
                                >
                                  {stageName.replace('Regulatory Review', 'Review')}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="flex justify-start lg:col-span-2 lg:justify-end">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedCode(isExpanded ? null : candidate.code)
                          }
                          aria-expanded={isExpanded}
                          className="glass-hover-subtle inline-flex items-center gap-1 rounded-md border border-transparent px-3 py-1 text-xs font-medium text-[#455755] hover:border-[#DCE5E2] hover:bg-white hover:text-[#0B6B63]"
                        >
                          <span>{isExpanded ? 'Close' : 'Details'}</span>
                          {isExpanded ? (
                            <ChevronUp className="h-3.5 w-3.5" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2, ease: SWISS_EASE }}
                          className="mt-3 rounded-lg border border-[#0B6B63]/15 bg-[#F6F8F7] px-4 py-3 text-xs leading-relaxed text-[#455755]"
                        >
                          <span className="font-medium text-[#0B1716]">
                            {candidate.targetIndication} · Est. {candidate.estimatedFiling}:{' '}
                          </span>
                          {candidate.mechanism}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

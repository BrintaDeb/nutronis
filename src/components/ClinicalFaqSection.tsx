import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CLINICAL_FAQS } from '../data/nutronisData';
import { FaqCategory } from '../types/pharma';
import { ScrollReveal, SWISS_EASE } from './ScrollReveal';

interface ClinicalFaqSectionProps {
  onOpenB2bDrawer: () => void;
  onJumpToVerifyBatch: () => void;
}

const CATEGORIES: Array<{ value: FaqCategory | 'All Topics'; label: string }> = [
  { value: 'All Topics', label: 'All' },
  { value: 'WHO-GMP & Quality', label: 'WHO-GMP' },
  { value: 'Rx & Prescriptions', label: 'Prescriptions' },
  { value: 'B2B & Cold-Chain', label: 'Cold-Chain B2B' },
];

export const ClinicalFaqSection: React.FC<ClinicalFaqSectionProps> = ({
  onOpenB2bDrawer,
  onJumpToVerifyBatch,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<
    FaqCategory | 'All Topics'
  >('All Topics');
  const [openId, setOpenId] = useState<string | null>(CLINICAL_FAQS[0].id);

  const visibleFaqs =
    selectedCategory === 'All Topics'
      ? CLINICAL_FAQS
      : CLINICAL_FAQS.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="clinical-faq"
      className="biotech-ambient-canvas scroll-mt-20 overflow-x-clip border-t border-[#DCE5E2] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Editorial Column — Minimal & Calm */}
          <ScrollReveal direction="left" className="lg:col-span-4">
            <p className="editorial-kicker">
              <span className="editorial-kicker-index">06</span>
              <span aria-hidden="true">·</span>
              <span>Clinical &amp; Logistics</span>
            </p>
            <h2 className="font-display mt-2 text-3xl font-medium tracking-[-0.02em] text-[#0B1716] sm:text-4xl">
              Clinical &amp; Commercial FAQ
            </h2>

            <div
              role="group"
              aria-label="Filter FAQ by topic"
              className="mt-6 flex flex-wrap gap-2"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category.value;
                return (
                  <button
                    key={category.value}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(category.value);
                      const nextList =
                        category.value === 'All Topics'
                          ? CLINICAL_FAQS
                          : CLINICAL_FAQS.filter(
                              (f) => f.category === category.value
                            );
                      setOpenId(nextList[0]?.id ?? null);
                    }}
                    aria-pressed={active}
                    className={`glass-hover-subtle rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                      active
                        ? 'border-[#0B6B63] bg-[#0B6B63] text-white'
                        : 'border-[#DCE5E2] bg-white text-[#455755] hover:text-[#0B1716]'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 text-xs">
              <button
                type="button"
                onClick={onOpenB2bDrawer}
                className="btn-glass-sheen rounded-lg bg-[#0B6B63] px-4 py-2 font-medium text-white hover:bg-[#08544E]"
              >
                B2B Quote Desk
              </button>
              <button
                type="button"
                onClick={onJumpToVerifyBatch}
                className="nav-link-underline py-0.5 font-medium text-[#0B6B63]"
              >
                Verify a batch →
              </button>
            </div>
          </ScrollReveal>

          {/* Right Clean Architectural Accordion */}
          <ScrollReveal direction="right" delay={0.07} className="lg:col-span-8">
            <div className="divide-y divide-[#DCE5E2] overflow-hidden rounded-xl border border-[#DCE5E2] bg-white">
              {visibleFaqs.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div
                    key={item.id}
                    className="px-6 py-5 transition-colors duration-150 hover:bg-[#ECF7F5]/40"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      className="group flex w-full items-center justify-between gap-4 text-left"
                    >
                      <h3 className="text-[15px] font-medium text-[#0B1716] transition-colors group-hover:text-[#0B6B63]">
                        {item.question}
                      </h3>
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#DCE5E2] bg-[#F6F8F7] text-[#455755] transition-colors duration-150 group-hover:border-[#0B6B63]/40 group-hover:bg-white group-hover:text-[#0B6B63]">
                        {isOpen ? (
                          <ChevronUp className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${item.id}`}
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.2, ease: SWISS_EASE }}
                          className="mt-3 pr-8 text-sm leading-relaxed text-[#455755]"
                        >
                          {item.answer}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

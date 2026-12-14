import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Search,
  ShieldAlert,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BatchRecord } from '../types/pharma';
import { BatchVerificationResult, verifyBatchCode } from '../utils/pharmaLogic';
import { downloadTextDocument } from '../utils/download';
import { GlassHoverCard, ScrollReveal, SWISS_EASE } from './ScrollReveal';

const VIAL_STUDIO_IMAGE =
  '/src/assets/images/apothecary_vial_studio_1797199023509.jpg';

interface BatchVerifierProps {
  batchDatabase: Record<string, BatchRecord>;
  onReportSuspiciousBatch: (batchCode: string) => void;
}

const SAMPLE_CHIPS = [
  { code: 'NUT-26A1', label: 'NUT-26A1' },
  { code: 'NUT-26R4', label: 'NUT-26R4' },
  { code: 'NUT-000X', label: 'NUT-000X (Test Invalid)' },
];

export const BatchVerifier: React.FC<BatchVerifierProps> = ({
  batchDatabase,
  onReportSuspiciousBatch,
}) => {
  const [batchInput, setBatchInput] = useState('NUT-26A1');
  const [imgFailed, setImgFailed] = useState(false);
  const [result, setResult] = useState<BatchVerificationResult>(() =>
    verifyBatchCode('NUT-26A1', batchDatabase)
  );

  useEffect(() => {
    setResult((prev) =>
      verifyBatchCode(prev.normalizedCode || batchInput, batchDatabase)
    );
  }, [batchDatabase]);

  const runVerification = (code: string) => {
    setBatchInput(code);
    setResult(verifyBatchCode(code, batchDatabase));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runVerification(batchInput);
  };

  const handleDownloadCertificate = () => {
    if (!result.record) return;
    const r = result.record;
    const content = [
      'NUTRONIS CERTIFICATE OF BATCH AUTHENTICITY & RELEASE',
      '====================================================',
      `Batch Number:     ${r.batchNumber}`,
      `Status:           ${r.status.toUpperCase()}`,
      `Product:          ${r.productName}`,
      `Active Molecule:  ${r.molecule}`,
      `Manufacture Date: ${r.mfgDate}`,
      `Expiry Date:      ${r.expDate}`,
      `Lab Purity Score: ${r.purityScore}`,
      `GMP Facility:     ${r.gmpFacilityCode}`,
      `Analytical Lab:   ${r.testingLab}`,
      `Cold Chain:       ${r.coldChainVerified ? 'Validated 2-8°C Transit' : 'Controlled Ambient (15-25°C)'}`,
      '',
      'Verified electronically via Nutronis Quality Assurance Ledger.',
    ].join('\n');
    downloadTextDocument(`Nutronis_COA_${r.batchNumber}.txt`, content);
  };

  return (
    <section
      id="verify-batch"
      className="scroll-mt-20 overflow-x-clip border-y border-[#DCE5E2] bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Query Column — Concise & Instant */}
          <ScrollReveal direction="left" className="lg:col-span-5">
            <p className="editorial-kicker">
              <span className="editorial-kicker-index">03</span>
              <span aria-hidden="true">·</span>
              <span>Lot Traceability</span>
            </p>
            <h2 className="font-display mt-2 text-3xl font-medium tracking-[-0.02em] text-[#0B1716] sm:text-4xl">
              Verify Your Batch
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#455755]">
              Enter the lot code etched on your carton or vial to view its lab purity report and GMP origin.
            </p>

            <form onSubmit={handleSubmit} className="mt-7">
              <label htmlFor="batch-code-input" className="sr-only">
                Batch Number
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#617370]"
                    aria-hidden="true"
                  />
                  <input
                    id="batch-code-input"
                    type="text"
                    value={batchInput}
                    onChange={(e) => setBatchInput(e.target.value)}
                    placeholder="Enter code (e.g. NUT-26A1)"
                    className="h-11 w-full rounded-lg border border-[#CBD7D3] bg-[#F6F8F7] pr-4 pl-10 font-mono text-sm text-[#0B1716] uppercase placeholder:normal-case placeholder:text-[#8FA19D] focus:border-[#0B6B63] focus:bg-white"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-glass-sheen inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-[#0B6B63] px-5 text-sm font-medium text-white hover:bg-[#08544E]"
                >
                  Verify
                </button>
              </div>
            </form>

            {/* Quick Sample Batch Controls */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs text-[#617370]">Try:</span>
              {SAMPLE_CHIPS.map((chip) => {
                const isActive = result.normalizedCode === chip.code;
                return (
                  <button
                    key={chip.code}
                    type="button"
                    onClick={() => runVerification(chip.code)}
                    className={`glass-hover-subtle rounded-md border px-2.5 py-1 font-mono text-xs ${
                      isActive
                        ? 'border-[#0B6B63] bg-[#ECF7F5] text-[#0B6B63]'
                        : 'border-[#DCE5E2] bg-[#F6F8F7] text-[#455755] hover:text-[#0B1716]'
                    }`}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Right Frosted-Glass Authenticity Passport Card */}
          <ScrollReveal direction="right" delay={0.07} className="lg:col-span-7">
            <div className="clinical-grid-backdrop relative overflow-hidden rounded-xl border border-[#DCE5E2] bg-gradient-to-br from-[#ECF7F5] via-[#F6F8F7] to-[#DCE5E2]/50 p-5 sm:p-7">
              {!imgFailed && (
                <img
                  src={VIAL_STUDIO_IMAGE}
                  alt="Minimalist sterile glass ampoule and frosted dropper bottle"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-26"
                />
              )}

              <div className="relative z-10">
                <AnimatePresence mode="wait">
                  {result.valid && result.record ? (
                    <motion.div
                      key={result.record.batchNumber}
                      initial={{ opacity: 0, y: 10, scale: 0.985 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.985 }}
                      transition={{ duration: 0.26, ease: SWISS_EASE }}
                    >
                      <GlassHoverCard
                        data-testid="batch-verified-card"
                        className="rounded-lg border border-white/80 bg-white/90 p-6 shadow-[0_18px_40px_-24px_rgba(7,46,43,0.22)] backdrop-blur-xl"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE5E2] pb-4">
                          <div className="flex items-center gap-2.5">
                            <CheckCircle2
                              className="h-5 w-5 text-[#0B6B63]"
                              aria-hidden="true"
                            />
                            <span className="text-sm font-semibold text-[#0B1716]">
                              Authentic Batch
                            </span>
                            <span className="font-mono text-xs text-[#0B6B63]">
                              · {result.record.batchNumber}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={handleDownloadCertificate}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#0B6B63]/30 bg-white/95 px-3 py-1.5 text-xs font-medium text-[#0B6B63] transition-colors hover:bg-[#0B6B63] hover:text-white"
                          >
                            <Download className="h-3.5 w-3.5" />
                            <span>COA</span>
                          </button>
                        </div>

                        <div className="mt-5">
                          <div className="font-display text-xl font-medium tracking-[-0.015em] text-[#0B1716]">
                            {result.record.productName}
                          </div>
                          <div className="mt-1 font-mono text-xs text-[#617370]">
                            {result.record.molecule}
                          </div>
                        </div>

                        <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-[#DCE5E2] pt-5 sm:grid-cols-4">
                          <div>
                            <dt className="text-[11px] text-[#617370]">Purity</dt>
                            <dd className="mt-1 font-mono text-sm font-semibold text-[#0B6B63] tabular-nums">
                              {result.record.purityScore.split(' ')[0]}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[11px] text-[#617370]">Manufactured</dt>
                            <dd className="mt-1 font-mono text-sm font-medium text-[#0B1716] tabular-nums">
                              {result.record.mfgDate}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[11px] text-[#617370]">Expires</dt>
                            <dd className="mt-1 font-mono text-sm font-medium text-[#0B1716] tabular-nums">
                              {result.record.expDate}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[11px] text-[#617370]">Facility</dt>
                            <dd className="mt-1 font-mono text-sm font-medium text-[#0B1716]">
                              {result.record.gmpFacilityCode}
                            </dd>
                          </div>
                        </dl>
                      </GlassHoverCard>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`invalid-${result.normalizedCode}`}
                      initial={{ opacity: 0, y: 10, scale: 0.985 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.985 }}
                      transition={{ duration: 0.26, ease: SWISS_EASE }}
                      data-testid="batch-invalid-card"
                      role="alert"
                      className="rounded-lg border border-amber-300 bg-white/95 p-6 backdrop-blur-xl"
                    >
                      <div className="flex items-start gap-3">
                        <ShieldAlert
                          className="mt-0.5 h-5 w-5 shrink-0 text-amber-800"
                          aria-hidden="true"
                        />
                        <div className="flex-1">
                          <h3 className="text-base font-semibold text-[#0B1716]">
                            Unverified Batch Code
                          </h3>
                          <p className="mt-1 text-sm text-[#455755]">
                            {result.errorMessage}
                          </p>
                          <div className="mt-4 flex flex-wrap items-center gap-3">
                            <button
                              type="button"
                              onClick={() =>
                                onReportSuspiciousBatch(result.normalizedCode)
                              }
                              className="btn-glass-sheen inline-flex items-center gap-2 rounded-lg bg-amber-800 px-4 py-2 text-xs font-medium text-white hover:bg-amber-900"
                            >
                              <AlertTriangle className="h-3.5 w-3.5" />
                              <span>Report Suspicious Pack</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => runVerification('NUT-26A1')}
                              className="text-xs font-medium text-[#0B6B63] hover:underline"
                            >
                              Try NUT-26A1
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

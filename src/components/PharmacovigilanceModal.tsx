import React, { useEffect, useState } from 'react';
import { CheckCircle2, ShieldAlert, X } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../types/pharma';

interface PharmacovigilanceModalProps {
  open: boolean;
  products: Product[];
  initialBatchCode?: string;
  onClose: () => void;
  onReportSubmitted: (record: {
    id: string;
    party: string;
    summary: string;
  }) => void;
}

export const PharmacovigilanceModal: React.FC<PharmacovigilanceModalProps> = ({
  open,
  products,
  initialBatchCode = '',
  onClose,
  onReportSubmitted,
}) => {
  const [productName, setProductName] = useState(products[0]?.name ?? 'NutroCardia Q10');
  const [batchNumber, setBatchNumber] = useState(initialBatchCode);
  const [reporterRole, setReporterRole] = useState('Patient / Caregiver');
  const [severity, setSeverity] = useState('Mild / Non-Serious');
  const [description, setDescription] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [error, setError] = useState('');
  const [caseId, setCaseId] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setBatchNumber(initialBatchCode);
      setError('');
      setCaseId(null);
    }
  }, [open, initialBatchCode]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!batchNumber.trim() || !description.trim() || !contactInfo.trim()) {
      setError(
        'Please include the Batch Number, Event Description, and your Contact Email or Phone.'
      );
      return;
    }
    setError('');
    const id = `PV-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    onReportSubmitted({
      id,
      party: `${reporterRole} (${contactInfo.trim()})`,
      summary: `${productName} · Batch ${batchNumber.trim().toUpperCase()} · ${severity}`,
    });
    setCaseId(id);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.18 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pv-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#041A19]/60 p-0 backdrop-blur-md sm:items-center sm:p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 36, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
        className="w-full max-w-xl overflow-hidden rounded-t-3xl border border-[#DCE5E2] bg-white shadow-[0_32px_72px_-20px_rgba(4,26,25,0.58)] sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="obsidian-aurora-surface flex items-center justify-between px-5 py-4 text-white sm:px-6">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="h-4 w-4 text-[#E2BC76]" aria-hidden="true" />
            <h2 id="pv-modal-title" className="text-sm font-semibold text-white sm:text-base">
              Pharmacovigilance &amp; Adverse Event Report
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close pharmacovigilance modal"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white hover:bg-white/20 active:scale-95"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[82vh] overflow-y-auto p-5 sm:p-6">
          {caseId ? (
            <div
              data-testid="pv-confirmation"
              className="rounded-xl border border-emerald-200 bg-[#F0FDFA] p-6"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-700" />
                <div>
                  <h3 className="text-base font-semibold text-[#0F172A]">
                    Safety Report Logged — Case {caseId}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                    Thank you for reporting this event for{' '}
                    <span className="font-medium text-[#0F172A]">
                      {productName}
                    </span>{' '}
                    (Batch <span className="font-mono">{batchNumber}</span>). A
                    Nutronis Drug Safety Physician reviews every submission
                    within 24 hours in compliance with ICH E2D guidelines.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-4 inline-flex items-center rounded-lg bg-[#0F766E] px-4 py-2 text-xs font-medium text-white hover:bg-[#115E59]"
                  >
                    Return to Nutronis
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <>
              <p className="text-xs leading-relaxed text-[#475569]">
                Patient safety is our primary clinical responsibility. If you or
                a patient experienced an unexpected side effect, quality issue,
                or suspect a counterfeit pack, submit the structured report
                below. For medical emergencies, contact local emergency services
                immediately.
              </p>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="pv-product"
                      className="block text-xs font-medium text-[#0F172A]"
                    >
                      Nutronis Formulation
                    </label>
                    <select
                      id="pv-product"
                      value={productName}
                      onChange={(e) => setProductName(e.target.value)}
                      className="mt-1.5 h-10 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-sm text-[#0F172A]"
                    >
                      {products.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name} ({p.type})
                        </option>
                      ))}
                      <option value="Other / Suspected Counterfeit">
                        Other / Suspected Counterfeit
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="pv-batch"
                      className="block text-xs font-medium text-[#0F172A]"
                    >
                      Batch / Lot Number
                    </label>
                    <input
                      id="pv-batch"
                      type="text"
                      value={batchNumber}
                      onChange={(e) => setBatchNumber(e.target.value)}
                      placeholder="e.g. NUT-26A1"
                      className="mt-1.5 h-10 w-full rounded-lg border border-[#CBD5E1] px-3 font-mono text-sm text-[#0F172A] uppercase"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="pv-role"
                      className="block text-xs font-medium text-[#0F172A]"
                    >
                      Reporter Role
                    </label>
                    <select
                      id="pv-role"
                      value={reporterRole}
                      onChange={(e) => setReporterRole(e.target.value)}
                      className="mt-1.5 h-10 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-sm text-[#0F172A]"
                    >
                      <option value="Patient / Caregiver">Patient / Caregiver</option>
                      <option value="Physician / Prescriber">
                        Physician / Prescriber
                      </option>
                      <option value="Pharmacist">Pharmacist</option>
                      <option value="Distributor / Quality Officer">
                        Distributor / Quality Officer
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="pv-severity"
                      className="block text-xs font-medium text-[#0F172A]"
                    >
                      Observed Severity
                    </label>
                    <select
                      id="pv-severity"
                      value={severity}
                      onChange={(e) => setSeverity(e.target.value)}
                      className="mt-1.5 h-10 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-sm text-[#0F172A]"
                    >
                      <option value="Mild / Non-Serious">Mild / Non-Serious</option>
                      <option value="Moderate — Required Medical Review">
                        Moderate — Required Medical Review
                      </option>
                      <option value="Quality Defect / Packaging Issue">
                        Quality Defect / Packaging Issue
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="pv-desc"
                    className="block text-xs font-medium text-[#0F172A]"
                  >
                    Event or Side Effect Description
                  </label>
                  <textarea
                    id="pv-desc"
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe onset timing, symptoms observed, dosage taken, or pack anomaly..."
                    className="mt-1.5 w-full rounded-lg border border-[#CBD5E1] p-3 text-sm text-[#0F172A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="pv-contact"
                    className="block text-xs font-medium text-[#0F172A]"
                  >
                    Reporter Contact (Email or Direct Phone)
                  </label>
                  <input
                    id="pv-contact"
                    type="text"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="name@clinic.org or +1 555 0194"
                    className="mt-1.5 h-10 w-full rounded-lg border border-[#CBD5E1] px-3 text-sm text-[#0F172A]"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-amber-800">
                    {error}
                  </p>
                )}

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="h-10 rounded-lg border border-[#E2E8F0] px-4 text-xs font-medium text-[#475569] hover:text-[#0F172A]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="h-10 rounded-lg bg-[#0F766E] px-5 text-xs font-medium text-white hover:bg-[#115E59]"
                  >
                    Submit Safety Report
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

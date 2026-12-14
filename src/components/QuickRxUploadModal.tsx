import React, { useEffect, useState } from 'react';
import { CheckCircle2, FileText, ShieldCheck, Upload, X } from 'lucide-react';
import { motion } from 'motion/react';
import { PincodeInfo } from '../types/pharma';

interface QuickRxUploadModalProps {
  open: boolean;
  pincodeInfo: PincodeInfo;
  onClose: () => void;
  onSubmitted: (record: { id: string; party: string; summary: string }) => void;
}

export const QuickRxUploadModal: React.FC<QuickRxUploadModalProps> = ({
  open,
  pincodeInfo,
  onClose,
  onSubmitted,
}) => {
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [rxFileName, setRxFileName] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSubmittedId(null);
        setError('');
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setRxFileName(file.name);
      setError('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !phone.trim()) {
      setError('Enter patient name and mobile number.');
      return;
    }
    if (!rxFileName) {
      setError('Attach a valid doctor prescription (PDF, JPG, or PNG).');
      return;
    }
    setError('');
    const id = `RX-ORD-${Math.floor(10000 + Math.random() * 90000)}`;
    onSubmitted({
      id,
      party: `${patientName.trim()} · ${phone.trim()} (${pincodeInfo.pincode})`,
      summary: `Direct Rx Upload (${rxFileName})${notes.trim() ? ` — ${notes.trim()}` : ''}`,
    });
    setSubmittedId(id);
  };

  const resetAndClose = () => {
    setSubmittedId(null);
    setPatientName('');
    setPhone('');
    setRxFileName('');
    setNotes('');
    setError('');
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.18 }}
      role="dialog"
      aria-modal="true"
      aria-label="Order via Prescription"
      onClick={resetAndClose}
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#041A19]/60 p-0 backdrop-blur-md sm:items-center sm:p-4"
    >
      <motion.div
        initial={{ opacity: 0, y: 36, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-lg overflow-hidden rounded-t-3xl border border-[#DCE5E2] bg-white shadow-[0_32px_72px_-20px_rgba(4,26,25,0.58)] sm:rounded-2xl"
      >
        <div className="obsidian-aurora-surface flex items-center justify-between px-5 py-4 text-white sm:px-6">
          <div>
            <div className="text-[11px] font-medium text-[#E2BC76]">
              Express Pharmacist Verification
            </div>
            <h2 className="font-display text-lg font-medium text-white sm:text-xl">
              Order via Prescription
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close prescription upload modal"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white hover:bg-white/20 active:scale-95"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[78vh] overflow-y-auto p-5 sm:p-6">
          {submittedId ? (
            <div data-testid="quick-rx-confirmation" className="text-center py-4">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-700" />
              <h3 className="font-display mt-3 text-xl font-medium text-[#0F172A]">
                Prescription Received
              </h3>
              <p className="mt-1.5 text-sm text-[#475569]">
                Reference{' '}
                <span className="font-mono font-semibold text-[#0F766E]">
                  {submittedId}
                </span>{' '}
                for {pincodeInfo.city} ({pincodeInfo.pincode}). A registered clinical
                pharmacist will confirm your medicines within 15 minutes.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="btn-glass-sheen mt-6 inline-flex h-10 items-center justify-center rounded-full bg-[#0F766E] px-6 text-xs font-medium text-white hover:bg-[#115E59]"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F0FDFA]/70 px-4 py-2.5 text-xs">
                <span className="text-[#475569]">
                  Delivery Pincode:{' '}
                  <strong className="font-mono text-[#0F172A]">
                    {pincodeInfo.pincode}
                  </strong>{' '}
                  ({pincodeInfo.city})
                </span>
                <span className="font-mono font-medium text-[#0F766E]">
                  {pincodeInfo.etaLabel}
                </span>
              </div>

              {/* Prescription Dropzone */}
              <div className="rounded-xl border border-dashed border-[#0F766E]/40 bg-[#F8FAFC] p-5 text-center">
                {rxFileName ? (
                  <div className="flex items-center justify-between rounded-lg border border-emerald-200 bg-white px-3.5 py-2.5 text-xs">
                    <span className="flex items-center gap-2 truncate font-medium text-[#0F172A]">
                      <FileText className="h-4 w-4 shrink-0 text-[#0F766E]" />
                      <span className="truncate">{rxFileName}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setRxFileName('')}
                      className="text-xs text-[#64748B] hover:text-[#0F172A]"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <>
                    <Upload className="mx-auto h-6 w-6 text-[#0F766E]" />
                    <div className="mt-2 text-xs font-medium text-[#0F172A]">
                      Upload Doctor&apos;s Prescription (JPG, PNG, PDF)
                    </div>
                    <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                      <label className="cursor-pointer rounded-full bg-[#0F766E] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#115E59]">
                        Choose File
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={handleFileChange}
                          className="sr-only"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setRxFileName('Dr_Rao_Cardiology_Rx_2026.pdf');
                          setError('');
                        }}
                        className="rounded-full border border-[#CBD5E1] bg-white px-3.5 py-1.5 text-xs font-medium text-[#0F172A] hover:border-[#0F766E] hover:text-[#0F766E]"
                      >
                        Use Sample Rx
                      </button>
                    </div>
                  </>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="qrx-name"
                    className="block text-xs font-medium text-[#0F172A]"
                  >
                    Patient Name
                  </label>
                  <input
                    id="qrx-name"
                    type="text"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Ananya Sharma"
                    className="mt-1 h-10 w-full rounded-xl border border-[#CBD5E1] bg-white px-3 text-sm text-[#0F172A]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="qrx-phone"
                    className="block text-xs font-medium text-[#0F172A]"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="qrx-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98450 22109"
                    className="mt-1 h-10 w-full rounded-xl border border-[#CBD5E1] bg-white px-3 font-mono text-sm text-[#0F172A]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="qrx-notes"
                  className="block text-xs font-medium text-[#0F172A]"
                >
                  Pharmacist Note (Optional)
                </label>
                <input
                  id="qrx-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Call before dispatch, 30-day refill"
                  className="mt-1 h-10 w-full rounded-xl border border-[#CBD5E1] bg-white px-3 text-sm text-[#0F172A]"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-amber-800">
                  {error}
                </p>
              )}

              <div className="flex items-center justify-between gap-3 pt-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] text-[#64748B]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#0F766E]" />
                  Encrypted &amp; NMC Compliant
                </span>
                <button
                  type="submit"
                  className="btn-glass-sheen inline-flex h-10 items-center justify-center rounded-full bg-[#0F766E] px-6 text-xs font-medium text-white hover:bg-[#115E59]"
                >
                  Submit Prescription
                </button>
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

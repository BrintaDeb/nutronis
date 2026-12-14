import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileCheck2,
  Minus,
  Plus,
  ShieldCheck,
  Snowflake,
  Upload,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { AudienceMode, Product } from '../types/pharma';
import { calculateB2bUnitRate, formatCurrency } from '../utils/pharmaLogic';
import { downloadTextDocument } from '../utils/download';
import { PackagingVisual } from './PackagingVisual';

interface ProductDetailModalProps {
  product: Product | null;
  audienceMode: AudienceMode;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    quantity: number,
    prescriptionFileName?: string
  ) => void;
  onAddToQuote: (product: Product, quantity: number) => void;
}

type ModalTab = 'overview' | 'clinical' | 'coa';

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  audienceMode,
  onClose,
  onAddToCart,
  onAddToQuote,
}) => {
  const [activeTab, setActiveTab] = useState<ModalTab>('overview');
  const [quantity, setQuantity] = useState(1);
  const [b2bQuantity, setB2bQuantity] = useState(50);
  const [prescriptionFile, setPrescriptionFile] = useState<string>('');
  const [rxWarning, setRxWarning] = useState<string>('');

  useEffect(() => {
    if (product) {
      setActiveTab('overview');
      setQuantity(1);
      setB2bQuantity(product.b2bMoq);
      setPrescriptionFile('');
      setRxWarning('');
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const isRx = product.type === 'Rx';
  const b2bUnitRate = calculateB2bUnitRate(product, b2bQuantity);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPrescriptionFile(file.name);
      setRxWarning('');
    }
  };

  const handleAttachSampleRx = () => {
    setPrescriptionFile(`Rx_${product.sku}_Verified_MD.pdf`);
    setRxWarning('');
  };

  const handleAddDirect = () => {
    if (isRx && !prescriptionFile) {
      setRxWarning(
        'A valid physician prescription is required for direct Rx dispatch. Upload your prescription file or add to a B2B Wholesale Quote.'
      );
      return;
    }
    onAddToCart(product, quantity, prescriptionFile || undefined);
    onClose();
  };

  const handleAddWholesale = () => {
    onAddToQuote(product, Math.max(product.b2bMoq, b2bQuantity));
    onClose();
  };

  const handleDownloadCoa = () => {
    const c = product.coa;
    const text = [
      'NUTRONIS CERTIFICATE OF ANALYSIS & SPECIFICATION SHEET',
      '======================================================',
      `Product:            ${product.name} (${product.sku})`,
      `Classification:     ${product.type} · ${product.therapeuticArea}`,
      `Active Molecule:    ${product.molecule}`,
      `Chemical Formula:   ${product.chemicalFormula}`,
      `Dosage & Pack:      ${product.dosage} · ${product.packSize}`,
      '',
      'LOT ANALYTICAL PROFILE',
      `Batch Code:         ${c.batchCode}`,
      `Release Date:       ${c.releaseDate}`,
      `Assay / Purity:     ${c.assayPurity}`,
      `Heavy Metals:       ${c.heavyMetals}`,
      `Microbial Limits:   ${c.microbialLimit}`,
      `Dissolution:        ${c.dissolutionProfile}`,
      `GMP Facility:       ${c.gmpFacility}`,
      `Shelf Life:         ${c.shelfLife}`,
      '',
      `Storage:            ${product.storageConditions}`,
    ].join('\n');
    downloadTextDocument(`${product.id}_COA_${c.batchCode}.txt`, text);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.18 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#041A19]/60 p-0 backdrop-blur-md sm:items-center sm:p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 36, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl border border-[#DCE5E2] bg-white shadow-[0_32px_72px_-20px_rgba(4,26,25,0.55)] sm:max-h-[90vh] sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Sheet Drag Handle */}
        <div className="flex justify-center pt-2.5 pb-1 sm:hidden" aria-hidden="true">
          <span className="h-1.5 w-10 rounded-full bg-[#CBD7D3]" />
        </div>

        {/* Modal Header */}
        <div className="flex items-center justify-between gap-2 border-b border-[#DCE5E2] px-4 py-3 sm:px-6 sm:py-4">
          <div className="flex min-w-0 items-center gap-2 text-xs text-[#455755] sm:gap-3">
            <span className="font-mono font-semibold text-[#0B1716] whitespace-nowrap">
              {product.sku}
            </span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="hidden truncate sm:inline">{product.therapeuticArea}</span>
            <span aria-hidden="true">·</span>
            {isRx ? (
              <span className="inline-flex items-center gap-1 truncate font-mono font-medium text-amber-700">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                Rx Required
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 truncate font-mono font-medium text-[#0B6B63]">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                OTC · Verified
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DCE5E2] bg-[#F6F8F7] text-[#455755] transition-colors hover:bg-[#ECF7F5] hover:text-[#0B1716] active:scale-95"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="grid flex-1 grid-cols-1 overflow-y-auto md:grid-cols-12">
          {/* Left Column: Packaging + Tabbed Clinical Content */}
          <div className="border-b border-[#E2E8F0] md:col-span-7 md:border-r md:border-b-0">
            <PackagingVisual product={product} compact />

            <div className="p-6">
              <h2
                id="product-modal-title"
                className="text-2xl font-semibold tracking-tight text-[#0F172A]"
              >
                {product.name}
              </h2>
              <p className="mt-1 text-sm text-[#475569]">{product.subtitle}</p>
              <p className="mt-2 font-mono text-xs text-[#0F766E]">
                {product.molecule}
              </p>

              {/* Interactive Tabs */}
              <div
                role="tablist"
                aria-label="Product clinical specifications"
                className="mt-5 flex items-center gap-1 border-b border-[#E2E8F0]"
              >
                {(
                  [
                    { id: 'overview', label: 'Overview' },
                    { id: 'clinical', label: 'Clinical Profile' },
                    { id: 'coa', label: 'Spec Sheet / COA' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`border-b-2 px-3 py-2.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'border-[#0F766E] text-[#0F766E]'
                        : 'border-transparent text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab 1: Overview */}
              {activeTab === 'overview' && (
                <div role="tabpanel" className="mt-5 space-y-4 text-sm">
                  <p className="leading-relaxed text-[#475569]">
                    {product.summary}
                  </p>
                  <div>
                    <h3 className="text-xs font-semibold text-[#0F172A]">
                      Active Composition
                    </h3>
                    <ul className="mt-2 space-y-1.5 font-mono text-xs text-[#475569]">
                      {product.composition.map((line) => (
                        <li key={line}>· {line}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="grid grid-cols-1 gap-3 border-t border-[#E2E8F0] pt-4 sm:grid-cols-2">
                    <div>
                      <div className="text-xs font-semibold text-[#0F172A]">
                        Dosage Protocol
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                        {product.dosageProtocol}
                      </p>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[#0F172A]">
                        Storage Conditions
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                        {product.storageConditions}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: Clinical Profile */}
              {activeTab === 'clinical' && (
                <div role="tabpanel" className="mt-5 space-y-4 text-sm">
                  <div>
                    <h3 className="text-xs font-semibold text-[#0F172A]">
                      Mechanism of Action
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                      {product.mechanismOfAction}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-[#0F172A]">
                      Primary Clinical Indications
                    </h3>
                    <ul className="mt-1.5 space-y-1.5 text-xs text-[#475569]">
                      {product.indications.map((ind) => (
                        <li key={ind}>· {ind}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3.5">
                    <div className="text-xs font-semibold text-amber-900">
                      Contraindications &amp; Clinical Precautions
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-amber-900/80">
                      {product.contraindications}
                    </p>
                  </div>
                </div>
              )}

              {/* Tab 3: Spec Sheet / COA */}
              {activeTab === 'coa' && (
                <div role="tabpanel" className="mt-5 space-y-4">
                  <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                    <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                      <div>
                        <div className="text-xs font-semibold text-[#0F172A]">
                          Certificate of Analysis Preview
                        </div>
                        <div className="font-mono text-[11px] text-[#0F766E]">
                          Lot {product.coa.batchCode} · Released{' '}
                          {product.coa.releaseDate}
                        </div>
                      </div>
                      <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                    </div>
                    <dl className="mt-3 space-y-2 text-xs">
                      <div className="flex justify-between gap-2">
                        <dt className="text-[#64748B]">Assay / Purity</dt>
                        <dd className="font-mono font-medium text-emerald-700">
                          {product.coa.assayPurity}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-[#64748B]">Heavy Metals</dt>
                        <dd className="font-mono text-[#0F172A]">
                          {product.coa.heavyMetals}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-[#64748B]">Microbial Limit</dt>
                        <dd className="font-mono text-[#0F172A]">
                          {product.coa.microbialLimit}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-[#64748B]">Dissolution</dt>
                        <dd className="text-right font-mono text-[#0F172A]">
                          {product.coa.dissolutionProfile}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-[#64748B]">GMP Facility</dt>
                        <dd className="font-mono text-[#0F172A]">
                          {product.coa.gmpFacility}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <button
                    type="button"
                    onClick={handleDownloadCoa}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#0F766E] bg-white px-4 py-2.5 text-xs font-medium text-[#0F766E] transition-colors hover:bg-[#F0FDFA]"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Spec Sheet &amp; COA ({product.coa.batchCode})</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Contiguous Smart Action Purchase / Quote Module */}
          <div className="flex flex-col justify-between bg-[#F8FAFC] p-6 md:col-span-5">
            <div className="space-y-5">
              {/* Pricing Summary */}
              <div className="border-b border-[#E2E8F0] pb-4">
                <div className="text-xs text-[#64748B]">
                  {audienceMode === 'b2b'
                    ? 'Institutional Wholesale Rate'
                    : 'Direct Clinical Price'}
                </div>
                <div className="mt-1 flex items-baseline gap-2 font-mono tabular-nums">
                  <span className="text-2xl font-semibold text-[#0F172A]">
                    {audienceMode === 'b2b'
                      ? formatCurrency(b2bUnitRate)
                      : formatCurrency(product.price)}
                  </span>
                  <span className="text-xs text-[#64748B]">
                    {audienceMode === 'b2b' ? '/ unit' : `/ ${product.packSize}`}
                  </span>
                </div>
                <div className="mt-1.5 font-mono text-[11px] text-[#0F766E]">
                  {audienceMode === 'b2b'
                    ? product.b2bTierNote
                    : `Batch ${product.coa.batchCode} · ${product.coa.shelfLife}`}
                </div>
                {product.coldChain && (
                  <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#0F766E]">
                    <Snowflake className="h-3.5 w-3.5" />
                    <span>Ships in 2–8°C validated cold-chain packaging</span>
                  </div>
                )}
              </div>

              {/* Direct Order Module (OTC or Rx with Prescription Upload) */}
              {audienceMode === 'consumer' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#0F172A]">
                      Quantity
                    </span>
                    <div className="inline-flex items-center rounded-lg border border-[#CBD5E1] bg-white">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="flex h-9 w-9 items-center justify-center text-[#475569] hover:text-[#0F172A]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-9 text-center font-mono text-sm font-medium text-[#0F172A] tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => q + 1)}
                        aria-label="Increase quantity"
                        className="flex h-9 w-9 items-center justify-center text-[#475569] hover:text-[#0F172A]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {isRx && (
                    <div className="rounded-lg border border-amber-200 bg-white p-4">
                      <div className="flex items-center gap-2 text-xs font-semibold text-amber-800">
                        <AlertTriangle className="h-4 w-4" />
                        <span>Prescription Upload Required</span>
                      </div>
                      <p className="mt-1 text-xs text-[#475569]">
                        Attach a valid medical practitioner prescription
                        (PDF, JPG, or PNG) to order directly.
                      </p>

                      <div className="mt-3 flex flex-col gap-2">
                        <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2.5 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#0F766E]">
                          <Upload className="h-3.5 w-3.5 text-[#0F766E]" />
                          <span>
                            {prescriptionFile
                              ? 'Change Prescription File'
                              : 'Upload Prescription File'}
                          </span>
                          <input
                            type="file"
                            accept=".pdf,.jpg,.jpeg,.png"
                            onChange={handleFileChange}
                            className="sr-only"
                          />
                        </label>

                        {!prescriptionFile && (
                          <button
                            type="button"
                            onClick={handleAttachSampleRx}
                            className="text-left text-[11px] font-medium text-[#0F766E] hover:underline"
                          >
                            Use demo verified prescription file for testing
                          </button>
                        )}
                      </div>

                      {prescriptionFile && (
                        <div className="mt-2.5 flex items-center gap-2 rounded-md bg-emerald-50 px-2.5 py-1.5 text-xs text-emerald-800">
                          <FileCheck2 className="h-4 w-4 shrink-0" />
                          <span className="truncate font-mono text-[11px]">
                            {prescriptionFile}
                          </span>
                        </div>
                      )}

                      {rxWarning && (
                        <p role="alert" className="mt-2 text-xs text-amber-800">
                          {rxWarning}
                        </p>
                      )}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={handleAddDirect}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-4 text-sm font-medium text-white transition-colors hover:bg-[#115E59]"
                  >
                    <span>
                      {isRx
                        ? 'Add Rx to Cart (Verified)'
                        : `Add to Cart · ${formatCurrency(product.price * quantity)}`}
                    </span>
                  </button>
                </div>
              )}

              {/* B2B Wholesale Quote Module (Always available for Rx, Primary in B2B Mode) */}
              {(audienceMode === 'b2b' || isRx) && (
                <div className="space-y-3 border-t border-[#E2E8F0] pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#0F172A]">
                      B2B Wholesale Quote
                    </span>
                    <span className="font-mono text-[11px] text-[#64748B]">
                      MOQ {product.b2bMoq} units
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="b2b-qty-input"
                      className="text-xs text-[#475569]"
                    >
                      Units
                    </label>
                    <input
                      id="b2b-qty-input"
                      type="number"
                      min={product.b2bMoq}
                      step={10}
                      value={b2bQuantity}
                      onChange={(e) =>
                        setB2bQuantity(
                          Math.max(product.b2bMoq, Number(e.target.value) || product.b2bMoq)
                        )
                      }
                      className="h-9 w-28 rounded-lg border border-[#CBD5E1] bg-white px-3 text-right font-mono text-sm text-[#0F172A] tabular-nums"
                    />
                  </div>

                  <div className="flex items-center justify-between text-xs text-[#475569]">
                    <span>Estimated Line Total</span>
                    <span className="font-mono font-semibold text-[#0F172A] tabular-nums">
                      {formatCurrency(b2bUnitRate * b2bQuantity)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddWholesale}
                    className={`inline-flex h-11 w-full items-center justify-center rounded-lg px-4 text-sm font-medium transition-colors ${
                      audienceMode === 'b2b'
                        ? 'bg-[#0F766E] text-white hover:bg-[#115E59]'
                        : 'border border-[#0F766E] bg-white text-[#0F766E] hover:bg-[#F0FDFA]'
                    }`}
                  >
                    Add to B2B Wholesale Quote
                  </button>
                </div>
              )}
            </div>

            <div className="mt-6 border-t border-[#E2E8F0] pt-4 text-[11px] leading-relaxed text-[#64748B]">
              Dispatched from {product.coa.gmpFacility}. Every order includes
              lot traceability and pharmacovigilance support.
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

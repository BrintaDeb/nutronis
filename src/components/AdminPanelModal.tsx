import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Edit3,
  Inbox,
  Package,
  Plus,
  RotateCcw,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { DOSAGE_FORMS, THERAPEUTIC_AREAS } from '../data/nutronisData';
import {
  AdminSiteSettings,
  AuditLogEntry,
  BatchRecord,
  DosageForm,
  OperationalRecord,
  Product,
  ProductType,
  TherapeuticArea,
} from '../types/pharma';
import {
  computeAdminAuditSummary,
  formatCurrency,
} from '../utils/pharmaLogic';

type AdminTab = 'products' | 'audit' | 'operations' | 'settings';

interface AdminPanelModalProps {
  open: boolean;
  onClose: () => void;
  products: Product[];
  batches: Record<string, BatchRecord>;
  siteSettings: AdminSiteSettings;
  auditLogs: AuditLogEntry[];
  operations: OperationalRecord[];
  onSaveProduct: (product: Product, isNew: boolean) => void;
  onDeleteProduct: (productId: string) => void;
  onToggleProductStock: (productId: string) => void;
  onToggleProductAudit: (productId: string) => void;
  onSaveBatch: (batch: BatchRecord) => void;
  onUpdateBatchStatus: (
    batchNumber: string,
    status: BatchRecord['status']
  ) => void;
  onUpdateOperationStatus: (
    id: string,
    status: OperationalRecord['status']
  ) => void;
  onUpdateSiteSettings: (settings: AdminSiteSettings) => void;
  onResetAllData: () => void;
}

interface ProductFormDraft {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  molecule: string;
  chemicalFormula: string;
  therapeuticArea: TherapeuticArea;
  form: DosageForm;
  type: ProductType;
  dosage: string;
  packSize: string;
  price: string;
  b2bUnitPrice: string;
  b2bMoq: string;
  coldChain: boolean;
  inStock: boolean;
  audited: boolean;
  batchCode: string;
  assayPurity: string;
  summary: string;
}

function createEmptyDraft(): ProductFormDraft {
  return {
    id: '',
    sku: `NTR-NEW-${Math.floor(100 + Math.random() * 900)}`,
    name: '',
    subtitle: '',
    molecule: '',
    chemicalFormula: 'C12H22O11',
    therapeuticArea: 'Immunity',
    form: 'Tablets',
    type: 'OTC',
    dosage: '500 mg',
    packSize: '60 Film-Coated Tablets',
    price: '950',
    b2bUnitPrice: '520',
    b2bMoq: '50',
    coldChain: false,
    inStock: true,
    audited: true,
    batchCode: `NUT-26${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${Math.floor(1 + Math.random() * 9)}`,
    assayPurity: '99.6% HPLC Assay',
    summary: '',
  };
}

function productToDraft(p: Product): ProductFormDraft {
  return {
    id: p.id,
    sku: p.sku,
    name: p.name,
    subtitle: p.subtitle,
    molecule: p.molecule,
    chemicalFormula: p.chemicalFormula,
    therapeuticArea: p.therapeuticArea,
    form: p.form,
    type: p.type,
    dosage: p.dosage,
    packSize: p.packSize,
    price: String(p.price),
    b2bUnitPrice: String(p.b2bUnitPrice),
    b2bMoq: String(p.b2bMoq),
    coldChain: p.coldChain,
    inStock: p.inStock,
    audited: p.audited !== false,
    batchCode: p.coa.batchCode,
    assayPurity: p.coa.assayPurity,
    summary: p.summary,
  };
}

export const AdminPanelModal: React.FC<AdminPanelModalProps> = ({
  open,
  onClose,
  products,
  batches,
  siteSettings,
  auditLogs,
  operations,
  onSaveProduct,
  onDeleteProduct,
  onToggleProductStock,
  onToggleProductAudit,
  onSaveBatch,
  onUpdateBatchStatus,
  onUpdateOperationStatus,
  onUpdateSiteSettings,
  onResetAllData,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('products');
  const [editingDraft, setEditingDraft] = useState<ProductFormDraft | null>(
    null
  );
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [productFormError, setProductFormError] = useState('');

  // New Batch Form
  const [newBatchNumber, setNewBatchNumber] = useState('');
  const [newBatchProductId, setNewBatchProductId] = useState(
    products[0]?.id ?? ''
  );
  const [newBatchPurity, setNewBatchPurity] = useState('99.8% Assay');
  const [newBatchFacility, setNewBatchFacility] = useState('WHO-GMP-IN-04');
  const [newBatchMfg, setNewBatchMfg] = useState('2026-12-01');
  const [newBatchExp, setNewBatchExp] = useState('2029-11-30');
  const [batchError, setBatchError] = useState('');

  // Local settings draft
  const [settingsDraft, setSettingsDraft] =
    useState<AdminSiteSettings>(siteSettings);
  const [settingsSavedNotice, setSettingsSavedNotice] = useState(false);

  useEffect(() => {
    setSettingsDraft(siteSettings);
  }, [siteSettings]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const auditSummary = computeAdminAuditSummary(products, batches);
  const batchList = Object.values(batches);

  const handleOpenNewProduct = () => {
    setIsCreatingNew(true);
    setProductFormError('');
    setEditingDraft(createEmptyDraft());
  };

  const handleOpenEditProduct = (product: Product) => {
    setIsCreatingNew(false);
    setProductFormError('');
    setEditingDraft(productToDraft(product));
  };

  const handleProductFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDraft) return;
    const retailPrice = Number(editingDraft.price);
    const wholesalePrice = Number(editingDraft.b2bUnitPrice);
    const moq = Number(editingDraft.b2bMoq);

    if (
      !editingDraft.name.trim() ||
      !editingDraft.sku.trim() ||
      !editingDraft.molecule.trim()
    ) {
      setProductFormError(
        'Product Name, SKU, and Active Molecule are required.'
      );
      return;
    }
    if (
      Number.isNaN(retailPrice) ||
      retailPrice <= 0 ||
      Number.isNaN(wholesalePrice) ||
      wholesalePrice <= 0 ||
      Number.isNaN(moq) ||
      moq <= 0
    ) {
      setProductFormError(
        'Enter valid positive numbers for INR Retail Price, B2B Unit Rate, and MOQ.'
      );
      return;
    }

    const existing = products.find((p) => p.id === editingDraft.id);
    const slugId =
      editingDraft.id ||
      `${editingDraft.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')}-${Math.floor(10 + Math.random() * 89)}`;

    const normalizedBatch = editingDraft.batchCode.trim().toUpperCase();
    const tierDiscounted = Math.round(wholesalePrice * 0.86);

    const nextProduct: Product = {
      id: slugId,
      sku: editingDraft.sku.trim().toUpperCase(),
      name: editingDraft.name.trim(),
      subtitle:
        editingDraft.subtitle.trim() ||
        `${editingDraft.therapeuticArea} Clinical Formulation`,
      molecule: editingDraft.molecule.trim(),
      chemicalFormula: editingDraft.chemicalFormula.trim() || 'Proprietary Matrix',
      therapeuticArea: editingDraft.therapeuticArea,
      form: editingDraft.form,
      type: editingDraft.type,
      dosage: editingDraft.dosage.trim() || 'Standard Clinical Dose',
      packSize: editingDraft.packSize.trim() || '60 Units',
      price: retailPrice,
      b2bUnitPrice: wholesalePrice,
      b2bMoq: moq,
      b2bTierNote: `${moq}+ units ${formatCurrency(wholesalePrice)} · ${moq * 4}+ units ${formatCurrency(tierDiscounted)}`,
      inStock: editingDraft.inStock,
      audited: editingDraft.audited,
      lastAuditedAt: new Date().toISOString().slice(0, 10),
      coldChain: editingDraft.coldChain,
      accentHue: editingDraft.type === 'Rx' ? 'amber' : 'teal',
      summary:
        editingDraft.summary.trim() ||
        existing?.summary ||
        'WHO-GMP manufactured formulation released with full NABL/ISO 17025 lot traceability.',
      composition: existing?.composition ?? [
        `${editingDraft.molecule.trim()}`,
        'Pharmaceutical-grade excipients — q.s.',
      ],
      mechanismOfAction:
        existing?.mechanismOfAction ??
        'Targeted bioavailable formulation engineered for predictable clinical pharmacokinetics.',
      indications: existing?.indications ?? [
        `${editingDraft.therapeuticArea} clinical and nutritional support`,
      ],
      dosageProtocol:
        existing?.dosageProtocol ??
        (editingDraft.type === 'Rx'
          ? 'Schedule H Prescription only. Administer strictly as directed by a registered medical practitioner.'
          : 'Take as directed on pack label or by a qualified healthcare practitioner.'),
      storageConditions:
        existing?.storageConditions ??
        (editingDraft.coldChain
          ? 'Validated Cold-Chain 2°C–8°C during transit. Do not freeze.'
          : 'Store below 25°C in a dry place protected from light.'),
      contraindications:
        existing?.contraindications ??
        'Consult a physician prior to use during pregnancy, lactation, or concurrent prescription therapy.',
      coa: {
        batchCode: normalizedBatch || 'NUT-26N1',
        assayPurity: editingDraft.assayPurity.trim() || '99.6% HPLC Assay',
        heavyMetals: existing?.coa.heavyMetals ?? 'Pass (< 0.2 ppm USP <232>)',
        microbialLimit: existing?.coa.microbialLimit ?? 'Pass (Conforms IP/USP <61>)',
        dissolutionProfile:
          existing?.coa.dissolutionProfile ?? '96.5% release at 30 min',
        gmpFacility:
          existing?.coa.gmpFacility ?? 'WHO-GMP-IN-04 (Hyderabad Formulations)',
        shelfLife: existing?.coa.shelfLife ?? '36 Months from Mfg.',
        releaseDate: new Date().toISOString().slice(0, 10),
      },
    };

    onSaveProduct(nextProduct, isCreatingNew);
    setEditingDraft(null);
  };

  const handleRegisterBatch = (e: React.FormEvent) => {
    e.preventDefault();
    const code = newBatchNumber.trim().toUpperCase();
    const linked = products.find((p) => p.id === newBatchProductId) ?? products[0];
    if (!code || !linked) {
      setBatchError('Enter a valid Batch Number (e.g. NUT-26Z9).');
      return;
    }
    setBatchError('');
    onSaveBatch({
      batchNumber: code,
      productId: linked.id,
      productName: `${linked.name} (${linked.packSize})`,
      molecule: linked.molecule,
      mfgDate: newBatchMfg,
      expDate: newBatchExp,
      purityScore: newBatchPurity.trim() || '99.8% Assay',
      gmpFacilityCode: newBatchFacility.trim() || 'WHO-GMP-IN-04',
      testingLab: 'Nutronis Central Analytical Lab · NABL ISO 17025',
      coldChainVerified: linked.coldChain,
      status: 'Verified',
    });
    setNewBatchNumber('');
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSiteSettings(settingsDraft);
    setSettingsSavedNotice(true);
    setTimeout(() => setSettingsSavedNotice(false), 2400);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-panel-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#041A19]/65 p-0 backdrop-blur-md sm:items-center sm:p-5"
      onClick={onClose}
    >
      <div
        className="flex h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-t-3xl border border-[#DCE5E2] bg-[#F6F8F7] shadow-[0_32px_72px_-16px_rgba(4,26,25,0.65)] sm:h-[90vh] sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Obsidian Admin Bar */}
        <div className="obsidian-aurora-surface flex flex-wrap items-center justify-between gap-3 px-4 py-4 text-white sm:px-6">
          <div className="min-w-0">
            <div className="font-mono text-[10px] text-[#E2BC76] sm:text-[11px]">
              NUTRONIS ADMIN CONSOLE · INR CATALOG &amp; QA GOVERNANCE
            </div>
            <h2
              id="admin-panel-title"
              className="mt-0.5 truncate text-base font-semibold text-white sm:text-lg"
            >
              Product Listing, Clinical Audit &amp; Site Management
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onResetAllData}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3 text-xs font-medium text-white hover:bg-white/20 active:scale-95"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Reset Defaults</span>
              <span className="sm:hidden">Reset</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close admin panel"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white hover:bg-white/20 active:scale-95"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Admin console sections"
          className="flex items-center gap-1 overflow-x-auto border-b border-[#DCE5E2] bg-white px-4 py-2 no-scrollbar sm:px-6"
        >
          {(
            [
              {
                id: 'products',
                label: `Products & Listing (${products.length})`,
                icon: Package,
              },
              {
                id: 'audit',
                label: `Compliance Audit & Batches (${batchList.length})`,
                icon: ClipboardCheck,
              },
              {
                id: 'operations',
                label: `Orders, RFQs & Safety (${operations.length})`,
                icon: Inbox,
              },
              {
                id: 'settings',
                label: 'Website Settings',
                icon: Settings,
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#0F766E] text-white'
                    : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Workspace Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* TAB 1: PRODUCTS & LISTING */}
          {activeTab === 'products' && (
            <div role="tabpanel" className="space-y-6">
              {/* Top Metrics & Add CTA */}
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex flex-wrap items-center gap-5 text-xs text-[#475569]">
                  <span>
                    Active Catalog:{' '}
                    <strong className="font-mono text-[#0F172A]">
                      {auditSummary.totalProducts} SKUs
                    </strong>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Audited:{' '}
                    <strong className="font-mono text-emerald-700">
                      {auditSummary.auditedProducts}
                    </strong>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Pending Review:{' '}
                    <strong className="font-mono text-amber-700">
                      {auditSummary.pendingAuditProducts}
                    </strong>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    In Stock:{' '}
                    <strong className="font-mono text-[#0F172A]">
                      {auditSummary.inStockProducts}
                    </strong>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleOpenNewProduct}
                  className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg bg-[#0F766E] px-4 text-xs font-medium text-white hover:bg-[#115E59] whitespace-nowrap"
                >
                  <Plus className="h-4 w-4" />
                  <span>List New Product</span>
                </button>
              </div>

              {/* Inline Create / Edit Product Form */}
              {editingDraft && (
                <form
                  onSubmit={handleProductFormSubmit}
                  data-testid="admin-product-form"
                  className="rounded-xl border border-[#0F766E]/35 bg-white p-6"
                >
                  <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
                    <h3 className="text-sm font-semibold text-[#0F172A]">
                      {isCreatingNew
                        ? 'List New Pharmaceutical / Nutraceutical Formulation'
                        : `Edit Formulation · ${editingDraft.sku}`}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setEditingDraft(null)}
                      className="text-xs text-[#64748B] hover:text-[#0F172A]"
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="adm-prod-name"
                        className="block text-xs font-medium text-[#0F172A]"
                      >
                        Brand Name *
                      </label>
                      <input
                        id="adm-prod-name"
                        type="text"
                        value={editingDraft.name}
                        onChange={(e) =>
                          setEditingDraft({ ...editingDraft, name: e.target.value })
                        }
                        placeholder="NutroZinc-C Plus"
                        className="mt-1 h-9 w-full rounded-lg border border-[#CBD5E1] px-3 text-sm text-[#0F172A]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="adm-prod-sku"
                        className="block text-xs font-medium text-[#0F172A]"
                      >
                        SKU Code *
                      </label>
                      <input
                        id="adm-prod-sku"
                        type="text"
                        value={editingDraft.sku}
                        onChange={(e) =>
                          setEditingDraft({ ...editingDraft, sku: e.target.value })
                        }
                        className="mt-1 h-9 w-full rounded-lg border border-[#CBD5E1] px-3 font-mono text-sm text-[#0F172A] uppercase"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="adm-prod-type"
                        className="block text-xs font-medium text-[#0F172A]"
                      >
                        Regulatory Type
                      </label>
                      <select
                        id="adm-prod-type"
                        value={editingDraft.type}
                        onChange={(e) =>
                          setEditingDraft({
                            ...editingDraft,
                            type: e.target.value as ProductType,
                          })
                        }
                        className="mt-1 h-9 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-sm text-[#0F172A]"
                      >
                        <option value="OTC">OTC / Nutraceutical</option>
                        <option value="Rx">Rx Prescription (Schedule H)</option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="adm-prod-molecule"
                        className="block text-xs font-medium text-[#0F172A]"
                      >
                        Active Molecule / Composition *
                      </label>
                      <input
                        id="adm-prod-molecule"
                        type="text"
                        value={editingDraft.molecule}
                        onChange={(e) =>
                          setEditingDraft({
                            ...editingDraft,
                            molecule: e.target.value,
                          })
                        }
                        placeholder="Liposomal Vitamin C 500 mg + Zinc Bisglycinate 25 mg"
                        className="mt-1 h-9 w-full rounded-lg border border-[#CBD5E1] px-3 font-mono text-xs text-[#0F172A]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="adm-prod-subtitle"
                        className="block text-xs font-medium text-[#0F172A]"
                      >
                        Clinical Subtitle
                      </label>
                      <input
                        id="adm-prod-subtitle"
                        type="text"
                        value={editingDraft.subtitle}
                        onChange={(e) =>
                          setEditingDraft({
                            ...editingDraft,
                            subtitle: e.target.value,
                          })
                        }
                        placeholder="Antioxidant Cellular & Mucosal Defense"
                        className="mt-1 h-9 w-full rounded-lg border border-[#CBD5E1] px-3 text-sm text-[#0F172A]"
                      />
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-5">
                    <div>
                      <label
                        htmlFor="adm-prod-area"
                        className="block text-xs font-medium text-[#0F172A]"
                      >
                        Therapeutic Area
                      </label>
                      <select
                        id="adm-prod-area"
                        value={editingDraft.therapeuticArea}
                        onChange={(e) =>
                          setEditingDraft({
                            ...editingDraft,
                            therapeuticArea: e.target.value as TherapeuticArea,
                          })
                        }
                        className="mt-1 h-9 w-full rounded-lg border border-[#CBD5E1] bg-white px-2 text-xs text-[#0F172A]"
                      >
                        {THERAPEUTIC_AREAS.map((area) => (
                          <option key={area} value={area}>
                            {area}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="adm-prod-form"
                        className="block text-xs font-medium text-[#0F172A]"
                      >
                        Dosage Form
                      </label>
                      <select
                        id="adm-prod-form"
                        value={editingDraft.form}
                        onChange={(e) =>
                          setEditingDraft({
                            ...editingDraft,
                            form: e.target.value as DosageForm,
                          })
                        }
                        className="mt-1 h-9 w-full rounded-lg border border-[#CBD5E1] bg-white px-2 text-xs text-[#0F172A]"
                      >
                        {DOSAGE_FORMS.map((f) => (
                          <option key={f} value={f}>
                            {f}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="adm-prod-price"
                        className="block text-xs font-medium text-[#0F172A]"
                      >
                        Retail MRP (₹) *
                      </label>
                      <input
                        id="adm-prod-price"
                        type="number"
                        min={1}
                        value={editingDraft.price}
                        onChange={(e) =>
                          setEditingDraft({
                            ...editingDraft,
                            price: e.target.value,
                          })
                        }
                        className="mt-1 h-9 w-full rounded-lg border border-[#CBD5E1] px-3 font-mono text-sm text-[#0F172A] tabular-nums"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="adm-prod-b2b"
                        className="block text-xs font-medium text-[#0F172A]"
                      >
                        B2B Rate (₹) *
                      </label>
                      <input
                        id="adm-prod-b2b"
                        type="number"
                        min={1}
                        value={editingDraft.b2bUnitPrice}
                        onChange={(e) =>
                          setEditingDraft({
                            ...editingDraft,
                            b2bUnitPrice: e.target.value,
                          })
                        }
                        className="mt-1 h-9 w-full rounded-lg border border-[#CBD5E1] px-3 font-mono text-sm text-[#0F172A] tabular-nums"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="adm-prod-moq"
                        className="block text-xs font-medium text-[#0F172A]"
                      >
                        B2B MOQ *
                      </label>
                      <input
                        id="adm-prod-moq"
                        type="number"
                        min={1}
                        value={editingDraft.b2bMoq}
                        onChange={(e) =>
                          setEditingDraft({
                            ...editingDraft,
                            b2bMoq: e.target.value,
                          })
                        }
                        className="mt-1 h-9 w-full rounded-lg border border-[#CBD5E1] px-3 font-mono text-sm text-[#0F172A] tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-4">
                    <div>
                      <label
                        htmlFor="adm-prod-dosage"
                        className="block text-xs font-medium text-[#0F172A]"
                      >
                        Dosage Spec
                      </label>
                      <input
                        id="adm-prod-dosage"
                        type="text"
                        value={editingDraft.dosage}
                        onChange={(e) =>
                          setEditingDraft({
                            ...editingDraft,
                            dosage: e.target.value,
                          })
                        }
                        className="mt-1 h-9 w-full rounded-lg border border-[#CBD5E1] px-3 font-mono text-xs text-[#0F172A]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="adm-prod-pack"
                        className="block text-xs font-medium text-[#0F172A]"
                      >
                        Pack Size
                      </label>
                      <input
                        id="adm-prod-pack"
                        type="text"
                        value={editingDraft.packSize}
                        onChange={(e) =>
                          setEditingDraft({
                            ...editingDraft,
                            packSize: e.target.value,
                          })
                        }
                        className="mt-1 h-9 w-full rounded-lg border border-[#CBD5E1] px-3 text-xs text-[#0F172A]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="adm-prod-batch"
                        className="block text-xs font-medium text-[#0F172A]"
                      >
                        Initial Lot / Batch Code
                      </label>
                      <input
                        id="adm-prod-batch"
                        type="text"
                        value={editingDraft.batchCode}
                        onChange={(e) =>
                          setEditingDraft({
                            ...editingDraft,
                            batchCode: e.target.value,
                          })
                        }
                        className="mt-1 h-9 w-full rounded-lg border border-[#CBD5E1] px-3 font-mono text-xs text-[#0F172A] uppercase"
                      />
                    </div>

                    <div className="flex items-end gap-4 pb-1.5 text-xs text-[#0F172A]">
                      <label className="flex cursor-pointer items-center gap-1.5">
                        <input
                          type="checkbox"
                          checked={editingDraft.coldChain}
                          onChange={(e) =>
                            setEditingDraft({
                              ...editingDraft,
                              coldChain: e.target.checked,
                            })
                          }
                          className="accent-[#0F766E]"
                        />
                        <span>2–8°C Cold-Chain</span>
                      </label>
                      <label className="flex cursor-pointer items-center gap-1.5">
                        <input
                          type="checkbox"
                          checked={editingDraft.audited}
                          onChange={(e) =>
                            setEditingDraft({
                              ...editingDraft,
                              audited: e.target.checked,
                            })
                          }
                          className="accent-[#0F766E]"
                        />
                        <span>QA Audited</span>
                      </label>
                    </div>
                  </div>

                  {productFormError && (
                    <p role="alert" className="mt-3 text-xs font-medium text-amber-800">
                      {productFormError}
                    </p>
                  )}

                  <div className="mt-5 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingDraft(null)}
                      className="h-9 rounded-lg border border-[#E2E8F0] px-4 text-xs font-medium text-[#475569]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="h-9 rounded-lg bg-[#0F766E] px-5 text-xs font-medium text-white hover:bg-[#115E59]"
                    >
                      {isCreatingNew
                        ? 'Publish Product to Live Storefront'
                        : 'Save Product Changes'}
                    </button>
                  </div>
                </form>
              )}

              {/* Live Product Catalog Audit Table */}
              <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white">
                <table className="w-full min-w-[780px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11px] font-semibold text-[#475569]">
                      <th className="px-4 py-3">Formulation &amp; SKU</th>
                      <th className="px-4 py-3">Type / Area</th>
                      <th className="px-4 py-3 text-right">Retail MRP</th>
                      <th className="px-4 py-3 text-right">B2B Rate / MOQ</th>
                      <th className="px-4 py-3">Stock</th>
                      <th className="px-4 py-3">QA Audit</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {products.map((product) => {
                      const isAudited = product.audited !== false;
                      return (
                        <tr
                          key={product.id}
                          data-testid={`admin-row-${product.id}`}
                          className="hover:bg-[#F8FAFC]/70"
                        >
                          <td className="px-4 py-3">
                            <div className="font-semibold text-[#0F172A]">
                              {product.name}
                            </div>
                            <div className="mt-0.5 font-mono text-[11px] text-[#64748B]">
                              {product.sku} · Lot {product.coa.batchCode}
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div
                              className={`font-mono text-[11px] font-medium ${
                                product.type === 'Rx'
                                  ? 'text-amber-700'
                                  : 'text-[#0F766E]'
                              }`}
                            >
                              {product.type} · {product.form}
                            </div>
                            <div className="text-[11px] text-[#64748B]">
                              {product.therapeuticArea}
                            </div>
                          </td>
                          <td className="px-4 py-3 text-right font-mono font-semibold text-[#0F172A] tabular-nums">
                            {formatCurrency(product.price)}
                          </td>
                          <td className="px-4 py-3 text-right font-mono text-[#475569] tabular-nums">
                            <div>{formatCurrency(product.b2bUnitPrice)}/u</div>
                            <div className="text-[10px] text-[#64748B]">
                              MOQ {product.b2bMoq}
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <button
                              type="button"
                              onClick={() => onToggleProductStock(product.id)}
                              className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                                product.inStock
                                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                                  : 'border-slate-200 bg-slate-100 text-slate-600'
                              }`}
                            >
                              {product.inStock ? 'In Stock' : 'Out of Stock'}
                            </button>
                          </td>
                          <td className="px-4 py-3">
                            <button
                              type="button"
                              onClick={() => onToggleProductAudit(product.id)}
                              className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                                isAudited
                                  ? 'border-emerald-200 bg-[#F0FDFA] text-[#0F766E]'
                                  : 'border-amber-200 bg-amber-50 text-amber-800'
                              }`}
                            >
                              {isAudited ? (
                                <>
                                  <ShieldCheck className="h-3 w-3" />
                                  <span>Audited</span>
                                </>
                              ) : (
                                <>
                                  <ShieldAlert className="h-3 w-3" />
                                  <span>Needs Audit</span>
                                </>
                              )}
                            </button>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleOpenEditProduct(product)}
                                aria-label={`Edit ${product.name}`}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E2E8F0] text-[#475569] hover:border-[#0F766E] hover:text-[#0F766E]"
                              >
                                <Edit3 className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => onDeleteProduct(product.id)}
                                aria-label={`Delete ${product.name}`}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E2E8F0] text-[#475569] hover:border-rose-300 hover:text-rose-700"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: COMPLIANCE AUDIT & BATCH REGISTRY */}
          {activeTab === 'audit' && (
            <div role="tabpanel" className="space-y-6">
              {/* Audit KPI Summary Row */}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                  <div className="text-xs text-[#64748B]">QA Audited SKUs</div>
                  <div className="mt-1 font-mono text-2xl font-semibold text-emerald-700 tabular-nums">
                    {auditSummary.auditedProducts}/{auditSummary.totalProducts}
                  </div>
                </div>
                <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                  <div className="text-xs text-[#64748B]">Verified Lots</div>
                  <div className="mt-1 font-mono text-2xl font-semibold text-[#0F172A] tabular-nums">
                    {auditSummary.verifiedBatches}
                  </div>
                </div>
                <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                  <div className="text-xs text-[#64748B]">Recalled / Flagged</div>
                  <div className="mt-1 font-mono text-2xl font-semibold text-amber-700 tabular-nums">
                    {auditSummary.flaggedBatches}
                  </div>
                </div>
                <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                  <div className="text-xs text-[#64748B]">Cold-Chain Lines</div>
                  <div className="mt-1 font-mono text-2xl font-semibold text-[#0F766E] tabular-nums">
                    {auditSummary.coldChainProducts}
                  </div>
                </div>
              </div>

              {/* Register New Batch Form */}
              <form
                onSubmit={handleRegisterBatch}
                className="rounded-xl border border-[#E2E8F0] bg-white p-5"
              >
                <h3 className="text-sm font-semibold text-[#0F172A]">
                  Register New WHO-GMP Release Batch
                </h3>
                <p className="mt-0.5 text-xs text-[#475569]">
                  Published batches immediately resolve in the public Verify Your
                  Batch tool.
                </p>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-6">
                  <div>
                    <label
                      htmlFor="adm-batch-code"
                      className="block text-[11px] font-medium text-[#0F172A]"
                    >
                      Batch Code *
                    </label>
                    <input
                      id="adm-batch-code"
                      type="text"
                      value={newBatchNumber}
                      onChange={(e) => setNewBatchNumber(e.target.value)}
                      placeholder="NUT-26Z9"
                      className="mt-1 h-9 w-full rounded-lg border border-[#CBD5E1] px-2.5 font-mono text-xs uppercase"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="adm-batch-prod"
                      className="block text-[11px] font-medium text-[#0F172A]"
                    >
                      Linked Formulation
                    </label>
                    <select
                      id="adm-batch-prod"
                      value={newBatchProductId}
                      onChange={(e) => setNewBatchProductId(e.target.value)}
                      className="mt-1 h-9 w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 text-xs"
                    >
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({p.sku})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="adm-batch-purity"
                      className="block text-[11px] font-medium text-[#0F172A]"
                    >
                      Assay Purity
                    </label>
                    <input
                      id="adm-batch-purity"
                      type="text"
                      value={newBatchPurity}
                      onChange={(e) => setNewBatchPurity(e.target.value)}
                      className="mt-1 h-9 w-full rounded-lg border border-[#CBD5E1] px-2.5 font-mono text-xs"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="adm-batch-mfg"
                      className="block text-[11px] font-medium text-[#0F172A]"
                    >
                      Mfg / Exp Date
                    </label>
                    <input
                      id="adm-batch-mfg"
                      type="text"
                      value={newBatchMfg}
                      onChange={(e) => setNewBatchMfg(e.target.value)}
                      className="mt-1 h-9 w-full rounded-lg border border-[#CBD5E1] px-2.5 font-mono text-xs"
                    />
                  </div>

                  <div className="flex items-end">
                    <button
                      type="submit"
                      className="h-9 w-full rounded-lg bg-[#0F766E] px-3 text-xs font-medium text-white hover:bg-[#115E59]"
                    >
                      Release Batch
                    </button>
                  </div>
                </div>
                {batchError && (
                  <p role="alert" className="mt-2 text-xs text-amber-800">
                    {batchError}
                  </p>
                )}
              </form>

              {/* Batch Registry + Audit Trail Split */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white lg:col-span-7">
                  <div className="border-b border-[#E2E8F0] px-4 py-3 text-xs font-semibold text-[#0F172A]">
                    Active Batch Ledger
                  </div>
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11px] text-[#64748B]">
                        <th className="px-4 py-2.5">Batch</th>
                        <th className="px-4 py-2.5">Product</th>
                        <th className="px-4 py-2.5">Purity</th>
                        <th className="px-4 py-2.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                      {batchList.map((batch) => (
                        <tr key={batch.batchNumber}>
                          <td className="px-4 py-2.5 font-mono font-semibold text-[#0F172A]">
                            {batch.batchNumber}
                          </td>
                          <td className="px-4 py-2.5 text-[#475569]">
                            {batch.productName}
                          </td>
                          <td className="px-4 py-2.5 font-mono text-emerald-700">
                            {batch.purityScore}
                          </td>
                          <td className="px-4 py-2.5">
                            <select
                              aria-label={`Status for batch ${batch.batchNumber}`}
                              value={batch.status}
                              onChange={(e) =>
                                onUpdateBatchStatus(
                                  batch.batchNumber,
                                  e.target.value as BatchRecord['status']
                                )
                              }
                              className="h-7 rounded border border-[#CBD5E1] bg-white px-2 font-mono text-[11px]"
                            >
                              <option value="Verified">Verified</option>
                              <option value="Recall">Recall</option>
                              <option value="Expired">Expired</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Live Audit Trail */}
                <div className="rounded-xl border border-[#E2E8F0] bg-white lg:col-span-5">
                  <div className="border-b border-[#E2E8F0] px-4 py-3 text-xs font-semibold text-[#0F172A]">
                    Recent QA &amp; Admin Audit Log
                  </div>
                  <ul className="max-h-72 divide-y divide-[#E2E8F0] overflow-y-auto">
                    {auditLogs.map((log) => (
                      <li key={log.id} className="px-4 py-3 text-xs">
                        <div className="flex items-center justify-between text-[11px] text-[#64748B]">
                          <span className="font-mono text-[#0F766E]">
                            {log.category}
                          </span>
                          <span className="font-mono">{log.timestamp}</span>
                        </div>
                        <div className="mt-1 font-medium text-[#0F172A]">
                          {log.action}
                        </div>
                        <div className="mt-0.5 font-mono text-[11px] text-[#475569]">
                          {log.target}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: OPERATIONS INBOX */}
          {activeTab === 'operations' && (
            <div role="tabpanel" className="space-y-4">
              <div className="rounded-xl border border-[#E2E8F0] bg-white">
                <div className="border-b border-[#E2E8F0] px-5 py-3.5 text-xs font-semibold text-[#0F172A]">
                  Live Storefront Orders, B2B RFQs, HCP Requests &amp; Safety Reports
                </div>
                {operations.length === 0 ? (
                  <div className="p-8 text-center text-xs text-[#64748B]">
                    No operational submissions recorded yet.
                  </div>
                ) : (
                  <div className="divide-y divide-[#E2E8F0]">
                    {operations.map((rec) => (
                      <div
                        key={rec.id}
                        className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="font-mono font-semibold text-[#0F766E]">
                              {rec.id}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-medium text-[#0F172A]">
                              {rec.type}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono text-[#64748B]">
                              {rec.createdAt}
                            </span>
                            {typeof rec.valueInr === 'number' && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono font-semibold text-[#0F172A] tabular-nums">
                                  {formatCurrency(rec.valueInr)}
                                </span>
                              </>
                            )}
                          </div>
                          <div className="mt-1 text-sm font-semibold text-[#0F172A]">
                            {rec.party}
                          </div>
                          <div className="mt-0.5 text-xs text-[#475569]">
                            {rec.summary}
                          </div>
                        </div>

                        <div className="shrink-0">
                          <select
                            aria-label={`Update status for ${rec.id}`}
                            value={rec.status}
                            onChange={(e) =>
                              onUpdateOperationStatus(
                                rec.id,
                                e.target.value as OperationalRecord['status']
                              )
                            }
                            className="h-9 rounded-lg border border-[#CBD5E1] bg-white px-3 font-mono text-xs font-medium text-[#0F172A]"
                          >
                            <option value="Pending">Pending</option>
                            <option value="Approved">Approved</option>
                            <option value="Dispatched">Dispatched</option>
                            <option value="Resolved">Resolved</option>
                          </select>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: WEBSITE SETTINGS */}
          {activeTab === 'settings' && (
            <form
              role="tabpanel"
              onSubmit={handleSaveSettings}
              className="mx-auto max-w-3xl space-y-5 rounded-xl border border-[#E2E8F0] bg-white p-6"
            >
              <div>
                <h3 className="text-base font-semibold text-[#0F172A]">
                  Storefront Content, INR Logistics &amp; Hotline Settings
                </h3>
                <p className="mt-1 text-xs text-[#475569]">
                  Updates apply immediately across the live storefront and
                  persist locally in your browser.
                </p>
              </div>

              <div className="space-y-4 border-t border-[#E2E8F0] pt-4">
                <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-[#0F172A]">
                  <input
                    type="checkbox"
                    checked={settingsDraft.showAnnouncement}
                    onChange={(e) =>
                      setSettingsDraft({
                        ...settingsDraft,
                        showAnnouncement: e.target.checked,
                      })
                    }
                    className="h-4 w-4 accent-[#0F766E]"
                  />
                  <span>Display Slim Compliance / Shipping Announcement Banner at Top</span>
                </label>

                <div>
                  <label
                    htmlFor="adm-set-announce"
                    className="block text-xs font-medium text-[#0F172A]"
                  >
                    Announcement Banner Message
                  </label>
                  <input
                    id="adm-set-announce"
                    type="text"
                    value={settingsDraft.announcementText}
                    onChange={(e) =>
                      setSettingsDraft({
                        ...settingsDraft,
                        announcementText: e.target.value,
                      })
                    }
                    className="mt-1 h-10 w-full rounded-lg border border-[#CBD5E1] px-3 text-sm text-[#0F172A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="adm-set-hero"
                    className="block text-xs font-medium text-[#0F172A]"
                  >
                    Hero Editorial Headline
                  </label>
                  <input
                    id="adm-set-hero"
                    type="text"
                    value={settingsDraft.heroHeadline}
                    onChange={(e) =>
                      setSettingsDraft({
                        ...settingsDraft,
                        heroHeadline: e.target.value,
                      })
                    }
                    className="mt-1 h-10 w-full rounded-lg border border-[#CBD5E1] px-3 text-sm text-[#0F172A]"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="adm-set-free-ship"
                      className="block text-xs font-medium text-[#0F172A]"
                    >
                      Free Shipping Threshold (₹)
                    </label>
                    <input
                      id="adm-set-free-ship"
                      type="number"
                      min={0}
                      value={settingsDraft.freeShippingThreshold}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          freeShippingThreshold: Number(e.target.value) || 0,
                        })
                      }
                      className="mt-1 h-10 w-full rounded-lg border border-[#CBD5E1] px-3 font-mono text-sm tabular-nums"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="adm-set-std-ship"
                      className="block text-xs font-medium text-[#0F172A]"
                    >
                      Standard Shipping Fee (₹)
                    </label>
                    <input
                      id="adm-set-std-ship"
                      type="number"
                      min={0}
                      value={settingsDraft.standardShippingFee}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          standardShippingFee: Number(e.target.value) || 0,
                        })
                      }
                      className="mt-1 h-10 w-full rounded-lg border border-[#CBD5E1] px-3 font-mono text-sm tabular-nums"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="adm-set-cold-ship"
                      className="block text-xs font-medium text-[#0F172A]"
                    >
                      Cold-Chain Surcharge (₹)
                    </label>
                    <input
                      id="adm-set-cold-ship"
                      type="number"
                      min={0}
                      value={settingsDraft.coldChainSurcharge}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          coldChainSurcharge: Number(e.target.value) || 0,
                        })
                      }
                      className="mt-1 h-10 w-full rounded-lg border border-[#CBD5E1] px-3 font-mono text-sm tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="adm-set-phone"
                      className="block text-xs font-medium text-[#0F172A]"
                    >
                      Primary Phone / WhatsApp Number
                    </label>
                    <input
                      id="adm-set-phone"
                      type="text"
                      value={settingsDraft.hotlinePhone}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          hotlinePhone: e.target.value,
                        })
                      }
                      className="mt-1 h-10 w-full rounded-lg border border-[#CBD5E1] px-3 font-mono text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="adm-set-phone-secondary"
                      className="block text-xs font-medium text-[#0F172A]"
                    >
                      Alternate Phone Number
                    </label>
                    <input
                      id="adm-set-phone-secondary"
                      type="text"
                      value={settingsDraft.secondaryPhone}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          secondaryPhone: e.target.value,
                        })
                      }
                      className="mt-1 h-10 w-full rounded-lg border border-[#CBD5E1] px-3 font-mono text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="adm-set-email"
                      className="block text-xs font-medium text-[#0F172A]"
                    >
                      Primary Contact Email
                    </label>
                    <input
                      id="adm-set-email"
                      type="email"
                      value={settingsDraft.hotlineEmail}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          hotlineEmail: e.target.value,
                        })
                      }
                      className="mt-1 h-10 w-full rounded-lg border border-[#CBD5E1] px-3 font-mono text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="adm-set-reg-email"
                      className="block text-xs font-medium text-[#0F172A]"
                    >
                      Registered Corporate Email
                    </label>
                    <input
                      id="adm-set-reg-email"
                      type="email"
                      value={settingsDraft.registeredEmail}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          registeredEmail: e.target.value,
                        })
                      }
                      className="mt-1 h-10 w-full rounded-lg border border-[#CBD5E1] px-3 font-mono text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="adm-set-address"
                    className="block text-xs font-medium text-[#0F172A]"
                  >
                    Registered Headquarters Address
                  </label>
                  <input
                    id="adm-set-address"
                    type="text"
                    value={settingsDraft.officeAddress}
                    onChange={(e) =>
                      setSettingsDraft({
                        ...settingsDraft,
                        officeAddress: e.target.value,
                      })
                    }
                    className="mt-1 h-10 w-full rounded-lg border border-[#CBD5E1] px-3 text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="adm-set-hours"
                      className="block text-xs font-medium text-[#0F172A]"
                    >
                      Office Opening Timings
                    </label>
                    <input
                      id="adm-set-hours"
                      type="text"
                      value={settingsDraft.openingHours}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          openingHours: e.target.value,
                        })
                      }
                      className="mt-1 h-10 w-full rounded-lg border border-[#CBD5E1] px-3 text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="adm-set-cin"
                      className="block text-xs font-medium text-[#0F172A]"
                    >
                      Corporate CIN
                    </label>
                    <input
                      id="adm-set-cin"
                      type="text"
                      value={settingsDraft.cinNumber}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          cinNumber: e.target.value,
                        })
                      }
                      className="mt-1 h-10 w-full rounded-lg border border-[#CBD5E1] px-3 font-mono text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-4">
                <div>
                  {settingsSavedNotice && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" />
                      Website settings updated live
                    </span>
                  )}
                </div>
                <button
                  type="submit"
                  className="h-10 rounded-lg bg-[#0F766E] px-5 text-xs font-medium text-white hover:bg-[#115E59]"
                >
                  Save Website Settings
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

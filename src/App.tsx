import React, { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { MotionConfig } from 'motion/react';
import {
  BATCH_DATABASE,
  DEFAULT_SITE_SETTINGS,
  INITIAL_AUDIT_LOGS,
  INITIAL_OPERATIONAL_RECORDS,
  PRODUCTS,
} from './data/nutronisData';
import {
  AdminSiteSettings,
  AudienceMode,
  AuditLogEntry,
  BatchRecord,
  CartItem,
  CatalogFilterState,
  OperationalRecord,
  PincodeInfo,
  Product,
  QuoteItem,
  TherapeuticArea,
} from './types/pharma';
import {
  calculateCartTotals,
  filterProducts,
  lookupPincodeServiceability,
} from './utils/pharmaLogic';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HealthConditionsStrip } from './components/HealthConditionsStrip';
import { ProductCatalog } from './components/ProductCatalog';
import { BatchVerifier } from './components/BatchVerifier';
import { SciencePipelineSection } from './components/SciencePipelineSection';
import { PartnerHub, PartnerHubTab } from './components/PartnerHub';
import { ClinicalFaqSection } from './components/ClinicalFaqSection';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';

const ProductDetailModal = lazy(() =>
  import('./components/ProductDetailModal').then((m) => ({
    default: m.ProductDetailModal,
  }))
);
const CartRfqDrawer = lazy(() =>
  import('./components/CartRfqDrawer').then((m) => ({
    default: m.CartRfqDrawer,
  }))
);
const SearchModal = lazy(() =>
  import('./components/SearchModal').then((m) => ({
    default: m.SearchModal,
  }))
);
const PharmacovigilanceModal = lazy(() =>
  import('./components/PharmacovigilanceModal').then((m) => ({
    default: m.PharmacovigilanceModal,
  }))
);
const AdminPanelModal = lazy(() =>
  import('./components/AdminPanelModal').then((m) => ({
    default: m.AdminPanelModal,
  }))
);
const QuickRxUploadModal = lazy(() =>
  import('./components/QuickRxUploadModal').then((m) => ({
    default: m.QuickRxUploadModal,
  }))
);

const STORAGE_KEY = 'nutronis_admin_state_v3';

const DEFAULT_FILTERS: CatalogFilterState = {
  search: '',
  therapeuticArea: 'All',
  form: 'All',
  type: 'All',
};

interface PersistedAdminState {
  products: Product[];
  batches: Record<string, BatchRecord>;
  siteSettings: AdminSiteSettings;
  auditLogs: AuditLogEntry[];
  operations: OperationalRecord[];
}

function loadInitialState(): PersistedAdminState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        products: PRODUCTS,
        batches: BATCH_DATABASE,
        siteSettings: DEFAULT_SITE_SETTINGS,
        auditLogs: INITIAL_AUDIT_LOGS,
        operations: INITIAL_OPERATIONAL_RECORDS,
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedAdminState>;
    return {
      products:
        Array.isArray(parsed.products) && parsed.products.length > 0
          ? parsed.products
          : PRODUCTS,
      batches:
        parsed.batches && typeof parsed.batches === 'object'
          ? parsed.batches
          : BATCH_DATABASE,
      siteSettings: {
        ...DEFAULT_SITE_SETTINGS,
        ...(parsed.siteSettings ?? {}),
      },
      auditLogs: Array.isArray(parsed.auditLogs)
        ? parsed.auditLogs
        : INITIAL_AUDIT_LOGS,
      operations: Array.isArray(parsed.operations)
        ? parsed.operations
        : INITIAL_OPERATIONAL_RECORDS,
    };
  } catch {
    return {
      products: PRODUCTS,
      batches: BATCH_DATABASE,
      siteSettings: DEFAULT_SITE_SETTINGS,
      auditLogs: INITIAL_AUDIT_LOGS,
      operations: INITIAL_OPERATIONAL_RECORDS,
    };
  }
}

function formatAuditTimestamp(): string {
  const now = new Date();
  return `${now.toISOString().slice(0, 16).replace('T', ' ')} IST`;
}

export default function App() {
  const initial = useMemo(() => loadInitialState(), []);

  // Admin-managed live storefront state (persisted in localStorage)
  const [products, setProducts] = useState<Product[]>(initial.products);
  const [batches, setBatches] = useState<Record<string, BatchRecord>>(
    initial.batches
  );
  const [siteSettings, setSiteSettings] = useState<AdminSiteSettings>(
    initial.siteSettings
  );
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(
    initial.auditLogs
  );
  const [operations, setOperations] = useState<OperationalRecord[]>(
    initial.operations
  );

  // Storefront interactive UI state
  const [audienceMode, setAudienceMode] = useState<AudienceMode>('consumer');
  const [filters, setFilters] = useState<CatalogFilterState>(DEFAULT_FILTERS);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<'cart' | 'rfq'>('cart');

  const [searchOpen, setSearchOpen] = useState(false);
  const [quickRxOpen, setQuickRxOpen] = useState(false);
  const [pvOpen, setPvOpen] = useState(false);
  const [pvPrefillBatch, setPvPrefillBatch] = useState('');
  const [adminOpen, setAdminOpen] = useState(false);
  const [pincodeInfo, setPincodeInfo] = useState<PincodeInfo>(() =>
    lookupPincodeServiceability('799001')
  );

  const [partnerTab, setPartnerTab] = useState<PartnerHubTab>('hcp');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Persist admin-managed storefront state
  useEffect(() => {
    try {
      const payload: PersistedAdminState = {
        products,
        batches,
        siteSettings,
        auditLogs,
        operations,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
  }, [products, batches, siteSettings, auditLogs, operations]);

  const showToast = (msg: string) => setToastMessage(msg);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2800);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  // Global Cmd/Ctrl+K shortcut for instant search
  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  const appendAuditLog = (
    action: string,
    target: string,
    category: AuditLogEntry['category']
  ) => {
    setAuditLogs((prev) => [
      {
        id: `AUD-${Math.floor(1000 + Math.random() * 9000)}`,
        timestamp: formatAuditTimestamp(),
        action,
        target,
        category,
      },
      ...prev,
    ]);
  };

  const appendOperation = (
    type: OperationalRecord['type'],
    record: { id: string; party: string; summary: string; valueInr?: number }
  ) => {
    setOperations((prev) => [
      {
        ...record,
        type,
        status: 'Pending',
        createdAt: new Date().toISOString().slice(0, 10),
      },
      ...prev,
    ]);
  };

  const filteredProducts = useMemo(
    () => filterProducts(products, filters),
    [products, filters]
  );

  const featuredProducts = useMemo(() => {
    const picks = [
      products.find((p) => p.id === 'nutrocardia-q10') ?? products[0],
      products.find((p) => p.id === 'nutrostat-10') ?? products[1] ?? products[0],
      products.find((p) => p.id === 'neurovibe-mag-t') ?? products[2] ?? products[0],
    ].filter(Boolean);
    return picks.length > 0 ? picks : PRODUCTS.slice(0, 3);
  }, [products]);

  const cartTotals = useMemo(
    () => calculateCartTotals(cartItems, siteSettings),
    [cartItems, siteSettings]
  );

  // Cart & Quote Handlers
  const handleAddToCart = (
    product: Product,
    quantity = 1,
    prescriptionFileName?: string
  ) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? {
                ...item,
                quantity: item.quantity + quantity,
                prescriptionFileName:
                  prescriptionFileName ?? item.prescriptionFileName,
              }
            : item
        );
      }
      return [...prev, { product, quantity, prescriptionFileName }];
    });
    showToast(`Added ${product.name} (${quantity}) to Direct Order Cart`);
  };

  const handleAddToQuote = (product: Product, quantity?: number) => {
    const qty = quantity ?? product.b2bMoq;
    setQuoteItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { product, quantity: qty }];
    });
    showToast(`Added ${product.name} (${qty} units) to B2B Wholesale Quote`);
  };

  const handleUpdateCartQty = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleAttachCartPrescription = (productId: string, filename: string) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? { ...item, prescriptionFileName: filename }
          : item
      )
    );
  };

  const handleUpdateQuoteQty = (productId: string, nextQty: number) => {
    setQuoteItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity: nextQty } : item
      )
    );
  };

  const handleRemoveQuoteItem = (productId: string) => {
    setQuoteItems((prev) =>
      prev.filter((item) => item.product.id !== productId)
    );
  };

  // Admin Handlers
  const handleAdminSaveProduct = (product: Product, isNew: boolean) => {
    setProducts((prev) =>
      isNew
        ? [product, ...prev]
        : prev.map((p) => (p.id === product.id ? product : p))
    );
    // Automatically keep Batch Registry in sync for new formulations
    setBatches((prev) => {
      if (prev[product.coa.batchCode]) return prev;
      return {
        ...prev,
        [product.coa.batchCode]: {
          batchNumber: product.coa.batchCode,
          productId: product.id,
          productName: `${product.name} (${product.packSize})`,
          molecule: product.molecule,
          mfgDate: product.coa.releaseDate,
          expDate: '2029-11-30',
          purityScore: product.coa.assayPurity,
          gmpFacilityCode: product.coa.gmpFacility.split(' ')[0] || 'WHO-GMP-IN-04',
          testingLab: 'Nutronis Central Analytical Lab · NABL ISO 17025',
          coldChainVerified: product.coldChain,
          status: 'Verified',
        },
      };
    });
    appendAuditLog(
      isNew ? 'Listed new formulation to live catalog' : 'Updated formulation specifications & INR pricing',
      `${product.name} (${product.sku})`,
      'Product'
    );
    showToast(
      isNew
        ? `Published ${product.name} to live catalog`
        : `Saved updates for ${product.name}`
    );
  };

  const handleAdminDeleteProduct = (productId: string) => {
    const target = products.find((p) => p.id === productId);
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    setCartItems((prev) => prev.filter((c) => c.product.id !== productId));
    setQuoteItems((prev) => prev.filter((q) => q.product.id !== productId));
    if (target) {
      appendAuditLog(
        'Removed formulation from catalog',
        `${target.name} (${target.sku})`,
        'Product'
      );
      showToast(`Removed ${target.name} from catalog`);
    }
  };

  const handleAdminToggleStock = (productId: string) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p;
        const nextStock = !p.inStock;
        appendAuditLog(
          nextStock ? 'Marked formulation In Stock' : 'Marked formulation Out of Stock',
          `${p.name} (${p.sku})`,
          'Product'
        );
        return { ...p, inStock: nextStock };
      })
    );
  };

  const handleAdminToggleAudit = (productId: string) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p;
        const nextAudited = p.audited === false ? true : false;
        appendAuditLog(
          nextAudited ? 'Passed QA Compliance Audit' : 'Flagged for QA Re-Audit',
          `${p.name} (${p.sku})`,
          'Product'
        );
        return {
          ...p,
          audited: nextAudited,
          lastAuditedAt: new Date().toISOString().slice(0, 10),
        };
      })
    );
  };

  const handleAdminSaveBatch = (batch: BatchRecord) => {
    setBatches((prev) => ({ ...prev, [batch.batchNumber]: batch }));
    appendAuditLog(
      'Released new WHO-GMP batch record',
      `${batch.batchNumber} · ${batch.productName}`,
      'Batch'
    );
    showToast(`Batch ${batch.batchNumber} registered and verifiable`);
  };

  const handleAdminUpdateBatchStatus = (
    batchNumber: string,
    status: BatchRecord['status']
  ) => {
    setBatches((prev) => {
      const existing = prev[batchNumber];
      if (!existing) return prev;
      return { ...prev, [batchNumber]: { ...existing, status } };
    });
    appendAuditLog(
      `Changed batch status to ${status}`,
      batchNumber,
      'Batch'
    );
  };

  const handleAdminUpdateOperationStatus = (
    id: string,
    status: OperationalRecord['status']
  ) => {
    setOperations((prev) =>
      prev.map((op) => (op.id === id ? { ...op, status } : op))
    );
    appendAuditLog(`Updated operational ticket to ${status}`, id, 'Operations');
  };

  const handleAdminUpdateSettings = (nextSettings: AdminSiteSettings) => {
    setSiteSettings(nextSettings);
    appendAuditLog(
      'Updated live storefront settings & INR logistics rules',
      'Website Configuration',
      'Settings'
    );
  };

  const handleAdminResetDefaults = () => {
    setProducts(PRODUCTS);
    setBatches(BATCH_DATABASE);
    setSiteSettings(DEFAULT_SITE_SETTINGS);
    setAuditLogs(INITIAL_AUDIT_LOGS);
    setOperations(INITIAL_OPERATIONAL_RECORDS);
    window.localStorage.removeItem(STORAGE_KEY);
    showToast('Restored default Nutronis catalog and settings');
  };

  const handleOpenDrawer = (tab?: 'cart' | 'rfq') => {
    setDrawerTab(tab ?? (audienceMode === 'b2b' ? 'rfq' : 'cart'));
    setDrawerOpen(true);
  };

  const handleExploreFormulations = () => {
    document
      .getElementById('formulations')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleJumpToVerifyBatch = () => {
    document
      .getElementById('verify-batch')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenBulkOrder = () => {
    setAudienceMode('b2b');
    setDrawerTab('rfq');
    setDrawerOpen(true);
  };

  const handleFilterByArea = (area: TherapeuticArea) => {
    setFilters({ ...DEFAULT_FILTERS, therapeuticArea: area });
  };

  return (
    <MotionConfig reducedMotion="user">
    <div id="top" className="min-h-screen overflow-x-clip bg-[#F6F8F7] text-[#0B1716]">
      {/* Optional Slim Admin-Controlled Announcement Banner */}
      {siteSettings.showAnnouncement && siteSettings.announcementText.trim() && (
        <div
          data-testid="site-announcement-banner"
          className="border-b border-[#0B6B63]/20 bg-[#072E2B] px-4 py-2 text-center text-xs font-medium tracking-[0.01em] text-[#E6F4F1]"
        >
          {siteSettings.announcementText}
        </div>
      )}

      <Header
        products={products}
        audienceMode={audienceMode}
        onAudienceModeChange={setAudienceMode}
        pincodeInfo={pincodeInfo}
        onPincodeChange={(next) => {
          setPincodeInfo(next);
          showToast(`Delivery updated to ${next.city} (${next.pincode}) · ${next.etaLabel}`);
        }}
        onSelectProduct={setSelectedProduct}
        onQuickCategorySelect={(area) =>
          setFilters({ ...DEFAULT_FILTERS, therapeuticArea: area })
        }
        onOpenSearch={() => setSearchOpen(true)}
        onOpenDrawer={handleOpenDrawer}
        onOpenPharmacovigilance={() => {
          setPvPrefillBatch('');
          setPvOpen(true);
        }}
        onOpenAdmin={() => setAdminOpen(true)}
        onSelectHcpNav={() => setPartnerTab('hcp')}
        onSelectB2bNav={() => setPartnerTab('distributor')}
        cartCount={cartTotals.itemCount}
        quoteLineCount={quoteItems.length}
        hotlinePhone={siteSettings.hotlinePhone}
      />

      <main>
        <HeroSection
          audienceMode={audienceMode}
          onAudienceModeChange={setAudienceMode}
          pincodeInfo={pincodeInfo}
          heroHeadline={siteSettings.heroHeadline}
          featuredProducts={featuredProducts}
          onExploreFormulations={handleExploreFormulations}
          onOpenQuickRx={() => setQuickRxOpen(true)}
          onOpenBulkOrder={handleOpenBulkOrder}
          onJumpToVerifyBatch={handleJumpToVerifyBatch}
          onJumpToHcp={() => {
            setPartnerTab('hcp');
            document
              .getElementById('partner-hub')
              ?.scrollIntoView({ behavior: 'smooth' });
          }}
          onInspectProduct={setSelectedProduct}
        />

        <HealthConditionsStrip
          products={products}
          activeArea={filters.therapeuticArea}
          onSelectArea={(area) =>
            setFilters({ ...DEFAULT_FILTERS, therapeuticArea: area })
          }
          onOpenB2bDrawer={handleOpenBulkOrder}
        />

        <ProductCatalog
          products={filteredProducts}
          totalCatalogCount={products.length}
          audienceMode={audienceMode}
          pincodeInfo={pincodeInfo}
          cartItems={cartItems}
          filters={filters}
          onFilterChange={setFilters}
          onResetFilters={() => setFilters(DEFAULT_FILTERS)}
          onSelectProduct={setSelectedProduct}
          onQuickAddToCart={(product) => handleAddToCart(product, 1)}
          onUpdateCartQty={handleUpdateCartQty}
          onQuickAddToQuote={(product) => handleAddToQuote(product)}
        />

        <BatchVerifier
          batchDatabase={batches}
          onReportSuspiciousBatch={(code) => {
            setPvPrefillBatch(code);
            setPvOpen(true);
          }}
        />

        <SciencePipelineSection />

        <PartnerHub
          products={products}
          activeTab={partnerTab}
          onTabChange={setPartnerTab}
          onOpenB2bDrawer={() => handleOpenDrawer('rfq')}
          onHcpSubmitted={(rec) => appendOperation('HCP Sample', rec)}
          onDistributorSubmitted={(rec) => appendOperation('Distributor', rec)}
        />

        <ClinicalFaqSection
          onOpenB2bDrawer={() => handleOpenDrawer('rfq')}
          onJumpToVerifyBatch={handleJumpToVerifyBatch}
        />
      </main>

      <Footer
        siteSettings={siteSettings}
        onFilterByArea={handleFilterByArea}
        onOpenPharmacovigilance={() => {
          setPvPrefillBatch('');
          setPvOpen(true);
        }}
        onOpenB2bDrawer={() => handleOpenDrawer('rfq')}
        onOpenPartnerTab={(tab) => setPartnerTab(tab)}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      {/* Code-Split Interactive Modals & Slide-Over Drawer */}
      <Suspense fallback={null}>
        {selectedProduct && (
          <ProductDetailModal
            product={selectedProduct}
            audienceMode={audienceMode}
            onClose={() => setSelectedProduct(null)}
            onAddToCart={handleAddToCart}
            onAddToQuote={handleAddToQuote}
          />
        )}

        {drawerOpen && (
          <CartRfqDrawer
            open={drawerOpen}
            activeTab={drawerTab}
            onTabChange={setDrawerTab}
            onClose={() => setDrawerOpen(false)}
            siteSettings={siteSettings}
            cartItems={cartItems}
            quoteItems={quoteItems}
            onUpdateCartQty={handleUpdateCartQty}
            onRemoveCartItem={handleRemoveCartItem}
            onAttachCartPrescription={handleAttachCartPrescription}
            onClearCart={() => setCartItems([])}
            onUpdateQuoteQty={handleUpdateQuoteQty}
            onRemoveQuoteItem={handleRemoveQuoteItem}
            onClearQuote={() => setQuoteItems([])}
            onOrderSubmitted={(rec) => appendOperation('Direct Order', rec)}
            onRfqSubmitted={(rec) => appendOperation('B2B RFQ', rec)}
          />
        )}

        {searchOpen && (
          <SearchModal
            open={searchOpen}
            products={products}
            audienceMode={audienceMode}
            onClose={() => setSearchOpen(false)}
            onSelectProduct={setSelectedProduct}
          />
        )}

        {quickRxOpen && (
          <QuickRxUploadModal
            open={quickRxOpen}
            pincodeInfo={pincodeInfo}
            onClose={() => setQuickRxOpen(false)}
            onSubmitted={(rec) => {
              appendOperation('Direct Order', rec);
              showToast(`Prescription ${rec.id} sent to Nutronis clinical pharmacist`);
            }}
          />
        )}

        {pvOpen && (
          <PharmacovigilanceModal
            open={pvOpen}
            products={products}
            initialBatchCode={pvPrefillBatch}
            onClose={() => setPvOpen(false)}
            onReportSubmitted={(rec) => appendOperation('Pharmacovigilance', rec)}
          />
        )}

        {adminOpen && (
          <AdminPanelModal
            open={adminOpen}
            onClose={() => setAdminOpen(false)}
            products={products}
            batches={batches}
            siteSettings={siteSettings}
            auditLogs={auditLogs}
            operations={operations}
            onSaveProduct={handleAdminSaveProduct}
            onDeleteProduct={handleAdminDeleteProduct}
            onToggleProductStock={handleAdminToggleStock}
            onToggleProductAudit={handleAdminToggleAudit}
            onSaveBatch={handleAdminSaveBatch}
            onUpdateBatchStatus={handleAdminUpdateBatchStatus}
            onUpdateOperationStatus={handleAdminUpdateOperationStatus}
            onUpdateSiteSettings={handleAdminUpdateSettings}
            onResetAllData={handleAdminResetDefaults}
          />
        )}
      </Suspense>

      {/* Fixed Mobile App Thumb-Zone Bottom Bar (lg:hidden) */}
      <MobileBottomNav
        audienceMode={audienceMode}
        cartCount={cartTotals.itemCount}
        quoteLineCount={quoteItems.length}
        onOpenQuickRx={() => setQuickRxOpen(true)}
        onOpenDrawer={handleOpenDrawer}
      />

      {/* Live Action Confirmation Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-20 left-4 z-50 flex items-center justify-between gap-2.5 rounded-xl border border-[#14B8A6]/35 bg-[#041A19]/95 px-4 py-3 text-xs font-medium text-white shadow-[0_18px_36px_-12px_rgba(4,26,25,0.65)] backdrop-blur-md sm:left-auto sm:right-5 lg:bottom-5"
        >
          <span className="flex items-center gap-2.5">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#7DD3C0]" aria-hidden="true" />
            <span>{toastMessage}</span>
          </span>
          <button
            type="button"
            onClick={() => handleOpenDrawer(audienceMode === 'b2b' ? 'rfq' : 'cart')}
            className="ml-2 shrink-0 font-mono text-[#D9B36C] underline"
          >
            View
          </button>
        </div>
      )}
    </div>
    </MotionConfig>
  );
}

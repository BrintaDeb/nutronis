import React from 'react';
import {
  Clock,
  Minus,
  Plus,
  RotateCcw,
  Snowflake,
} from 'lucide-react';
import { motion, type Variants } from 'motion/react';
import { DOSAGE_FORMS, THERAPEUTIC_AREAS } from '../data/nutronisData';
import {
  AudienceMode,
  CartItem,
  CatalogFilterState,
  DosageForm,
  PincodeInfo,
  Product,
  ProductType,
  TherapeuticArea,
} from '../types/pharma';
import { computeDiscountPercent, formatCurrency } from '../utils/pharmaLogic';
import { PackagingVisual } from './PackagingVisual';
import { ScrollReveal, SWISS_EASE } from './ScrollReveal';

interface ProductCatalogProps {
  products: Product[];
  totalCatalogCount: number;
  audienceMode: AudienceMode;
  pincodeInfo: PincodeInfo;
  cartItems: CartItem[];
  filters: CatalogFilterState;
  onFilterChange: (next: CatalogFilterState) => void;
  onResetFilters: () => void;
  onSelectProduct: (product: Product) => void;
  onQuickAddToCart: (product: Product) => void;
  onUpdateCartQty: (productId: string, delta: number) => void;
  onQuickAddToQuote: (product: Product) => void;
}

const catalogGridVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.075,
      delayChildren: 0.04,
    },
  },
};

const catalogCardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 26,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.48,
      ease: SWISS_EASE,
    },
  },
};

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  totalCatalogCount,
  audienceMode,
  pincodeInfo,
  cartItems,
  filters,
  onFilterChange,
  onResetFilters,
  onSelectProduct,
  onQuickAddToCart,
  onUpdateCartQty,
  onQuickAddToQuote,
}) => {
  const hasActiveFilters =
    filters.therapeuticArea !== 'All' ||
    filters.form !== 'All' ||
    filters.type !== 'All' ||
    filters.search.trim().length > 0;

  const setType = (type: ProductType | 'All') =>
    onFilterChange({ ...filters, type });

  const setArea = (therapeuticArea: TherapeuticArea | 'All') =>
    onFilterChange({ ...filters, therapeuticArea });

  const setForm = (form: DosageForm | 'All') =>
    onFilterChange({ ...filters, form });

  const handleCardPointerMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--gx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--gy', `${e.clientY - rect.top}px`);
  };

  const getCartQty = (productId: string) =>
    cartItems.find((item) => item.product.id === productId)?.quantity ?? 0;

  return (
    <section
      id="formulations"
      className="biotech-ambient-canvas scroll-mt-20 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Architectural Pharmacy Shelf Header */}
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="editorial-kicker">
                <span className="editorial-kicker-index">02</span>
                <span aria-hidden="true">·</span>
                <span>
                  {audienceMode === 'b2b'
                    ? 'Institutional Rate Card · GST Ready'
                    : `Delivering to ${pincodeInfo.city} (${pincodeInfo.pincode})`}
                </span>
              </p>
              <h2 className="font-display mt-2 text-3xl font-medium tracking-[-0.02em] text-[#0B1716] sm:text-4xl">
                {filters.therapeuticArea === 'All'
                  ? 'Medicines & Clinical Wellness'
                  : `${filters.therapeuticArea} Formulations`}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* OTC / Rx Architectural Segmented Control */}
              <div
                role="group"
                aria-label="Filter by regulatory type"
                className="inline-flex items-center rounded-lg border border-[#DCE5E2] bg-[#EEF3F1] p-1"
              >
                {(['All', 'OTC', 'Rx'] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setType(option)}
                    aria-pressed={filters.type === option}
                    className={`whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-medium transition-all ${
                      filters.type === option
                        ? 'bg-[#0B6B63] text-white shadow-xs'
                        : 'text-[#455755] hover:text-[#0B1716]'
                    }`}
                  >
                    {option === 'All' ? 'All' : option}
                  </button>
                ))}
              </div>

              {/* Dosage Form Select */}
              <label className="flex items-center">
                <span className="sr-only">Dosage Form</span>
                <select
                  aria-label="Filter by dosage form"
                  value={filters.form}
                  onChange={(e) => setForm(e.target.value as DosageForm | 'All')}
                  className="h-9 rounded-lg border border-[#DCE5E2] bg-white px-3.5 text-xs font-medium text-[#0B1716] focus:border-[#0B6B63]"
                >
                  <option value="All">All Forms</option>
                  {DOSAGE_FORMS.map((form) => (
                    <option key={form} value={form}>
                      {form}
                    </option>
                  ))}
                </select>
              </label>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="glass-hover-subtle inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#DCE5E2] bg-white px-3.5 text-xs font-medium text-[#455755] hover:text-[#0B6B63]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {/* 1-Click Architectural Therapeutic Category Strip (Swipeable on Phone) */}
          <div
            role="group"
            aria-label="Filter by therapeutic area"
            className="-mx-3.5 mt-5 flex items-center gap-1.5 overflow-x-auto border-b border-[#DCE5E2] px-3.5 pb-3 no-scrollbar sm:mx-0 sm:mt-6 sm:px-0 sm:pb-3.5"
          >
            {(['All', ...THERAPEUTIC_AREAS] as const).map((area) => {
              const active = filters.therapeuticArea === area;
              return (
                <button
                  key={area}
                  type="button"
                  onClick={() => setArea(area)}
                  aria-pressed={active}
                  className={`min-h-[36px] whitespace-nowrap shrink-0 rounded-xl px-3.5 text-xs font-semibold transition-all ${
                    active
                      ? 'bg-[#072E2B] text-white shadow-xs'
                      : 'bg-white/75 text-[#455755] hover:bg-white hover:text-[#0B6B63]'
                  }`}
                >
                  {area === 'All' ? `All (${totalCatalogCount})` : area}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Pharmacy Merchandising Grid (2-col Native App Grid on Phone -> 3-col lg -> 4-col xl) */}
        {products.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[#DCE5E2] bg-white p-10 text-center sm:mt-10 sm:p-14">
            <p className="font-display text-lg font-medium text-[#0B1716]">
              No medicines match these filters.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="btn-glass-sheen mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0B6B63] px-5 text-xs font-semibold text-white hover:bg-[#08544E]"
            >
              Show All Formulations
            </button>
          </div>
        ) : (
          <motion.div
            key={`${filters.therapeuticArea}-${filters.form}-${filters.type}-${filters.search.trim().toLowerCase()}`}
            data-testid="catalog-stagger-grid"
            variants={catalogGridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4"
          >
            {products.map((product) => {
              const isRx = product.type === 'Rx';
              const qtyInCart = getCartQty(product.id);
              const discountPct = computeDiscountPercent(product.price, product.mrp);
              const eta = product.coldChain
                ? 'Cold-Chain 24h'
                : pincodeInfo.expressAvailable
                  ? product.deliveryEta ?? 'Express 2 hrs'
                  : '24–48 hrs';

              return (
                <motion.article
                  key={product.id}
                  data-testid={`product-card-${product.id}`}
                  variants={catalogCardVariants}
                  onMouseMove={handleCardPointerMove}
                  className="glass-hover-card group flex flex-col overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="w-full text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
                    aria-label={`View clinical details for ${product.name}`}
                  >
                    <PackagingVisual product={product} />
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-3 sm:p-4">
                    <div>
                      <div className="flex items-center justify-between gap-1.5 text-[10px] text-[#617370] sm:text-[11px]">
                        <span className="truncate">{product.packSize}</span>
                        {product.coldChain ? (
                          <span className="inline-flex shrink-0 items-center gap-0.5 font-mono text-[9px] font-semibold text-[#0B6B63] sm:text-[10px]">
                            <Snowflake className="h-2.5 w-2.5 sm:h-3 sm:w-3" aria-hidden="true" />
                            2–8°C
                          </span>
                        ) : (
                          <span className="hidden shrink-0 items-center gap-1 text-[10px] text-[#0B6B63] sm:inline-flex">
                            <Clock className="h-3 w-3" aria-hidden="true" />
                            {eta}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-1.5 text-[13px] font-semibold leading-snug text-[#0B1716] sm:mt-2 sm:text-[15px]">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="line-clamp-1 text-left transition-colors hover:text-[#0B6B63]"
                        >
                          {product.name}
                        </button>
                      </h3>

                      <p className="mt-0.5 truncate text-[10px] text-[#617370] sm:mt-1 sm:text-[11px]">
                        {product.molecule}
                      </p>
                    </div>

                    {/* Signature Pharmacy Price Lockup + Touch-Ergonomic Inline ADD / Stepper */}
                    <div className="mt-3 flex flex-col gap-2.5 border-t border-[#DCE5E2]/80 pt-3 sm:mt-4 sm:flex-row sm:items-end sm:justify-between sm:gap-2 sm:pt-3.5">
                      <div className="font-mono tabular-nums">
                        {audienceMode === 'b2b' ? (
                          <>
                            <div className="text-[14px] font-semibold text-[#0B1716] sm:text-[15px]">
                              {formatCurrency(product.b2bUnitPrice)}
                              <span className="text-[10px] font-normal text-[#617370]">
                                /u
                              </span>
                            </div>
                            <div className="text-[10px] font-medium text-[#0B6B63]">
                              MOQ {product.b2bMoq}
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="flex items-baseline gap-1.5">
                              <span className="text-[14px] font-semibold text-[#0B1716] sm:text-[15px]">
                                {formatCurrency(product.price)}
                              </span>
                              {product.mrp && product.mrp > product.price && (
                                <span className="text-[10px] text-[#8FA19D] line-through sm:text-[11px]">
                                  {formatCurrency(product.mrp)}
                                </span>
                              )}
                            </div>
                            {discountPct > 0 && (
                              <div className="text-[10px] font-semibold text-[#0B6B63]">
                                Save {discountPct}%
                              </div>
                            )}
                          </>
                        )}
                      </div>

                      {audienceMode === 'b2b' ? (
                        <button
                          type="button"
                          disabled={!product.inStock}
                          onClick={() => onQuickAddToQuote(product)}
                          className="btn-glass-sheen inline-flex h-10 w-full items-center justify-center gap-1 rounded-xl bg-gradient-to-r from-[#0B6B63] to-[#08544E] px-3 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-300 sm:h-9 sm:w-auto sm:rounded-lg sm:px-3.5 whitespace-nowrap"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>Quote</span>
                        </button>
                      ) : isRx ? (
                        <button
                          type="button"
                          disabled={!product.inStock}
                          onClick={() => onSelectProduct(product)}
                          className="btn-glass-sheen inline-flex h-10 w-full items-center justify-center rounded-xl bg-[#072E2B] px-3 text-xs font-semibold text-white hover:bg-[#0B6B63] disabled:cursor-not-allowed disabled:bg-slate-300 sm:h-9 sm:w-auto sm:rounded-lg sm:px-3.5 whitespace-nowrap"
                        >
                          Upload Rx
                        </button>
                      ) : qtyInCart > 0 ? (
                        <div
                          data-testid={`stepper-${product.id}`}
                          className="inline-flex h-10 w-full items-center justify-between overflow-hidden rounded-xl border border-[#0B6B63] bg-[#ECF7F5] sm:h-9 sm:w-auto sm:rounded-lg"
                        >
                          <button
                            type="button"
                            onClick={() => onUpdateCartQty(product.id, -1)}
                            aria-label={`Decrease ${product.name} quantity`}
                            className="inline-flex h-full w-10 items-center justify-center text-[#0B6B63] transition-colors hover:bg-[#0B6B63] hover:text-white sm:w-8"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[24px] text-center font-mono text-xs font-semibold text-[#0B1716] tabular-nums">
                            {qtyInCart}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateCartQty(product.id, 1)}
                            aria-label={`Increase ${product.name} quantity`}
                            className="inline-flex h-full w-10 items-center justify-center text-[#0B6B63] transition-colors hover:bg-[#0B6B63] hover:text-white sm:w-8"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled={!product.inStock}
                          onClick={() => onQuickAddToCart(product)}
                          aria-label={`Add ${product.name} to cart`}
                          className="btn-glass-sheen inline-flex h-10 w-full items-center justify-center gap-1 rounded-xl bg-gradient-to-r from-[#0B6B63] to-[#08544E] px-4 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-300 sm:h-9 sm:w-auto sm:rounded-lg whitespace-nowrap"
                        >
                          <span>{product.inStock ? 'ADD' : 'Out'}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        )}
      </div>
    </section>
  );
};

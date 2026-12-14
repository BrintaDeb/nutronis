import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { motion } from 'motion/react';
import { AudienceMode, Product } from '../types/pharma';
import { filterProducts, formatCurrency } from '../utils/pharmaLogic';

interface SearchModalProps {
  open: boolean;
  products: Product[];
  audienceMode: AudienceMode;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

const SUGGESTED_QUERIES = [
  'Ubiquinol',
  'Rosuvastatin',
  'Magnesium',
  'Neuropathy',
  'Cold-Chain',
  'Vitamin D3',
];

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  products,
  audienceMode,
  onClose,
  onSelectProduct,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const matches = filterProducts(products, {
    search: query,
    therapeuticArea: 'All',
    form: 'All',
    type: 'All',
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.16 }}
      role="dialog"
      aria-modal="true"
      aria-label="Global formulation search"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#041A19]/60 px-3 pt-10 backdrop-blur-md sm:px-4 sm:pt-20"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: -16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white shadow-[0_32px_72px_-20px_rgba(4,26,25,0.6)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Row */}
        <div className="flex items-center gap-3 border-b border-[#DCE5E2] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[#0B6B63]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search medicines, active salts, SKU, or condition..."
            aria-label="Search formulations"
            className="flex-1 bg-transparent text-sm text-[#0B1716] placeholder:text-[#617370] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCE5E2] bg-[#F6F8F7] text-[#455755] hover:bg-[#ECF7F5] hover:text-[#0B1716] active:scale-95"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Quick Query Suggestions */}
        {query.trim().length === 0 && (
          <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3">
            <div className="text-[11px] font-medium text-[#64748B]">
              Common Molecules &amp; Indications
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {SUGGESTED_QUERIES.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1 text-xs text-[#475569] transition-colors hover:border-[#0F766E] hover:text-[#0F766E]"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        <div className="max-h-96 overflow-y-auto divide-y divide-[#E2E8F0]">
          {matches.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#475569]">
              No formulations found matching &ldquo;{query}&rdquo;.
            </div>
          ) : (
            matches.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => {
                  onSelectProduct(product);
                  onClose();
                }}
                className="flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors hover:bg-[#F8FAFC]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-[#0F172A]">
                      {product.name}
                    </span>
                    <span
                      className={`font-mono text-[11px] font-medium ${
                        product.type === 'Rx'
                          ? 'text-amber-700'
                          : 'text-emerald-700'
                      }`}
                    >
                      {product.type}
                    </span>
                    <span className="text-xs text-[#64748B]">
                      · {product.therapeuticArea}
                    </span>
                  </div>
                  <div className="mt-0.5 truncate font-mono text-xs text-[#475569]">
                    {product.molecule}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <span className="font-mono text-xs font-semibold text-[#0F172A] tabular-nums">
                    {audienceMode === 'b2b'
                      ? `${formatCurrency(product.b2bUnitPrice)}/u`
                      : formatCurrency(product.price)}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#94A3B8]" />
                </div>
              </button>
            ))
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

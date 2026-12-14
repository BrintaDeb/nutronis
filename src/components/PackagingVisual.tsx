import React from 'react';
import { Product } from '../types/pharma';
import { computeDiscountPercent } from '../utils/pharmaLogic';

interface PackagingVisualProps {
  product: Product;
  compact?: boolean;
  dense?: boolean;
}

const AREA_WASH: Record<string, string> = {
  Cardiology: 'from-[#ECF7F5]/85 via-[#F6F8F7] to-[#FFFFFF]',
  'Neuro-Wellness': 'from-[#EEF3F1] via-[#F6F8F7] to-[#ECF7F5]/50',
  Immunity: 'from-[#ECF7F5]/70 via-[#FFFFFF] to-[#EEF3F1]/70',
  Dermatology: 'from-[#F6F8F7] via-[#FFFFFF] to-[#ECF7F5]/65',
  Orthopedics: 'from-[#EEF3F1]/80 via-[#FFFFFF] to-[#F6F8F7]',
  'Metabolic Health': 'from-[#ECF7F5]/75 via-[#F6F8F7] to-[#EEF3F1]/60',
};

export const PackagingVisual: React.FC<PackagingVisualProps> = ({
  product,
  compact = false,
  dense = false,
}) => {
  const isRx = product.type === 'Rx';
  const discount = computeDiscountPercent(product.price, product.mrp);
  const wash = AREA_WASH[product.therapeuticArea] ?? 'from-[#F6F8F7] to-[#FFFFFF]';

  return (
    <div
      className={`clinical-grid-backdrop relative flex w-full items-center justify-center overflow-hidden border-b border-[#DCE5E2]/85 bg-gradient-to-br ${wash} ${
        dense
          ? 'h-[92px] p-1.5 sm:h-48 sm:p-5'
          : compact
            ? 'h-32 p-2.5 sm:h-40 sm:p-4'
            : 'h-32 p-2.5 sm:h-48 sm:p-5'
      }`}
    >
      {/* Top quiet merchandising metadata (unboxed text, zero pill clutter) */}
      <div
        className={`absolute z-20 flex items-center justify-between font-mono tabular-nums ${
          dense
            ? 'top-1.5 right-1.5 left-1.5 text-[9px] sm:top-3 sm:right-3.5 sm:left-3.5 sm:text-[11px]'
            : 'top-2 right-2.5 left-2.5 text-[10px] sm:top-3 sm:right-3.5 sm:left-3.5 sm:text-[11px]'
        }`}
      >
        {discount > 0 ? (
          <span className="font-semibold text-[#0B6B63]">−{discount}%</span>
        ) : (
          <span />
        )}
        <span
          className={`font-medium ${
            isRx ? 'text-amber-800' : 'text-[#617370]'
          }`}
        >
          {isRx ? 'Rx' : dense ? 'OTC' : product.form}
        </span>
      </div>

      {/* Calibrated clinical plinth shadow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute rounded-full bg-[#072E2B]/[0.1] blur-md transition-transform duration-300 group-hover:scale-110 ${
          dense
            ? 'bottom-2 h-2 w-20 sm:bottom-5 sm:h-3.5 sm:w-44'
            : 'bottom-3 h-2.5 w-28 sm:bottom-5 sm:h-3.5 sm:w-44'
        }`}
      />

      {/* Form-Specific Sculptural Pharmacy Visual */}
      <div
        className={`relative z-10 flex origin-bottom items-end justify-center transition-transform duration-200 ease-out group-hover:-translate-y-1 ${
          dense
            ? 'mt-3.5 scale-[0.58] gap-0 sm:mt-3 sm:scale-100 sm:gap-3'
            : 'mt-3 scale-[0.7] gap-2 sm:scale-100 sm:gap-3'
        }`}
      >
        {/* Secondary Vessel Silhouette by Dosage Form */}
        {product.form === 'Tablets' && (
          <svg
            width="44"
            height="72"
            viewBox="0 0 44 72"
            fill="none"
            aria-hidden="true"
            className={dense ? 'hidden shrink-0 sm:block' : 'shrink-0'}
          >
            <rect x="2" y="4" width="40" height="64" rx="5" fill="#EEF3F1" stroke="#C5D2CE" strokeWidth="1.2" />
            <circle cx="14" cy="18" r="5" fill="#FFFFFF" stroke="#8FA19D" strokeWidth="1.1" />
            <circle cx="30" cy="18" r="5" fill="#FFFFFF" stroke="#8FA19D" strokeWidth="1.1" />
            <circle cx="14" cy="36" r="5" fill="#FFFFFF" stroke="#8FA19D" strokeWidth="1.1" />
            <circle cx="30" cy="36" r="5" fill="#FFFFFF" stroke="#8FA19D" strokeWidth="1.1" />
            <circle cx="14" cy="54" r="5" fill="#FFFFFF" stroke="#8FA19D" strokeWidth="1.1" />
            <circle cx="30" cy="54" r="5" fill="#FFFFFF" stroke="#8FA19D" strokeWidth="1.1" />
          </svg>
        )}

        {product.form === 'Softgels' && (
          <svg
            width="42"
            height="78"
            viewBox="0 0 42 78"
            fill="none"
            aria-hidden="true"
            className={dense ? 'hidden shrink-0 sm:block' : 'shrink-0'}
          >
            <rect x="11" y="2" width="20" height="10" rx="2" fill="#0B1716" />
            <rect x="13" y="12" width="16" height="6" fill="#C5D2CE" />
            <rect x="4" y="18" width="34" height="58" rx="8" fill="#8C4312" fillOpacity="0.9" />
            <rect x="8" y="31" width="26" height="32" rx="2.5" fill="#FFFFFF" fillOpacity="0.96" />
            <rect x="12" y="38" width="18" height="2.5" rx="1" fill="#0B6B63" />
            <rect x="12" y="44" width="13" height="2" rx="1" fill="#8FA19D" />
          </svg>
        )}

        {product.form === 'Syrups' && (
          <svg
            width="42"
            height="80"
            viewBox="0 0 42 80"
            fill="none"
            aria-hidden="true"
            className={dense ? 'hidden shrink-0 sm:block' : 'shrink-0'}
          >
            <rect x="12" y="2" width="18" height="11" rx="2" fill="#0B6B63" />
            <path d="M14 13H28L34 25V72C34 75.3 31.3 78 28 78H14C10.7 78 8 75.3 8 72V25L14 13Z" fill="#9A4D16" fillOpacity="0.86" />
            <rect x="10" y="34" width="22" height="30" rx="2" fill="#FFFFFF" fillOpacity="0.96" />
            <rect x="13" y="41" width="16" height="2.5" rx="1" fill="#0B6B63" />
            <rect x="13" y="47" width="11" height="2" rx="1" fill="#8FA19D" />
          </svg>
        )}

        {product.form === 'Topicals' && (
          <svg
            width="38"
            height="80"
            viewBox="0 0 38 80"
            fill="none"
            aria-hidden="true"
            className={dense ? 'hidden shrink-0 sm:block' : 'shrink-0'}
          >
            <path d="M4 6H34L30 64H8L4 6Z" fill="#FFFFFF" stroke="#C5D2CE" strokeWidth="1.2" />
            <rect x="5.5" y="14" width="27" height="10" fill="#0B6B63" />
            <rect x="10" y="32" width="18" height="2.5" rx="1" fill="#0B1716" />
            <rect x="12" y="38" width="14" height="2" rx="1" fill="#8FA19D" />
            <rect x="13" y="64" width="12" height="13" rx="2" fill="#0B6B63" />
          </svg>
        )}

        {product.form === 'Injectables' && (
          <svg
            width="36"
            height="76"
            viewBox="0 0 36 76"
            fill="none"
            aria-hidden="true"
            className={dense ? 'hidden shrink-0 sm:block' : 'shrink-0'}
          >
            <rect x="10" y="4" width="16" height="7" rx="2" fill="#8FA19D" />
            <rect x="12" y="11" width="12" height="6" fill="#DCE5E2" />
            <rect x="5" y="17" width="26" height="55" rx="5" fill="#ECF7F5" stroke="#0B6B63" strokeWidth="1.3" />
            <rect x="6" y="40" width="24" height="31" rx="4" fill="#0B6B63" fillOpacity="0.2" />
            <rect x="9" y="29" width="18" height="18" rx="2" fill="#FFFFFF" />
            <rect x="12" y="35" width="12" height="2" rx="1" fill="#0B6B63" />
          </svg>
        )}

        {/* Primary Swiss Clinical Carton */}
        <div className="flex w-40 flex-col overflow-hidden rounded-md border border-[#C5D2CE] bg-white shadow-[0_12px_20px_-14px_rgba(7,46,43,0.24)]">
          <div
            className={`flex items-center justify-between px-3 py-1.5 ${
              isRx ? 'bg-[#0B1716] text-amber-200' : 'bg-[#0B6B63] text-[#ECF7F5]'
            }`}
          >
            <span className="font-mono text-[8px] tracking-[0.2em]">NUTRONIS</span>
            <span className="font-mono text-[8px] font-semibold">
              {isRx ? 'Rx' : 'OTC'}
            </span>
          </div>
          <div className="px-3 py-3">
            <div className="font-display truncate text-[13px] font-semibold text-[#0B1716]">
              {product.name}
            </div>
            <div className="mt-0.5 truncate font-mono text-[9px] text-[#617370]">
              {product.dosage}
            </div>
            <div className="mt-2.5 flex items-center justify-between border-t border-[#DCE5E2] pt-1.5 font-mono text-[8px] text-[#8FA19D]">
              <span className="truncate">{product.coa.batchCode}</span>
              <span className="shrink-0 font-semibold text-[#0B6B63]">GMP</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

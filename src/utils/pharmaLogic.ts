import {
  AdminSiteSettings,
  BatchRecord,
  CartItem,
  CatalogFilterState,
  Product,
  QuoteItem,
  RfqPayload,
} from '../types/pharma';

export const FREE_SHIPPING_THRESHOLD = 1500;
export const STANDARD_SHIPPING_FEE = 120;
export const COLD_CHAIN_SURCHARGE = 350;

export function filterProducts(
  products: Product[],
  filters: CatalogFilterState
): Product[] {
  const query = filters.search.trim().toLowerCase();

  return products.filter((product) => {
    if (
      filters.therapeuticArea !== 'All' &&
      product.therapeuticArea !== filters.therapeuticArea
    ) {
      return false;
    }

    if (filters.form !== 'All' && product.form !== filters.form) {
      return false;
    }

    if (filters.type !== 'All' && product.type !== filters.type) {
      return false;
    }

    if (query.length > 0) {
      const searchable = [
        product.name,
        product.subtitle,
        product.molecule,
        product.sku,
        product.therapeuticArea,
        product.form,
        product.summary,
        ...product.indications,
      ]
        .join(' ')
        .toLowerCase();

      if (!searchable.includes(query)) {
        return false;
      }
    }

    return true;
  });
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  shipping: number;
  coldChainFee: number;
  total: number;
  hasRxItems: boolean;
  missingRxCount: number;
  hasColdChainItems: boolean;
}

export function calculateCartTotals(
  items: CartItem[],
  pricingConfig?: Pick<
    AdminSiteSettings,
    'freeShippingThreshold' | 'standardShippingFee' | 'coldChainSurcharge'
  >
): CartTotals {
  const freeThreshold =
    pricingConfig?.freeShippingThreshold ?? FREE_SHIPPING_THRESHOLD;
  const standardFee =
    pricingConfig?.standardShippingFee ?? STANDARD_SHIPPING_FEE;
  const coldFee =
    pricingConfig?.coldChainSurcharge ?? COLD_CHAIN_SURCHARGE;

  let itemCount = 0;
  let subtotal = 0;
  let hasRxItems = false;
  let missingRxCount = 0;
  let hasColdChainItems = false;

  for (const item of items) {
    const qty = Math.max(0, item.quantity);
    itemCount += qty;
    subtotal += item.product.price * qty;

    if (item.product.type === 'Rx') {
      hasRxItems = true;
      if (!item.prescriptionFileName) {
        missingRxCount += 1;
      }
    }
    if (item.product.coldChain) {
      hasColdChainItems = true;
    }
  }

  const shipping =
    subtotal === 0 ? 0 : subtotal >= freeThreshold ? 0 : standardFee;
  const coldChainFee = hasColdChainItems && subtotal > 0 ? coldFee : 0;

  return {
    itemCount,
    subtotal: Number(subtotal.toFixed(2)),
    shipping: Number(shipping.toFixed(2)),
    coldChainFee: Number(coldChainFee.toFixed(2)),
    total: Number((subtotal + shipping + coldChainFee).toFixed(2)),
    hasRxItems,
    missingRxCount,
    hasColdChainItems,
  };
}

export interface B2bQuoteTotals {
  lineCount: number;
  totalUnits: number;
  estimatedWholesaleValue: number;
  qualifiesForVolumeDiscount: boolean;
}

export function calculateB2bUnitRate(product: Product, quantity: number): number {
  if (quantity >= product.b2bMoq * 4) {
    return Number((product.b2bUnitPrice * 0.88).toFixed(2));
  }
  if (quantity >= product.b2bMoq * 2) {
    return Number((product.b2bUnitPrice * 0.94).toFixed(2));
  }
  return product.b2bUnitPrice;
}

export function calculateQuoteTotals(items: QuoteItem[]): B2bQuoteTotals {
  let totalUnits = 0;
  let estimatedWholesaleValue = 0;

  for (const item of items) {
    const qty = Math.max(0, item.quantity);
    const rate = calculateB2bUnitRate(item.product, qty);
    totalUnits += qty;
    estimatedWholesaleValue += rate * qty;
  }

  return {
    lineCount: items.length,
    totalUnits,
    estimatedWholesaleValue: Number(estimatedWholesaleValue.toFixed(2)),
    qualifiesForVolumeDiscount: totalUnits >= 250,
  };
}

export interface BatchVerificationResult {
  valid: boolean;
  normalizedCode: string;
  record?: BatchRecord;
  errorMessage?: string;
}

export function verifyBatchCode(
  rawCode: string,
  database: Record<string, BatchRecord>
): BatchVerificationResult {
  const normalizedCode = rawCode.trim().toUpperCase();

  if (!normalizedCode) {
    return {
      valid: false,
      normalizedCode: '',
      errorMessage: 'Please enter a Nutronis batch code (for example, NUT-26A1).',
    };
  }

  const record = database[normalizedCode];
  if (!record) {
    return {
      valid: false,
      normalizedCode,
      errorMessage: `No verified WHO-GMP release record found for batch "${normalizedCode}". Do not dispense or consume until verified by Nutronis Quality Assurance.`,
    };
  }

  if (record.status !== 'Verified') {
    return {
      valid: false,
      normalizedCode,
      record,
      errorMessage: `Batch "${normalizedCode}" is currently marked as ${record.status.toUpperCase()} by Quality Assurance. Do not dispense or consume.`,
    };
  }

  return {
    valid: true,
    normalizedCode,
    record,
  };
}

export function formatCurrency(amount: number): string {
  const hasDecimals = Math.abs(amount % 1) > 0.001;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: hasDecimals ? 2 : 0,
  }).format(amount);
}

export function formatWhatsAppRfqMessage(payload: RfqPayload): string {
  const lines: string[] = [
    'NUTRONIS B2B WHOLESALE INQUIRY (INR)',
    `Organization: ${payload.organizationName.trim() || 'Not specified'}`,
    `Drug License / GSTIN: ${payload.licenseNumber.trim() || 'Pending verification'}`,
    `Contact: ${payload.contactEmail.trim()} | ${payload.contactPhone.trim()}`,
    `Estimated Total Units: ${payload.estimatedUnits}`,
  ];

  if (payload.items.length > 0) {
    lines.push('', 'Requested Formulations:');
    for (const item of payload.items) {
      const rate = calculateB2bUnitRate(item.product, item.quantity);
      lines.push(
        `- ${item.product.name} (${item.product.sku}) x ${item.quantity} units @ ${formatCurrency(rate)}`
      );
    }
    const totals = calculateQuoteTotals(payload.items);
    lines.push(
      `Estimated Wholesale Subtotal: ${formatCurrency(totals.estimatedWholesaleValue)}`
    );
  }

  if (payload.notes.trim()) {
    lines.push('', `Notes: ${payload.notes.trim()}`);
  }

  return lines.join('\n');
}

export interface AdminAuditSummary {
  totalProducts: number;
  auditedProducts: number;
  pendingAuditProducts: number;
  inStockProducts: number;
  rxProducts: number;
  coldChainProducts: number;
  verifiedBatches: number;
  flaggedBatches: number;
}

export function computeAdminAuditSummary(
  products: Product[],
  batches: Record<string, BatchRecord>
): AdminAuditSummary {
  let auditedProducts = 0;
  let inStockProducts = 0;
  let rxProducts = 0;
  let coldChainProducts = 0;

  for (const p of products) {
    if (p.audited !== false) auditedProducts += 1;
    if (p.inStock) inStockProducts += 1;
    if (p.type === 'Rx') rxProducts += 1;
    if (p.coldChain) coldChainProducts += 1;
  }

  const batchList = Object.values(batches);
  const verifiedBatches = batchList.filter((b) => b.status === 'Verified').length;
  const flaggedBatches = batchList.length - verifiedBatches;

  return {
    totalProducts: products.length,
    auditedProducts,
    pendingAuditProducts: products.length - auditedProducts,
    inStockProducts,
    rxProducts,
    coldChainProducts,
    verifiedBatches,
    flaggedBatches,
  };
}

export function computeDiscountPercent(price: number, mrp?: number): number {
  if (!mrp || mrp <= price || price <= 0) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}

const PINCODE_PREFIX_MAP: Record<string, { city: string; express: boolean }> = {
  '11': { city: 'New Delhi', express: true },
  '12': { city: 'Gurugram', express: true },
  '20': { city: 'Noida', express: true },
  '38': { city: 'Ahmedabad', express: true },
  '40': { city: 'Mumbai', express: true },
  '41': { city: 'Pune', express: true },
  '50': { city: 'Hyderabad', express: true },
  '56': { city: 'Bengaluru', express: true },
  '60': { city: 'Chennai', express: true },
  '70': { city: 'Kolkata', express: true },
  '79': { city: 'Agartala', express: true },
};

export function sanitizePhoneForWhatsApp(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (!digits) return '918414035493';
  return digits.length === 10 ? `91${digits}` : digits;
}

export function getOfficeStatusIST(now: Date = new Date()): {
  isOpen: boolean;
  label: string;
  detail: string;
} {
  // Shift UTC timestamp to IST (UTC+5:30 = +330 minutes)
  const istMs = now.getTime() + 330 * 60 * 1000;
  const ist = new Date(istMs);
  const day = ist.getUTCDay(); // 0 = Sun, 1..6 = Mon..Sat
  const minutes = ist.getUTCHours() * 60 + ist.getUTCMinutes();
  const openMins = 9 * 60; // 09:00 AM
  const closeMins = 18 * 60 + 30; // 06:30 PM

  if (day === 0) {
    return {
      isOpen: false,
      label: 'Closed Today',
      detail: 'Opens Mon 9:00 AM IST',
    };
  }
  if (minutes >= openMins && minutes < closeMins) {
    return {
      isOpen: true,
      label: 'Open Now',
      detail: 'Closes 6:30 PM IST',
    };
  }
  if (minutes < openMins) {
    return {
      isOpen: false,
      label: 'Opens Today',
      detail: '9:00 AM IST',
    };
  }
  return {
    isOpen: false,
    label: 'Closed Now',
    detail: day === 6 ? 'Opens Mon 9:00 AM IST' : 'Opens Tomorrow 9:00 AM IST',
  };
}

export function lookupPincodeServiceability(rawPincode: string): {
  pincode: string;
  city: string;
  etaLabel: string;
  expressAvailable: boolean;
  valid: boolean;
} {
  const digits = rawPincode.replace(/\D/g, '').slice(0, 6);
  if (digits.length !== 6) {
    return {
      pincode: digits,
      city: 'Invalid Pincode',
      etaLabel: 'Enter 6-digit Indian pincode',
      expressAvailable: false,
      valid: false,
    };
  }
  const match = PINCODE_PREFIX_MAP[digits.slice(0, 2)];
  if (match) {
    return {
      pincode: digits,
      city: match.city,
      etaLabel: match.express ? 'Express 2 hrs' : 'Next-Day Delivery',
      expressAvailable: match.express,
      valid: true,
    };
  }
  return {
    pincode: digits,
    city: 'Pan-India Hub',
    etaLabel: '24–48 hrs Delivery',
    expressAvailable: false,
    valid: true,
  };
}

export type MobileGridMode = '4' | '6' | 'all';

export function getVisibleCatalogProducts<T>(
  products: T[],
  isMobile: boolean,
  mode: MobileGridMode
): T[] {
  if (!isMobile || mode === 'all') {
    return products;
  }
  const limit = mode === '4' ? 4 : 6;
  return products.slice(0, limit);
}



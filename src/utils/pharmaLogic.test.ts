import test from 'node:test';
import assert from 'node:assert/strict';
import { BATCH_DATABASE, PRODUCTS } from '../data/nutronisData';
import {
  calculateB2bUnitRate,
  calculateCartTotals,
  calculateQuoteTotals,
  COLD_CHAIN_SURCHARGE,
  computeAdminAuditSummary,
  computeDiscountPercent,
  filterProducts,
  formatCurrency,
  formatWhatsAppRfqMessage,
  getOfficeStatusIST,
  getVisibleCatalogProducts,
  lookupPincodeServiceability,
  sanitizePhoneForWhatsApp,
  STANDARD_SHIPPING_FEE,
  verifyBatchCode,
} from './pharmaLogic';

test('formatCurrency formats Indian Rupees cleanly with en-IN grouping', () => {
  assert.equal(formatCurrency(1850), '₹1,850');
  assert.equal(formatCurrency(175440), '₹1,75,440');
  assert.equal(formatCurrency(245.5), '₹245.50');
});

test('filterProducts filters by type, therapeutic area, dosage form, and molecule search', () => {
  const rxOnly = filterProducts(PRODUCTS, {
    search: '',
    therapeuticArea: 'All',
    form: 'All',
    type: 'Rx',
  });
  assert.equal(rxOnly.length, 5);
  assert.ok(rxOnly.every((p) => p.type === 'Rx'));

  const cardioTablets = filterProducts(PRODUCTS, {
    search: '',
    therapeuticArea: 'Cardiology',
    form: 'Tablets',
    type: 'All',
  });
  assert.equal(cardioTablets.length, 2);
  assert.ok(cardioTablets.some((p) => p.id === 'nutrostat-10'));
  assert.ok(cardioTablets.some((p) => p.id === 'telmipulse-40'));

  const byMolecule = filterProducts(PRODUCTS, {
    search: 'ubiquinol',
    therapeuticArea: 'All',
    form: 'All',
    type: 'All',
  });
  assert.equal(byMolecule.length, 1);
  assert.equal(byMolecule[0].id, 'nutrocardia-q10');
});

test('calculateCartTotals computes INR shipping threshold, cold-chain fee, and Rx verification count', () => {
  const otcProduct = PRODUCTS.find((p) => p.id === 'immunoshield-d3k2')!; // ₹895 (< ₹1,500)
  const rxColdProduct = PRODUCTS.find((p) => p.id === 'ferrovance-iv100')!; // ₹3,450, coldChain, Rx

  const smallCart = calculateCartTotals([{ product: otcProduct, quantity: 1 }]);
  assert.equal(smallCart.subtotal, 895);
  assert.equal(smallCart.shipping, STANDARD_SHIPPING_FEE);
  assert.equal(smallCart.coldChainFee, 0);
  assert.equal(smallCart.hasRxItems, false);

  const rxCartMissingFile = calculateCartTotals([
    { product: rxColdProduct, quantity: 1 },
  ]);
  assert.equal(rxCartMissingFile.subtotal, 3450);
  assert.equal(rxCartMissingFile.shipping, 0);
  assert.equal(rxCartMissingFile.coldChainFee, COLD_CHAIN_SURCHARGE);
  assert.equal(rxCartMissingFile.total, 3450 + COLD_CHAIN_SURCHARGE);
  assert.equal(rxCartMissingFile.hasRxItems, true);
  assert.equal(rxCartMissingFile.missingRxCount, 1);

  const rxCartVerified = calculateCartTotals([
    { product: rxColdProduct, quantity: 1, prescriptionFileName: 'rx_sharma.pdf' },
  ]);
  assert.equal(rxCartVerified.missingRxCount, 0);
});

test('calculateQuoteTotals applies tiered INR volume pricing for B2B wholesale orders', () => {
  const statin = PRODUCTS.find((p) => p.id === 'nutrostat-10')!; // moq 200, unit ₹165
  assert.equal(calculateB2bUnitRate(statin, 200), 165);
  assert.equal(calculateB2bUnitRate(statin, 400), Number((165 * 0.94).toFixed(2)));
  assert.equal(calculateB2bUnitRate(statin, 800), Number((165 * 0.88).toFixed(2)));

  const totals = calculateQuoteTotals([{ product: statin, quantity: 400 }]);
  assert.equal(totals.totalUnits, 400);
  assert.equal(totals.qualifiesForVolumeDiscount, true);
  assert.equal(totals.estimatedWholesaleValue, Number((155.1 * 400).toFixed(2)));
});

test('verifyBatchCode normalizes input, rejects recalled batches, and detects invalid codes', () => {
  const validResult = verifyBatchCode('  nut-26a1  ', BATCH_DATABASE);
  assert.equal(validResult.valid, true);
  assert.equal(validResult.record?.purityScore, '99.8% Assay');

  const invalidResult = verifyBatchCode('NUT-000X', BATCH_DATABASE);
  assert.equal(invalidResult.valid, false);
  assert.ok(invalidResult.errorMessage?.includes('NUT-000X'));

  const recalledDb = {
    ...BATCH_DATABASE,
    'NUT-26A1': { ...BATCH_DATABASE['NUT-26A1'], status: 'Recall' as const },
  };
  const recallResult = verifyBatchCode('NUT-26A1', recalledDb);
  assert.equal(recallResult.valid, false);
  assert.ok(recallResult.errorMessage?.includes('RECALL'));
});

test('formatWhatsAppRfqMessage builds structured INR wholesale summary', () => {
  const q10 = PRODUCTS[0];
  const msg = formatWhatsAppRfqMessage({
    organizationName: 'MedVantage Institutional Pharmacy',
    licenseNumber: 'DL-MH-99421',
    contactEmail: 'buyers@medvantage.in',
    contactPhone: '+91 98201 55190',
    estimatedUnits: 100,
    notes: 'Require COA with GST invoice.',
    items: [{ product: q10, quantity: 100 }],
  });
  assert.ok(msg.includes('MedVantage Institutional Pharmacy'));
  assert.ok(msg.includes('DL-MH-99421'));
  assert.ok(msg.includes('₹'));
  assert.ok(msg.includes('NutroCardia Q10'));
});

test('computeAdminAuditSummary accurately counts audited products and flagged batches', () => {
  const summary = computeAdminAuditSummary(PRODUCTS, BATCH_DATABASE);
  assert.equal(summary.totalProducts, 12);
  assert.equal(summary.auditedProducts, 11);
  assert.equal(summary.pendingAuditProducts, 1);
  assert.equal(summary.rxProducts, 5);
  assert.equal(summary.coldChainProducts, 1);
  assert.equal(summary.verifiedBatches, 7);
  assert.equal(summary.flaggedBatches, 0);
});

test('computeDiscountPercent and lookupPincodeServiceability compute accurate pharmacy offers & ETAs', () => {
  assert.equal(computeDiscountPercent(1850, 2200), 16);
  assert.equal(computeDiscountPercent(500, 500), 0);
  assert.equal(computeDiscountPercent(500), 0);

  const mumbai = lookupPincodeServiceability('400001');
  assert.equal(mumbai.valid, true);
  assert.equal(mumbai.city, 'Mumbai');
  assert.equal(mumbai.expressAvailable, true);

  const agartala = lookupPincodeServiceability('799001');
  assert.equal(agartala.valid, true);
  assert.equal(agartala.city, 'Agartala');
  assert.equal(agartala.expressAvailable, true);

  const remote = lookupPincodeServiceability('781001');
  assert.equal(remote.valid, true);
  assert.equal(remote.expressAvailable, false);

  const invalid = lookupPincodeServiceability('123');
  assert.equal(invalid.valid, false);
});

test('sanitizePhoneForWhatsApp normalizes Indian numbers for wa.me links', () => {
  assert.equal(sanitizePhoneForWhatsApp('+91 84140 35493'), '918414035493');
  assert.equal(sanitizePhoneForWhatsApp('9774346429'), '919774346429');
  assert.equal(sanitizePhoneForWhatsApp(''), '918414035493');
});

test('getOfficeStatusIST accurately computes Agartala HQ Mon-Sat 9:00-18:30 IST hours', () => {
  // Monday 11:00 IST = 05:30 UTC on 2026-12-14
  const mondayOpen = getOfficeStatusIST(new Date('2026-12-14T05:30:00Z'));
  assert.equal(mondayOpen.isOpen, true);
  assert.equal(mondayOpen.label, 'Open Now');

  // Monday 20:00 IST = 14:30 UTC on 2026-12-14
  const mondayClosed = getOfficeStatusIST(new Date('2026-12-14T14:30:00Z'));
  assert.equal(mondayClosed.isOpen, false);

  // Sunday 12:00 IST = 06:30 UTC on 2026-12-13
  const sundayClosed = getOfficeStatusIST(new Date('2026-12-13T06:30:00Z'));
  assert.equal(sundayClosed.isOpen, false);
  assert.equal(sundayClosed.label, 'Closed Today');
});

test('getVisibleCatalogProducts slices to 4 or 6 on mobile and preserves all items on desktop', () => {
  assert.equal(getVisibleCatalogProducts(PRODUCTS, true, '4').length, 4);
  assert.equal(getVisibleCatalogProducts(PRODUCTS, true, '6').length, 6);
  assert.equal(getVisibleCatalogProducts(PRODUCTS, true, 'all').length, PRODUCTS.length);
  assert.equal(getVisibleCatalogProducts(PRODUCTS, false, '4').length, PRODUCTS.length);
  assert.equal(getVisibleCatalogProducts(PRODUCTS, false, '6').length, PRODUCTS.length);
});

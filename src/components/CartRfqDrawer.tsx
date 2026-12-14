import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  FileCheck2,
  MessageSquare,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { AdminSiteSettings, CartItem, QuoteItem } from '../types/pharma';
import {
  calculateB2bUnitRate,
  calculateCartTotals,
  calculateQuoteTotals,
  formatCurrency,
  formatWhatsAppRfqMessage,
  sanitizePhoneForWhatsApp,
} from '../utils/pharmaLogic';

interface CartRfqDrawerProps {
  open: boolean;
  activeTab: 'cart' | 'rfq';
  onTabChange: (tab: 'cart' | 'rfq') => void;
  onClose: () => void;
  siteSettings: AdminSiteSettings;
  cartItems: CartItem[];
  quoteItems: QuoteItem[];
  onUpdateCartQty: (productId: string, delta: number) => void;
  onRemoveCartItem: (productId: string) => void;
  onAttachCartPrescription: (productId: string, filename: string) => void;
  onClearCart: () => void;
  onUpdateQuoteQty: (productId: string, nextQty: number) => void;
  onRemoveQuoteItem: (productId: string) => void;
  onClearQuote: () => void;
  onOrderSubmitted: (record: {
    id: string;
    party: string;
    summary: string;
    valueInr: number;
  }) => void;
  onRfqSubmitted: (record: {
    id: string;
    party: string;
    summary: string;
    valueInr: number;
  }) => void;
}

export const CartRfqDrawer: React.FC<CartRfqDrawerProps> = ({
  open,
  activeTab,
  onTabChange,
  onClose,
  siteSettings,
  cartItems,
  quoteItems,
  onUpdateCartQty,
  onRemoveCartItem,
  onAttachCartPrescription,
  onClearCart,
  onUpdateQuoteQty,
  onRemoveQuoteItem,
  onClearQuote,
  onOrderSubmitted,
  onRfqSubmitted,
}) => {
  // Direct checkout state
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [checkoutError, setCheckoutError] = useState('');
  const [orderConfirmation, setOrderConfirmation] = useState<{
    orderId: string;
    total: number;
    itemCount: number;
  } | null>(null);

  // B2B RFQ state
  const [orgName, setOrgName] = useState('');
  const [licenseNumber, setLicenseNumber] = useState('');
  const [b2bEmail, setB2bEmail] = useState('');
  const [b2bPhone, setB2bPhone] = useState('');
  const [estimatedUnits, setEstimatedUnits] = useState<string>('250');
  const [rfqNotes, setRfqNotes] = useState('');
  const [rfqError, setRfqError] = useState('');
  const [rfqConfirmationId, setRfqConfirmationId] = useState<string | null>(null);
  const [showWhatsAppPreview, setShowWhatsAppPreview] = useState(false);
  const [copiedWhatsApp, setCopiedWhatsApp] = useState(false);

  const cartTotals = calculateCartTotals(cartItems, siteSettings);
  const quoteTotals = calculateQuoteTotals(quoteItems);

  useEffect(() => {
    if (quoteTotals.totalUnits > 0) {
      setEstimatedUnits(String(quoteTotals.totalUnits));
    }
  }, [quoteTotals.totalUnits]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;
    if (cartTotals.missingRxCount > 0) {
      setCheckoutError(
        'Please attach a verified prescription for all Rx formulations before checkout.'
      );
      return;
    }
    if (!customerName.trim() || !customerEmail.trim() || !shippingAddress.trim()) {
      setCheckoutError(
        'Please complete your Full Name, Email, and Delivery Address.'
      );
      return;
    }
    setCheckoutError('');
    const orderId = `NUT-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    const summaryText = cartItems
      .map((i) => `${i.product.name} x${i.quantity}`)
      .join(', ');
    onOrderSubmitted({
      id: orderId,
      party: `${customerName.trim()} (${customerEmail.trim()})`,
      summary: summaryText,
      valueInr: cartTotals.total,
    });
    setOrderConfirmation({
      orderId,
      total: cartTotals.total,
      itemCount: cartTotals.itemCount,
    });
    onClearCart();
  };

  const buildWhatsAppMessage = () =>
    formatWhatsAppRfqMessage({
      organizationName: orgName,
      licenseNumber,
      contactEmail: b2bEmail,
      contactPhone: b2bPhone,
      estimatedUnits: Number(estimatedUnits) || quoteTotals.totalUnits || 0,
      notes: rfqNotes,
      items: quoteItems,
    });

  const handleRfqSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orgName.trim() || !licenseNumber.trim() || !b2bEmail.trim()) {
      setRfqError(
        'Please enter Pharmacy/Clinic Name, Drug License / Tax ID, and Business Email.'
      );
      return;
    }
    setRfqError('');
    const rfqId = `RFQ-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const summaryText =
      quoteItems.length > 0
        ? quoteItems
            .map((i) => `${i.product.name} (${i.quantity} units)`)
            .join(', ')
        : `General wholesale inquiry (~${estimatedUnits} units)`;
    onRfqSubmitted({
      id: rfqId,
      party: `${orgName.trim()} · ${licenseNumber.trim()}`,
      summary: summaryText,
      valueInr: quoteTotals.estimatedWholesaleValue,
    });
    setRfqConfirmationId(rfqId);
    onClearQuote();
  };

  const handleCopyWhatsApp = async () => {
    const message = buildWhatsAppMessage();
    try {
      await navigator.clipboard.writeText(message);
      setCopiedWhatsApp(true);
      setTimeout(() => setCopiedWhatsApp(false), 2000);
    } catch {
      setCopiedWhatsApp(false);
    }
  };

  const whatsappPreviewText = buildWhatsAppMessage();
  const whatsappUrl = `https://wa.me/${sanitizePhoneForWhatsApp(
    siteSettings.hotlinePhone
  )}?text=${encodeURIComponent(whatsappPreviewText)}`;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.18 }}
      role="dialog"
      aria-modal="true"
      aria-label="Direct Order Cart and B2B Wholesale Inquiry Drawer"
      className="fixed inset-0 z-50 flex items-end justify-end bg-[#041A19]/60 backdrop-blur-md sm:items-stretch"
      onClick={onClose}
    >
      <motion.div
        initial={{ x: 48, opacity: 0.9 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 360, damping: 34 }}
        className="flex h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border-l border-[#DCE5E2] bg-white shadow-[0_32px_72px_-16px_rgba(4,26,25,0.6)] sm:h-full sm:rounded-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Obsidian Drawer Header */}
        <div className="obsidian-aurora-surface flex items-center justify-between px-5 py-4 text-white sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/10">
              <ShoppingBag className="h-4 w-4 text-[#E2BC76]" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-white sm:text-base">
                Order &amp; Wholesale Desk
              </h2>
              <div className="font-mono text-[10px] text-[#9BE3D3]">
                Nutronis Direct &amp; B2B Dispatch
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 active:scale-95"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Two-Tab Switcher */}
        <div
          role="tablist"
          aria-label="Order mode"
          className="grid grid-cols-2 border-b border-[#E2E8F0] bg-[#F8FAFC] p-1.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'cart'}
            onClick={() => onTabChange('cart')}
            className={`rounded-md py-2 text-xs font-medium transition-colors ${
              activeTab === 'cart'
                ? 'bg-white text-[#0F172A] shadow-xs ring-1 ring-[#E2E8F0]'
                : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            Direct Order ({cartTotals.itemCount})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'rfq'}
            onClick={() => onTabChange('rfq')}
            className={`rounded-md py-2 text-xs font-medium transition-colors ${
              activeTab === 'rfq'
                ? 'bg-[#0F766E] text-white shadow-xs'
                : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            B2B Wholesale RFQ ({quoteTotals.lineCount})
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {/* TAB 1: DIRECT ORDER CART */}
          {activeTab === 'cart' && (
            <div role="tabpanel" className="space-y-6">
              {orderConfirmation ? (
                <div
                  data-testid="order-confirmation"
                  className="rounded-xl border border-emerald-200 bg-[#F0FDFA] p-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-700" />
                    <div>
                      <h3 className="text-base font-semibold text-[#0F172A]">
                        Order Confirmed — Preparing Dispatch
                      </h3>
                      <p className="mt-1.5 text-sm text-[#475569]">
                        Confirmation{' '}
                        <span className="font-mono font-semibold text-[#0F766E]">
                          {orderConfirmation.orderId}
                        </span>{' '}
                        for {orderConfirmation.itemCount} item(s) totaling{' '}
                        <span className="font-mono font-semibold text-[#0F172A]">
                          {formatCurrency(orderConfirmation.total)}
                        </span>
                        . Batch COA summaries have been emailed to{' '}
                        {customerEmail}.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setOrderConfirmation(null);
                          onClose();
                        }}
                        className="mt-4 inline-flex items-center rounded-lg bg-[#0F766E] px-4 py-2 text-xs font-medium text-white hover:bg-[#115E59]"
                      >
                        Continue Browsing Formulations
                      </button>
                    </div>
                  </div>
                </div>
              ) : cartItems.length === 0 ? (
                <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-8 text-center">
                  <p className="text-sm font-semibold text-[#0F172A]">
                    Your direct order cart is empty.
                  </p>
                  <p className="mt-1 text-xs text-[#475569]">
                    Add OTC nutraceuticals or prescription formulations with an
                    uploaded Rx to check out directly.
                  </p>
                </div>
              ) : (
                <>
                  {/* Line Items */}
                  <ul className="divide-y divide-[#E2E8F0] border-b border-[#E2E8F0]">
                    {cartItems.map((item) => (
                      <li key={item.product.id} className="py-4">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="text-sm font-semibold text-[#0F172A]">
                              {item.product.name}
                            </div>
                            <div className="mt-0.5 font-mono text-[11px] text-[#64748B]">
                              {item.product.dosage} · {item.product.packSize}
                            </div>
                          </div>
                          <div className="text-right font-mono text-sm font-semibold text-[#0F172A] tabular-nums">
                            {formatCurrency(item.product.price * item.quantity)}
                          </div>
                        </div>

                        {/* Rx Prescription Status */}
                        {item.product.type === 'Rx' && (
                          <div className="mt-2">
                            {item.prescriptionFileName ? (
                              <div className="inline-flex items-center gap-1.5 text-xs text-emerald-700">
                                <FileCheck2 className="h-3.5 w-3.5" />
                                <span className="font-mono text-[11px]">
                                  Rx Verified: {item.prescriptionFileName}
                                </span>
                              </div>
                            ) : (
                              <div className="flex items-center justify-between gap-2 rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-xs text-amber-800">
                                <span className="inline-flex items-center gap-1">
                                  <AlertTriangle className="h-3.5 w-3.5" />
                                  Prescription required
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onAttachCartPrescription(
                                      item.product.id,
                                      `Rx_${item.product.sku}_Attached.pdf`
                                    )
                                  }
                                  className="font-medium underline"
                                >
                                  Attach Rx
                                </button>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Quantity Controls */}
                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-md border border-[#E2E8F0]">
                            <button
                              type="button"
                              onClick={() => onUpdateCartQty(item.product.id, -1)}
                              aria-label={`Decrease quantity of ${item.product.name}`}
                              className="flex h-7 w-7 items-center justify-center text-[#475569] hover:text-[#0F172A]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-7 text-center font-mono text-xs tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateCartQty(item.product.id, 1)}
                              aria-label={`Increase quantity of ${item.product.name}`}
                              className="flex h-7 w-7 items-center justify-center text-[#475569] hover:text-[#0F172A]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveCartItem(item.product.id)}
                            aria-label={`Remove ${item.product.name} from cart`}
                            className="inline-flex items-center gap-1 text-xs text-[#64748B] hover:text-rose-700"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Totals Breakdown */}
                  <dl className="space-y-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs">
                    <div className="flex justify-between">
                      <dt className="text-[#475569]">Subtotal</dt>
                      <dd className="font-mono font-medium text-[#0F172A] tabular-nums">
                        {formatCurrency(cartTotals.subtotal)}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[#475569]">
                        Shipping (Free over{' '}
                        {formatCurrency(siteSettings.freeShippingThreshold)})
                      </dt>
                      <dd className="font-mono font-medium text-[#0F172A] tabular-nums">
                        {cartTotals.shipping === 0
                          ? 'Free'
                          : formatCurrency(cartTotals.shipping)}
                      </dd>
                    </div>
                    {cartTotals.coldChainFee > 0 && (
                      <div className="flex justify-between">
                        <dt className="text-[#0F766E]">
                          Validated 2–8°C Cold-Chain Packaging
                        </dt>
                        <dd className="font-mono font-medium text-[#0F766E] tabular-nums">
                          {formatCurrency(cartTotals.coldChainFee)}
                        </dd>
                      </div>
                    )}
                    <div className="flex justify-between border-t border-[#E2E8F0] pt-2 text-sm font-semibold text-[#0F172A]">
                      <dt>Total</dt>
                      <dd className="font-mono tabular-nums">
                        {formatCurrency(cartTotals.total)}
                      </dd>
                    </div>
                  </dl>

                  {/* Checkout Form */}
                  <form onSubmit={handleCheckoutSubmit} className="space-y-3">
                    <div className="text-xs font-semibold text-[#0F172A]">
                      Direct Dispatch Details
                    </div>
                    <div>
                      <label
                        htmlFor="checkout-name"
                        className="block text-xs text-[#475569]"
                      >
                        Full Name
                      </label>
                      <input
                        id="checkout-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Clara Lindqvist"
                        className="mt-1 h-9 w-full rounded-lg border border-[#CBD5E1] px-3 text-sm text-[#0F172A]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="checkout-email"
                        className="block text-xs text-[#475569]"
                      >
                        Email for COA &amp; Dispatch Tracking
                      </label>
                      <input
                        id="checkout-email"
                        type="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="clara@example.com"
                        className="mt-1 h-9 w-full rounded-lg border border-[#CBD5E1] px-3 text-sm text-[#0F172A]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="checkout-address"
                        className="block text-xs text-[#475569]"
                      >
                        Delivery Address
                      </label>
                      <input
                        id="checkout-address"
                        type="text"
                        value={shippingAddress}
                        onChange={(e) => setShippingAddress(e.target.value)}
                        placeholder="14 Bahnhofstrasse, Suite 4B"
                        className="mt-1 h-9 w-full rounded-lg border border-[#CBD5E1] px-3 text-sm text-[#0F172A]"
                      />
                    </div>

                    {checkoutError && (
                      <p role="alert" className="text-xs font-medium text-amber-800">
                        {checkoutError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-[#0F766E] px-4 text-sm font-medium text-white transition-colors hover:bg-[#115E59]"
                    >
                      Complete Direct Order · {formatCurrency(cartTotals.total)}
                    </button>
                  </form>
                </>
              )}
            </div>
          )}

          {/* TAB 2: B2B WHOLESALE INQUIRY (RFQ) */}
          {activeTab === 'rfq' && (
            <div role="tabpanel" className="space-y-5">
              {rfqConfirmationId ? (
                <div
                  data-testid="rfq-confirmation"
                  className="rounded-xl border border-emerald-200 bg-[#F0FDFA] p-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-700" />
                    <div>
                      <h3 className="text-base font-semibold text-[#0F172A]">
                        Official B2B Quote Request Submitted
                      </h3>
                      <p className="mt-1.5 text-sm text-[#475569]">
                        Quote Reference{' '}
                        <span className="font-mono font-semibold text-[#0F766E]">
                          {rfqConfirmationId}
                        </span>{' '}
                        logged for {orgName} (License {licenseNumber}). Our
                        institutional desk will send a formal proforma invoice
                        with lot COAs to {b2bEmail}.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setRfqConfirmationId(null);
                          setShowWhatsAppPreview(false);
                        }}
                        className="mt-4 text-xs font-medium text-[#0F766E] hover:underline"
                      >
                        Create another wholesale inquiry
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  {/* Quote Line Items (if any added from catalog) */}
                  {quoteItems.length > 0 && (
                    <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                      <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2">
                        <span className="text-xs font-semibold text-[#0F172A]">
                          Selected Wholesale Line Items
                        </span>
                        <span className="font-mono text-xs text-[#0F766E] tabular-nums">
                          Est. {formatCurrency(quoteTotals.estimatedWholesaleValue)}
                        </span>
                      </div>
                      <ul className="mt-3 space-y-3">
                        {quoteItems.map((item) => {
                          const rate = calculateB2bUnitRate(
                            item.product,
                            item.quantity
                          );
                          return (
                            <li
                              key={item.product.id}
                              className="flex items-center justify-between gap-2 text-xs"
                            >
                              <div className="min-w-0">
                                <div className="truncate font-medium text-[#0F172A]">
                                  {item.product.name}
                                </div>
                                <div className="font-mono text-[11px] text-[#64748B]">
                                  {formatCurrency(rate)}/u · MOQ{' '}
                                  {item.product.b2bMoq}
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <input
                                  type="number"
                                  min={item.product.b2bMoq}
                                  step={10}
                                  aria-label={`Wholesale units for ${item.product.name}`}
                                  value={item.quantity}
                                  onChange={(e) =>
                                    onUpdateQuoteQty(
                                      item.product.id,
                                      Math.max(
                                        item.product.b2bMoq,
                                        Number(e.target.value) || item.product.b2bMoq
                                      )
                                    )
                                  }
                                  className="h-8 w-20 rounded border border-[#CBD5E1] bg-white px-2 text-right font-mono text-xs tabular-nums"
                                />
                                <button
                                  type="button"
                                  onClick={() => onRemoveQuoteItem(item.product.id)}
                                  aria-label={`Remove ${item.product.name} from quote`}
                                  className="text-[#64748B] hover:text-rose-700"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}

                  {/* B2B Inquiry Form */}
                  <form onSubmit={handleRfqSubmit} className="space-y-3.5">
                    <div>
                      <label
                        htmlFor="rfq-org"
                        className="block text-xs font-medium text-[#0F172A]"
                      >
                        Pharmacy / Hospital / Clinic Name
                      </label>
                      <input
                        id="rfq-org"
                        type="text"
                        value={orgName}
                        onChange={(e) => setOrgName(e.target.value)}
                        placeholder="St. Jude Central Pharmacy"
                        className="mt-1 h-9 w-full rounded-lg border border-[#CBD5E1] px-3 text-sm text-[#0F172A]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="rfq-license"
                          className="block text-xs font-medium text-[#0F172A]"
                        >
                          Drug License / Tax ID
                        </label>
                        <input
                          id="rfq-license"
                          type="text"
                          value={licenseNumber}
                          onChange={(e) => setLicenseNumber(e.target.value)}
                          placeholder="DL-2026-8812"
                          className="mt-1 h-9 w-full rounded-lg border border-[#CBD5E1] px-3 font-mono text-sm text-[#0F172A]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="rfq-units"
                          className="block text-xs font-medium text-[#0F172A]"
                        >
                          Estimated Quantity (Units)
                        </label>
                        <input
                          id="rfq-units"
                          type="number"
                          min={10}
                          value={estimatedUnits}
                          onChange={(e) => setEstimatedUnits(e.target.value)}
                          className="mt-1 h-9 w-full rounded-lg border border-[#CBD5E1] px-3 font-mono text-sm text-[#0F172A] tabular-nums"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="rfq-email"
                          className="block text-xs font-medium text-[#0F172A]"
                        >
                          Procurement Email
                        </label>
                        <input
                          id="rfq-email"
                          type="email"
                          value={b2bEmail}
                          onChange={(e) => setB2bEmail(e.target.value)}
                          placeholder="buyers@clinic.org"
                          className="mt-1 h-9 w-full rounded-lg border border-[#CBD5E1] px-3 text-sm text-[#0F172A]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="rfq-phone"
                          className="block text-xs font-medium text-[#0F172A]"
                        >
                          WhatsApp / Direct Phone
                        </label>
                        <input
                          id="rfq-phone"
                          type="tel"
                          value={b2bPhone}
                          onChange={(e) => setB2bPhone(e.target.value)}
                          placeholder="+1 415 555 0192"
                          className="mt-1 h-9 w-full rounded-lg border border-[#CBD5E1] px-3 font-mono text-sm text-[#0F172A]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-notes"
                        className="block text-xs font-medium text-[#0F172A]"
                      >
                        Cold-Chain / Dossier Requirements (Optional)
                      </label>
                      <textarea
                        id="rfq-notes"
                        rows={2}
                        value={rfqNotes}
                        onChange={(e) => setRfqNotes(e.target.value)}
                        placeholder="Requesting WHO-GMP certificate copy and 2-8°C logger report."
                        className="mt-1 w-full rounded-lg border border-[#CBD5E1] p-2.5 text-xs text-[#0F172A]"
                      />
                    </div>

                    {rfqError && (
                      <p role="alert" className="text-xs font-medium text-amber-800">
                        {rfqError}
                      </p>
                    )}

                    <div className="space-y-2.5 pt-1">
                      <button
                        type="submit"
                        className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-[#0F766E] px-4 text-sm font-medium text-white transition-colors hover:bg-[#115E59]"
                      >
                        Submit Official Quote Request
                      </button>

                      <button
                        type="button"
                        onClick={() => setShowWhatsAppPreview((prev) => !prev)}
                        className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-emerald-700/30 bg-[#F0FDFA] px-4 text-xs font-medium text-[#0F766E] transition-colors hover:border-[#0F766E]"
                      >
                        <MessageSquare className="h-4 w-4" />
                        <span>Send Order via WhatsApp</span>
                      </button>
                    </div>
                  </form>

                  {/* Interactive WhatsApp Order Summary Preview */}
                  {showWhatsAppPreview && (
                    <div
                      data-testid="whatsapp-summary-panel"
                      className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#0F172A]">
                          WhatsApp Trade Desk Dispatch Summary
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyWhatsApp}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#0F766E]"
                        >
                          {copiedWhatsApp ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy Text</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="mt-2 max-h-40 overflow-y-auto whitespace-pre-wrap rounded-md border border-[#E2E8F0] bg-white p-3 font-mono text-[11px] leading-relaxed text-[#475569]">
                        {whatsappPreviewText}
                      </pre>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-3 text-xs font-medium text-white hover:bg-emerald-800"
                      >
                        <MessageSquare className="h-3.5 w-3.5" />
                        <span>Launch Pre-Filled WhatsApp Message</span>
                      </a>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

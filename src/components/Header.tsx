import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  MapPin,
  Menu,
  PhoneCall,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AudienceMode, PincodeInfo, Product, TherapeuticArea } from '../types/pharma';
import { formatCurrency, lookupPincodeServiceability } from '../utils/pharmaLogic';
import { ScrollProgressBar, SWISS_EASE } from './ScrollReveal';

interface HeaderProps {
  products: Product[];
  audienceMode: AudienceMode;
  onAudienceModeChange: (mode: AudienceMode) => void;
  pincodeInfo: PincodeInfo;
  onPincodeChange: (next: PincodeInfo) => void;
  onSelectProduct: (product: Product) => void;
  onQuickCategorySelect: (area: TherapeuticArea | 'All') => void;
  onOpenSearch: () => void;
  onOpenDrawer: (tab?: 'cart' | 'rfq') => void;
  onOpenPharmacovigilance: () => void;
  onOpenAdmin: () => void;
  onSelectHcpNav: () => void;
  onSelectB2bNav: () => void;
  cartCount: number;
  quoteLineCount: number;
  hotlinePhone?: string;
}

const PINCODE_PRESETS = [
  { code: '799001', label: 'Agartala (HQ)' },
  { code: '700001', label: 'Kolkata' },
  { code: '560001', label: 'Bengaluru' },
  { code: '400001', label: 'Mumbai' },
  { code: '110001', label: 'New Delhi' },
];

const CATEGORY_STRIP: Array<{ label: string; area: TherapeuticArea | 'All' }> = [
  { label: 'All Formulations', area: 'All' },
  { label: 'Heart & Cardio', area: 'Cardiology' },
  { label: 'Diabetes & Metabolic', area: 'Metabolic Health' },
  { label: 'Neuro & Sleep', area: 'Neuro-Wellness' },
  { label: 'Immunity & ORS', area: 'Immunity' },
  { label: 'Skin & Derma', area: 'Dermatology' },
  { label: 'Bone & Joint', area: 'Orthopedics' },
];

export const Header: React.FC<HeaderProps> = ({
  products,
  audienceMode,
  onAudienceModeChange,
  pincodeInfo,
  onPincodeChange,
  onSelectProduct,
  onQuickCategorySelect,
  onOpenSearch,
  onOpenDrawer,
  onOpenPharmacovigilance,
  onOpenAdmin,
  onSelectHcpNav,
  onSelectB2bNav,
  cartCount,
  quoteLineCount,
  hotlinePhone = '+91 84140 35493',
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Pincode popover state
  const [pincodeOpen, setPincodeOpen] = useState(false);
  const [pincodeDraft, setPincodeDraft] = useState(pincodeInfo.pincode);
  const [pincodeError, setPincodeError] = useState('');
  const pincodeRef = useRef<HTMLDivElement>(null);

  // Inline live medicine search state
  const [inlineQuery, setInlineQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onOutsideClick = (e: MouseEvent) => {
      if (pincodeRef.current && !pincodeRef.current.contains(e.target as Node)) {
        setPincodeOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPincodeOpen(false);
        setSearchFocused(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutsideClick);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onOutsideClick);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileMenuOpen]);

  const inlineMatches = useMemo(() => {
    const q = inlineQuery.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter((p) =>
        [p.name, p.molecule, p.therapeuticArea, p.form, p.subtitle, p.sku]
          .join(' ')
          .toLowerCase()
          .includes(q)
      )
      .slice(0, 6);
  }, [inlineQuery, products]);

  const activeBadgeCount = audienceMode === 'b2b' ? quoteLineCount : cartCount;
  const totalDrawerCount = cartCount + quoteLineCount;

  const applyPincode = (rawCode: string) => {
    const checked = lookupPincodeServiceability(rawCode);
    if (!checked.valid) {
      setPincodeError('Enter a valid 6-digit Indian pincode.');
      return;
    }
    setPincodeError('');
    setPincodeDraft(checked.pincode);
    onPincodeChange(checked);
    setPincodeOpen(false);
  };

  const handleCategoryJump = (area: TherapeuticArea | 'All') => {
    onQuickCategorySelect(area);
    document.getElementById('formulations')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNavClick = (callback?: () => void) => {
    setMobileMenuOpen(false);
    callback?.();
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b transition-all duration-200 ${
          scrolled
            ? 'border-[#0B6B63]/20 bg-white/85 shadow-[0_14px_34px_-18px_rgba(4,26,25,0.28)] backdrop-blur-2xl'
            : 'border-[#DCE5E2] bg-white/95 backdrop-blur-md'
        }`}
      >
        {/* Luminous Shimmer Rim Line */}
        <div className="header-luminous-bar h-[2px] w-full" aria-hidden="true" />

        <div className="mx-auto flex h-[50px] max-w-7xl items-center justify-between gap-2.5 px-3.5 sm:px-6 lg:h-16 lg:gap-6 lg:px-8">
          {/* Left: Brand Wordmark + Hairline + Delivery Pincode Selector */}
          <div className="flex shrink-0 items-center gap-3 lg:gap-4">
            <a
              href="#top"
              className="group flex shrink-0 items-center gap-2 text-[#0B1716] focus-visible:outline-2 focus-visible:outline-offset-4 whitespace-nowrap"
              aria-label="Nutronis Home"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#0B6B63]/20 bg-gradient-to-br from-[#ECF7F5] to-white shadow-xs transition-transform duration-200 group-hover:scale-105 group-hover:border-[#0B6B63]/45">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 28 28"
                  fill="none"
                  aria-hidden="true"
                  className="shrink-0 transition-transform duration-200 group-hover:rotate-6"
                >
                  <rect
                    x="2"
                    y="7"
                    width="24"
                    height="14"
                    rx="7"
                    stroke="#0B6B63"
                    strokeWidth="1.9"
                  />
                  <line
                    x1="14"
                    y1="7"
                    x2="14"
                    y2="21"
                    stroke="#0B6B63"
                    strokeWidth="1.6"
                  />
                  <circle cx="9" cy="14" r="2.3" fill="#0B6B63" />
                  <circle cx="19" cy="14" r="2.3" stroke="#D9B36C" strokeWidth="1.6" />
                </svg>
              </span>
              <span className="font-display text-[15px] font-semibold tracking-[0.2em] text-[#0B1716] transition-colors group-hover:text-[#0B6B63] sm:text-[17px]">
                NUTRONIS
              </span>
            </a>

            <span
              aria-hidden="true"
              className="hidden h-5 w-px bg-[#DCE5E2] md:block"
            />

            {/* Delivery Pincode Widget */}
            <div ref={pincodeRef} className="relative hidden md:block">
              <button
                type="button"
                data-testid="pincode-trigger"
                onClick={() => setPincodeOpen((prev) => !prev)}
                aria-expanded={pincodeOpen}
                className="glass-hover-subtle flex items-center gap-2 rounded-lg border border-transparent px-2.5 py-1.5 text-left hover:border-[#0B6B63]/25 hover:bg-[#ECF7F5]/60"
              >
                <MapPin className="h-4 w-4 shrink-0 text-[#0B6B63]" aria-hidden="true" />
                <div className="leading-tight">
                  <div className="text-[10px] font-medium text-[#617370]">Deliver to</div>
                  <div className="flex items-center gap-1 text-xs font-semibold text-[#0B1716] whitespace-nowrap">
                    <span className="font-mono tabular-nums">{pincodeInfo.pincode}</span>
                    <span className="font-normal text-[#455755]">· {pincodeInfo.city}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 text-[#617370] transition-transform duration-200 ${
                        pincodeOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </div>
              </button>

              <AnimatePresence>
                {pincodeOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.18, ease: SWISS_EASE }}
                    role="dialog"
                    aria-label="Select delivery pincode"
                    className="absolute top-full left-0 z-50 mt-2 w-72 rounded-xl border border-[#DCE5E2] bg-white/98 p-4 shadow-[0_24px_48px_-16px_rgba(4,26,25,0.28)] backdrop-blur-xl"
                  >
                    <div className="text-xs font-semibold text-[#0B1716]">
                      Check Express Delivery Pincode
                    </div>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        applyPincode(pincodeDraft);
                      }}
                      className="mt-2.5 flex gap-2"
                    >
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        value={pincodeDraft}
                        onChange={(e) => {
                          setPincodeDraft(e.target.value.replace(/\D/g, ''));
                          if (pincodeError) setPincodeError('');
                        }}
                        aria-label="Enter 6-digit delivery pincode"
                        placeholder="e.g. 799001"
                        className="h-10 flex-1 rounded-lg border border-[#CBD7D3] bg-[#F6F8F7] px-3 font-mono text-xs text-[#0B1716] focus:border-[#0B6B63] focus:bg-white"
                      />
                      <button
                        type="submit"
                        className="h-10 rounded-lg bg-[#0B6B63] px-3.5 text-xs font-medium text-white transition-colors hover:bg-[#08544E]"
                      >
                        Check
                      </button>
                    </form>
                    {pincodeError && (
                      <p role="alert" className="mt-1.5 text-[11px] text-amber-800">
                        {pincodeError}
                      </p>
                    )}
                    <div className="mt-3 border-t border-[#DCE5E2] pt-3">
                      <div className="text-[11px] text-[#617370]">Quick delivery hubs</div>
                      <div className="mt-2 grid grid-cols-2 gap-1.5">
                        {PINCODE_PRESETS.map((preset) => (
                          <button
                            key={preset.code}
                            type="button"
                            onClick={() => applyPincode(preset.code)}
                            className="rounded-lg border border-[#DCE5E2] bg-[#F6F8F7] px-2.5 py-2 text-left text-[11px] text-[#0B1716] transition-colors hover:border-[#0B6B63] hover:bg-[#ECF7F5]"
                          >
                            <span className="font-mono font-semibold text-[#0B6B63]">
                              {preset.code}
                            </span>{' '}
                            · {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Center: Architectural Inline Live Search Bar (Desktop) */}
          <div ref={searchRef} className="relative hidden flex-1 max-w-xl lg:block">
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#0B6B63]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={inlineQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  setInlineQuery(e.target.value);
                  setSearchFocused(true);
                }}
                aria-label="Search medicines, salts, or health concerns"
                placeholder="Search medicines, active salts (e.g. Metformin, CoQ10, SPF)..."
                className="h-10 w-full rounded-lg border border-[#CBD7D3] bg-[#F6F8F7]/90 pr-14 pl-10 text-xs text-[#0B1716] placeholder:text-[#617370] transition-all focus:border-[#0B6B63] focus:bg-white focus:shadow-[0_0_0_3px_rgba(20,184,166,0.16)]"
              />
              {inlineQuery ? (
                <button
                  type="button"
                  onClick={() => setInlineQuery('')}
                  aria-label="Clear search query"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-[#617370] hover:text-[#0B1716]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onOpenSearch}
                  aria-label="Open full search modal"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md border border-[#DCE5E2] bg-white px-1.5 py-0.5 font-mono text-[10px] text-[#617370] transition-colors hover:border-[#0B6B63]/40 hover:text-[#0B6B63]"
                >
                  ⌘K
                </button>
              )}
            </div>

            {/* Instant Search Results Dropdown */}
            <AnimatePresence>
              {searchFocused && inlineQuery.trim().length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16, ease: SWISS_EASE }}
                  data-testid="inline-search-results"
                  className="absolute top-full right-0 left-0 z-50 mt-2 overflow-hidden rounded-xl border border-[#DCE5E2] bg-white/98 shadow-[0_24px_48px_-16px_rgba(4,26,25,0.28)] backdrop-blur-xl"
                >
                  {inlineMatches.length === 0 ? (
                    <div className="px-4 py-5 text-center text-xs text-[#617370]">
                      No medicines found for &ldquo;{inlineQuery}&rdquo;.
                    </div>
                  ) : (
                    <ul className="divide-y divide-[#DCE5E2]/80">
                      {inlineMatches.map((item) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => {
                              onSelectProduct(item);
                              setSearchFocused(false);
                              setInlineQuery('');
                            }}
                            className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[#ECF7F5]"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="truncate text-xs font-semibold text-[#0B1716]">
                                  {item.name}
                                </span>
                                <span
                                  className={`font-mono text-[10px] font-medium ${
                                    item.type === 'Rx'
                                      ? 'text-amber-700'
                                      : 'text-[#0B6B63]'
                                  }`}
                                >
                                  {item.type}
                                </span>
                              </div>
                              <div className="mt-0.5 truncate text-[11px] text-[#617370]">
                                {item.molecule}
                              </div>
                            </div>
                            <div className="shrink-0 text-right font-mono tabular-nums">
                              <div className="text-xs font-semibold text-[#0B1716]">
                                {audienceMode === 'b2b'
                                  ? formatCurrency(item.b2bUnitPrice)
                                  : formatCurrency(item.price)}
                              </div>
                              <div className="text-[10px] text-[#617370]">
                                {item.packSize.split(' ').slice(0, 2).join(' ')}
                              </div>
                            </div>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right: Spring Segmented Role Switch + Search (mobile) + Admin + Bag/Quote */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Spring Animated Consumer / B2B Mode Toggle */}
            <div
              role="group"
              aria-label="Audience mode"
              className="hidden sm:inline-flex items-center rounded-lg border border-[#DCE5E2] bg-[#EEF3F1] p-0.5"
            >
              {(['consumer', 'b2b'] as const).map((mode) => {
                const isActive = audienceMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => onAudienceModeChange(mode)}
                    aria-pressed={isActive}
                    className={`relative whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? mode === 'b2b'
                          ? 'text-white'
                          : 'text-[#0B1716]'
                        : 'text-[#617370] hover:text-[#0B1716]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="header-audience-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className={`absolute inset-0 rounded-md shadow-xs ${
                          mode === 'b2b'
                            ? 'bg-gradient-to-r from-[#0B6B63] to-[#072E2B]'
                            : 'bg-white'
                        }`}
                      />
                    )}
                    <span className="relative z-10">
                      {mode === 'consumer' ? 'Consumer' : 'B2B'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Mobile/Tablet Search Modal Trigger */}
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Open global formulation search"
              className="glass-hover-subtle inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#DCE5E2] bg-white text-[#455755] hover:text-[#0B6B63] lg:hidden"
            >
              <Search className="h-4 w-4" />
            </button>

            {/* Admin Console Trigger */}
            <button
              type="button"
              onClick={onOpenAdmin}
              aria-label="Open Admin Management Panel"
              title="Admin Audit & Catalog Console"
              className="glass-hover-subtle hidden sm:inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#DCE5E2] bg-white text-[#455755] hover:text-[#0B6B63]"
            >
              <SlidersHorizontal className="h-4 w-4" />
            </button>

            {/* Primary Bag / Quote Drawer Trigger */}
            <button
              type="button"
              onClick={() => onOpenDrawer(audienceMode === 'b2b' ? 'rfq' : 'cart')}
              aria-label={
                audienceMode === 'b2b'
                  ? `Open wholesale quote drawer, ${quoteLineCount} items`
                  : `Open cart drawer, ${cartCount} items`
              }
              className="btn-glass-sheen hidden sm:inline-flex h-10 shrink-0 items-center gap-2 rounded-lg bg-gradient-to-r from-[#0B6B63] to-[#08544E] px-4 text-xs font-medium text-white whitespace-nowrap"
            >
              <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
              <span>{audienceMode === 'b2b' ? 'Quote' : 'Cart'}</span>
              <span
                data-testid="drawer-counter"
                className="inline-flex min-w-[18px] items-center justify-center rounded bg-white/15 px-1.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums"
              >
                {activeBadgeCount > 0 ? activeBadgeCount : totalDrawerCount}
              </span>
            </button>

            {/* Mobile Menu Sheet Trigger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#DCE5E2] bg-white text-[#0B1716] active:scale-95 lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <ScrollProgressBar />
      </header>

      {/* Non-Sticky Mobile App Location & Quick Search Bar (zero sticky height cost) */}
      <div className="border-b border-[#DCE5E2] bg-gradient-to-r from-[#062523] via-[#072E2B] to-[#083B37] px-3.5 py-2 text-white lg:hidden">
        <div className="flex items-center justify-between gap-2 text-xs">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="flex min-w-0 items-center gap-1.5 text-left"
          >
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D9B36C]" aria-hidden="true" />
            <span className="truncate font-medium text-[#E8F6F2]">
              {pincodeInfo.city}{' '}
              <span className="font-mono text-[11px] text-[#9BE3D3]">
                {pincodeInfo.pincode}
              </span>
            </span>
            <ChevronDown className="h-3 w-3 shrink-0 text-[#9BE3D3]" />
          </button>
          <span className="shrink-0 font-mono text-[10px] font-medium text-[#E2BC76]">
            {pincodeInfo.etaLabel}
          </span>
        </div>
      </div>

      {/* Spring-Animated Native-Feel Mobile Navigation Sheet */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex justify-end bg-[#041A19]/60 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
              className="flex h-full w-[88%] max-w-sm flex-col overflow-hidden bg-white shadow-2xl"
            >
              {/* Dark Obsidian Drawer Header */}
              <div className="obsidian-aurora-surface flex items-center justify-between px-5 py-4 text-white">
                <div>
                  <div className="font-display text-sm font-semibold tracking-[0.18em] text-white">
                    NUTRONIS
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] text-[#9BE3D3]">
                    Agartala HQ · WHO-GMP Portal
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close mobile menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white active:scale-95"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-4">
                {/* Mobile Pincode Switcher */}
                <div className="rounded-xl border border-[#DCE5E2] bg-[#F6F8F7] p-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 font-semibold text-[#0B1716]">
                      <MapPin className="h-3.5 w-3.5 text-[#0B6B63]" />
                      <span>
                        {pincodeInfo.pincode} · {pincodeInfo.city}
                      </span>
                    </span>
                    <span className="font-mono text-[10px] font-medium text-[#0B6B63]">
                      {pincodeInfo.etaLabel}
                    </span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {PINCODE_PRESETS.map((preset) => (
                      <button
                        key={preset.code}
                        type="button"
                        onClick={() => applyPincode(preset.code)}
                        className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                          pincodeInfo.pincode === preset.code
                            ? 'border-[#0B6B63] bg-[#0B6B63] text-white'
                            : 'border-[#DCE5E2] bg-white text-[#455755]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mobile Audience Switcher */}
                <div className="mt-3 flex items-center gap-1 rounded-xl border border-[#DCE5E2] bg-[#EEF3F1] p-1">
                  <button
                    type="button"
                    onClick={() => onAudienceModeChange('consumer')}
                    aria-pressed={audienceMode === 'consumer'}
                    className={`min-h-[40px] flex-1 rounded-lg text-xs font-semibold transition-colors ${
                      audienceMode === 'consumer'
                        ? 'bg-white text-[#0B1716] shadow-xs'
                        : 'text-[#455755]'
                    }`}
                  >
                    Consumer
                  </button>
                  <button
                    type="button"
                    onClick={() => onAudienceModeChange('b2b')}
                    aria-pressed={audienceMode === 'b2b'}
                    className={`min-h-[40px] flex-1 rounded-lg text-xs font-semibold transition-colors ${
                      audienceMode === 'b2b'
                        ? 'bg-[#0B6B63] text-white shadow-xs'
                        : 'text-[#455755]'
                    }`}
                  >
                    Healthcare / B2B
                  </button>
                </div>

                {/* Primary Navigation Rows (>= 44px touch targets) */}
                <nav
                  aria-label="Mobile"
                  className="mt-4 divide-y divide-[#DCE5E2]/70 rounded-xl border border-[#DCE5E2] bg-white"
                >
                  {[
                    { label: 'Medicines & Formulations', href: '#formulations' },
                    { label: 'Verify Batch COA', href: '#verify-batch' },
                    { label: 'WHO-GMP Science & Pipeline', href: '#science' },
                    {
                      label: 'B2B & Distributors',
                      href: '#partner-hub',
                      cb: onSelectB2bNav,
                    },
                    {
                      label: 'Doctors & HCP Portal',
                      href: '#partner-hub',
                      cb: onSelectHcpNav,
                    },
                    { label: 'Clinical FAQ', href: '#clinical-faq' },
                    { label: 'Agartala HQ & Timings', href: '#contact' },
                  ].map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => handleNavClick(item.cb)}
                      className="flex min-h-[48px] items-center justify-between px-4 text-sm font-medium text-[#0B1716] transition-colors active:bg-[#ECF7F5]"
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="h-4 w-4 text-[#8FA19D]" />
                    </a>
                  ))}
                </nav>

                {/* Utility Actions */}
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleNavClick(onOpenAdmin)}
                    className="min-h-[44px] rounded-xl border border-[#DCE5E2] bg-[#F6F8F7] px-3 text-center text-xs font-semibold text-[#0B1716] active:scale-95"
                  >
                    Admin Console
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavClick(onOpenPharmacovigilance)}
                    className="min-h-[44px] rounded-xl border border-[#0B6B63]/25 bg-[#ECF7F5] px-3 text-center text-xs font-semibold text-[#0B6B63] active:scale-95"
                  >
                    Safety Report
                  </button>
                </div>

                {/* Direct Call CTA */}
                <a
                  href={`tel:${hotlinePhone.replace(/[^+\d]/g, '')}`}
                  className="mt-3 flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#072E2B] px-4 text-xs font-semibold text-white active:scale-[0.98]"
                >
                  <PhoneCall className="h-3.5 w-3.5 text-[#D9B36C]" />
                  <span>Call Agartala HQ · {hotlinePhone}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Non-Sticky Architectural Obsidian Pharmacy Category Ribbon (Desktop) */}
      <div className="hidden border-b border-[#0B6B63]/30 bg-gradient-to-r from-[#052120] via-[#072E2B] to-[#062422] text-white lg:block">
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Pharmacy categories"
            className="flex items-center gap-6 overflow-x-auto no-scrollbar text-xs font-medium tracking-[0.01em]"
          >
            {CATEGORY_STRIP.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleCategoryJump(item.area)}
                className="nav-link-underline whitespace-nowrap shrink-0 py-1 text-[#D7EAE5]/90 transition-colors hover:text-white"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-5 border-l border-white/15 pl-5 text-xs font-medium tracking-[0.01em] text-[#B9DAD2]">
            <a href="#verify-batch" className="nav-link-underline whitespace-nowrap py-1 hover:text-white">
              Verify Batch
            </a>
            <a href="#science" className="nav-link-underline whitespace-nowrap py-1 hover:text-white">
              Science
            </a>
            <a
              href="#partner-hub"
              onClick={() => onSelectB2bNav()}
              className="nav-link-underline whitespace-nowrap py-1 hover:text-white"
            >
              Partners
            </a>
            <a href="#contact" className="nav-link-underline whitespace-nowrap py-1 text-[#E2BC76] hover:text-white">
              Agartala HQ
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

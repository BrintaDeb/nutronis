import React, { useEffect, useState } from 'react';
import {
  FileUp,
  Home,
  LayoutGrid,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { AudienceMode } from '../types/pharma';

interface MobileBottomNavProps {
  audienceMode: AudienceMode;
  cartCount: number;
  quoteLineCount: number;
  onOpenQuickRx: () => void;
  onOpenDrawer: (tab?: 'cart' | 'rfq') => void;
}

type NavTabId = 'home' | 'shop' | 'rx' | 'verify' | 'bag';

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  audienceMode,
  cartCount,
  quoteLineCount,
  onOpenQuickRx,
  onOpenDrawer,
}) => {
  const [activeTab, setActiveTab] = useState<NavTabId>('home');

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const catalogTop =
        (document.getElementById('formulations')?.offsetTop ?? 700) - 180;
      const verifyTop =
        (document.getElementById('verify-batch')?.offsetTop ?? 2400) - 220;

      if (y >= verifyTop) {
        setActiveTab('verify');
      } else if (y >= catalogTop) {
        setActiveTab('shop');
      } else {
        setActiveTab('home');
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const badgeCount = audienceMode === 'b2b' ? quoteLineCount : cartCount;
  const totalCount = cartCount + quoteLineCount;
  const displayCount = badgeCount > 0 ? badgeCount : totalCount;

  const jumpTo = (id: string, tab: NavTabId) => {
    setActiveTab(tab);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      aria-label="Mobile quick navigation"
      data-testid="mobile-bottom-nav"
      className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#DCE5E2]/90 bg-white/92 shadow-[0_-10px_28px_-14px_rgba(4,26,25,0.22)] backdrop-blur-xl pb-safe lg:hidden"
    >
      <div className="mx-auto grid h-[58px] max-w-md grid-cols-5 items-center px-1">
        <button
          type="button"
          onClick={() => jumpTo('top', 'home')}
          className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-lg text-[10px] font-medium transition-colors active:scale-95 ${
            activeTab === 'home' ? 'text-[#0B6B63]' : 'text-[#5A6D6A]'
          }`}
        >
          <Home className="h-[19px] w-[19px]" aria-hidden="true" />
          <span>Home</span>
        </button>

        <button
          type="button"
          onClick={() => jumpTo('formulations', 'shop')}
          className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-lg text-[10px] font-medium transition-colors active:scale-95 ${
            activeTab === 'shop' ? 'text-[#0B6B63]' : 'text-[#5A6D6A]'
          }`}
        >
          <LayoutGrid className="h-[19px] w-[19px]" aria-hidden="true" />
          <span>Shop</span>
        </button>

        <button
          type="button"
          onClick={onOpenQuickRx}
          aria-label="Upload prescription"
          className="flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-lg text-[10px] font-semibold text-[#072E2B] transition-transform active:scale-95"
        >
          <span className="inline-flex h-7 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#0B6B63] to-[#072E2B] text-white shadow-[0_6px_14px_-6px_rgba(7,46,43,0.65)]">
            <FileUp className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="leading-none">Rx Upload</span>
        </button>

        <button
          type="button"
          onClick={() => jumpTo('verify-batch', 'verify')}
          className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-lg text-[10px] font-medium transition-colors active:scale-95 ${
            activeTab === 'verify' ? 'text-[#0B6B63]' : 'text-[#5A6D6A]'
          }`}
        >
          <ShieldCheck className="h-[19px] w-[19px]" aria-hidden="true" />
          <span>Verify</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenDrawer(audienceMode === 'b2b' ? 'rfq' : 'cart')}
          aria-label={
            audienceMode === 'b2b'
              ? `Open wholesale quote, ${displayCount} items`
              : `Open cart, ${displayCount} items`
          }
          className="relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-lg text-[10px] font-medium text-[#5A6D6A] transition-colors hover:text-[#0B6B63] active:scale-95"
        >
          <span className="relative">
            <ShoppingBag className="h-[19px] w-[19px]" aria-hidden="true" />
            {displayCount > 0 && (
              <span
                data-testid="mobile-nav-badge"
                className="absolute -top-1.5 -right-2.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#0B6B63] px-1 font-mono text-[9px] font-semibold text-white tabular-nums"
              >
                {displayCount}
              </span>
            )}
          </span>
          <span>{audienceMode === 'b2b' ? 'Quote' : 'Cart'}</span>
        </button>
      </div>
    </nav>
  );
};

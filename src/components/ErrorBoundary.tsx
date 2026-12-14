import React from 'react';
import { RefreshCw, ShieldAlert } from 'lucide-react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error): void {
    // Keep error reporting clean without exposing sensitive internals to UI
    console.error('Nutronis UI recovery triggered:', error.message);
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleResetCacheAndReload = () => {
    try {
      window.localStorage.removeItem('nutronis_admin_state_v3');
    } catch {
      // Ignore storage access errors in restricted modes
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#F6F8F7] px-4 text-[#0B1716]">
          <div className="w-full max-w-md rounded-2xl border border-[#DCE5E2] bg-white p-7 text-center shadow-lg">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#072E2B] text-[#7DD3C0]">
              <ShieldAlert className="h-5 w-5" aria-hidden="true" />
            </div>
            <h1 className="mt-4 font-serif text-2xl font-medium text-[#0B1716]">
              Storefront Recovery
            </h1>
            <p className="mt-2 text-sm text-[#455755]">
              An unexpected display issue occurred. Reload the page or reset local cache to restore the Nutronis clinical portal.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={this.handleReload}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#072E2B] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#0B6B63]"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reload Storefront</span>
              </button>
              <button
                type="button"
                onClick={this.handleResetCacheAndReload}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#CBD7D3] bg-[#F6F8F7] px-5 text-xs font-semibold text-[#0B1716] transition-colors hover:border-[#0B6B63]/40 hover:bg-white"
              >
                Reset Local Cache
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

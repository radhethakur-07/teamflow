import React from 'react';
import { AlertTriangle, RefreshCw, Home, ChevronDown, ChevronUp } from 'lucide-react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      showDetails: false,
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    console.error('[TeamFlow Application ErrorBoundary caught exception]:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
      showDetails: false,
    });
  };

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback({
          error: this.state.error,
          resetErrorBoundary: this.handleReset,
        });
      }

      return (
        <div className="min-h-[400px] w-full flex items-center justify-center p-6 bg-paper-50 text-left">
          <div className="w-full max-w-lg bg-white border-2 border-ink rounded-3xl shadow-clay-lg p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-4 pb-4 border-b-2 border-ink">
              <div className="w-12 h-12 bg-crimson-500 border-2 border-ink rounded-2xl shadow-clay-sm -rotate-3 flex items-center justify-center text-white shrink-0">
                <AlertTriangle className="w-6 h-6 stroke-[2.5]" />
              </div>
              <h2 className="text-xl font-display uppercase text-ink tracking-tight">
                Render fault encountered
              </h2>
            </div>

            <p className="text-sm font-medium text-ink-600 leading-relaxed">
              We hit an unexpected display failure while rendering this view. Your workspace data and active session remain intact.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={this.handleReset}
                className="inline-flex items-center gap-2 px-4 py-2 border-2 border-ink rounded-xl bg-signal hover:bg-signal-600 text-ink font-heading font-bold uppercase text-xs shadow-clay-signal active:shadow-clay-pressed transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Retry View</span>
              </button>

              <button
                type="button"
                onClick={this.handleReload}
                className="inline-flex items-center gap-2 px-4 py-2 border-2 border-ink rounded-xl bg-paper-100 hover:bg-ochre-100 text-ink font-heading font-bold uppercase text-xs shadow-clay-xs active:shadow-clay-pressed transition-all"
              >
                <span>Reload App</span>
              </button>

              <a
                href="/dashboard"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono font-bold uppercase text-ink hover:text-signal transition-colors ml-auto"
              >
                <Home className="w-3.5 h-3.5 stroke-[2.25]" />
                <span>Dashboard</span>
              </a>
            </div>

            {/* Collapsible Error Diagnostics */}
            <div className="pt-3 border-t-2 border-ink">
              <button
                type="button"
                onClick={() => this.setState((prev) => ({ showDetails: !prev.showDetails }))}
                className="flex items-center justify-between w-full text-xs font-mono font-bold uppercase text-ink-500 hover:text-ink py-1 transition-colors"
              >
                <span>Diagnostic Stack</span>
                {this.state.showDetails ? (
                  <ChevronUp className="w-4 h-4 stroke-[2.5]" />
                ) : (
                  <ChevronDown className="w-4 h-4 stroke-[2.5]" />
                )}
              </button>

              {this.state.showDetails && (
                <div className="mt-2 p-3.5 bg-ink text-paper-50 border-2 border-ink rounded-2xl shadow-clay-sm font-mono text-[11px] overflow-x-auto space-y-2">
                  <div className="text-signal font-bold">
                    {this.state.error?.toString()}
                  </div>
                  {this.state.errorInfo?.componentStack && (
                    <pre className="text-paper-300 whitespace-pre-wrap text-[10px] max-h-40 overflow-y-auto">
                      {this.state.errorInfo.componentStack}
                    </pre>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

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
        <div className="min-h-[400px] w-full flex items-center justify-center p-6 mat-washi text-left">
          <div className="w-full max-w-lg bg-cream-50 border-2 border-forest-900 rounded-none p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-3.5 pb-4 border-b border-forest-900/15">
              <div className="w-11 h-11 mat-sakura-petal border-[1.5px] border-forest-900 text-sakura-700 shape-chamfer flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5 stroke-[1.9]" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-display font-bold text-forest-900">
                Something went wrong displaying this view
              </h2>
            </div>

            <p className="text-sm text-ink-600 leading-relaxed">
              We ran into an unexpected display issue while rendering this section. Your workspace data and active session remain safe.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={this.handleReset}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[2px] bg-forest-900 hover:bg-forest-700 text-cream font-sans font-bold text-xs uppercase tracking-[0.06em] transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5 stroke-[2]" aria-hidden="true" />
                <span>Try Again</span>
              </button>

              <button
                type="button"
                onClick={this.handleReload}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[2px] border-[1.5px] border-forest-900 bg-cream-50 hover:bg-peach-100 text-forest-900 font-sans font-bold text-xs uppercase tracking-[0.06em] transition-colors"
              >
                <span>Reload Studio</span>
              </button>

              <a
                href="/dashboard"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold uppercase tracking-[0.06em] text-forest-700 hover:text-forest-900 transition-colors ml-auto"
              >
                <Home className="w-3.5 h-3.5 stroke-[2]" aria-hidden="true" />
                <span>Back to Dashboard</span>
              </a>
            </div>

            {/* Collapsible Error Diagnostics */}
            <div className="pt-3 border-t border-forest-900/15">
              <button
                type="button"
                onClick={() => this.setState((prev) => ({ showDetails: !prev.showDetails }))}
                className="flex items-center justify-between w-full text-xs font-medium text-ink-500 hover:text-forest-900 py-1 transition-colors"
              >
                <span>Diagnostic details</span>
                {this.state.showDetails ? (
                  <ChevronUp className="w-4 h-4 stroke-[2]" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4 stroke-[2]" aria-hidden="true" />
                )}
              </button>

              {this.state.showDetails && this.state.error && (
                <pre className="mt-2 p-3 bg-forest-950 text-cream rounded-none text-xs font-mono overflow-x-auto leading-relaxed">
                  {this.state.error.toString()}
                </pre>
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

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
    console.error('[TeamFlow ErrorBoundary]:', error, errorInfo);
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
        <div className="min-h-[420px] w-full flex items-center justify-center p-6 bg-bone text-left">
          <div className="w-full max-w-lg bg-stone-50 border border-stone-400 rounded-[12px] shadow-soft p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-3.5 pb-4 border-b border-stone-300">
              <div className="w-10 h-10 bg-vermilion-100 border border-vermilion/30 text-vermilion rounded-[8px] flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5 stroke-[1.9]" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-display font-bold text-ink">
                Unable to render this view
              </h2>
            </div>

            <p className="text-sm text-ink-600 leading-relaxed">
              An unexpected error interrupted this screen. Your workspace records and session are still intact.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={this.handleReset}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[8px] bg-vermilion hover:bg-vermilion-700 text-bone font-sans font-semibold text-xs shadow-xs transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5 stroke-[2]" aria-hidden="true" />
                <span>Retry View</span>
              </button>

              <button
                type="button"
                onClick={this.handleReload}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[8px] border border-stone-400 bg-stone-100 hover:bg-stone-200 text-ink font-sans font-semibold text-xs transition-colors"
              >
                <span>Reload Application</span>
              </button>

              <a
                href="/dashboard"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-petrol hover:text-ink transition-colors ml-auto"
              >
                <Home className="w-3.5 h-3.5 stroke-[2]" aria-hidden="true" />
                <span>Dashboard</span>
              </a>
            </div>

            <div className="pt-3 border-t border-stone-300">
              <button
                type="button"
                onClick={() => this.setState((prev) => ({ showDetails: !prev.showDetails }))}
                className="flex items-center justify-between w-full text-xs font-medium text-ink-500 hover:text-ink py-1 transition-colors"
              >
                <span>Error summary</span>
                {this.state.showDetails ? (
                  <ChevronUp className="w-4 h-4 stroke-[2]" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4 stroke-[2]" aria-hidden="true" />
                )}
              </button>

              {this.state.showDetails && this.state.error && (
                <pre className="mt-2 p-3 bg-ink text-bone rounded-[8px] text-xs font-mono overflow-x-auto leading-relaxed">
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

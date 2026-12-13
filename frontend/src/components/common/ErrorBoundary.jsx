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
          <div className="w-full max-w-lg bg-white border border-paper-200 rounded-2xl shadow-soft p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-3.5 pb-4 border-b border-paper-200">
              <div className="w-11 h-11 bg-crimson-50 text-crimson-600 rounded-xl flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5 stroke-[2]" />
              </div>
              <h2 className="text-lg font-heading font-bold text-ink">
                Something went wrong displaying this view
              </h2>
            </div>

            <p className="text-sm text-ink-600 leading-relaxed">
              We ran into an unexpected display error while rendering this section. Your workspace data and active session remain safe.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={this.handleReset}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-signal hover:bg-signal-600 text-white font-heading font-semibold text-xs shadow-xs transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5 stroke-[2]" />
                <span>Try Again</span>
              </button>

              <button
                type="button"
                onClick={this.handleReload}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-paper-200 bg-white hover:bg-paper-50 text-ink font-heading font-semibold text-xs shadow-xs transition-colors"
              >
                <span>Reload App</span>
              </button>

              <a
                href="/dashboard"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-ink-600 hover:text-signal transition-colors ml-auto"
              >
                <Home className="w-3.5 h-3.5 stroke-[2]" />
                <span>Back to Dashboard</span>
              </a>
            </div>

            {/* Collapsible Error Diagnostics */}
            <div className="pt-3 border-t border-paper-200">
              <button
                type="button"
                onClick={() => this.setState((prev) => ({ showDetails: !prev.showDetails }))}
                className="flex items-center justify-between w-full text-xs font-medium text-ink-500 hover:text-ink py-1 transition-colors"
              >
                <span>Technical details</span>
                {this.state.showDetails ? (
                  <ChevronUp className="w-4 h-4 stroke-[2]" />
                ) : (
                  <ChevronDown className="w-4 h-4 stroke-[2]" />
                )}
              </button>

              {this.state.showDetails && (
                <div className="mt-2 p-3.5 bg-ink text-paper-50 rounded-xl font-mono text-[11px] overflow-x-auto space-y-2">
                  <div className="text-peach-400 font-semibold">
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

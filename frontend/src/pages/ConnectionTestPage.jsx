import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Server,
  Database,
  Activity,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Clock,
  ShieldCheck,
  Layers,
  Code,
} from 'lucide-react';
import { checkBackendConnection } from '../store/slices/systemSlice.js';
import Button from '../components/common/Button.jsx';
import Badge from '../components/common/Badge.jsx';
import Card from '../components/common/Card.jsx';

export const ConnectionTestPage = () => {
  const dispatch = useDispatch();
  const { status, healthData, latencyMs, error, lastChecked } = useSelector(
    (state) => state.system
  );
  const [showRawJson, setShowRawJson] = useState(false);

  useEffect(() => {
    dispatch(checkBackendConnection());
  }, [dispatch]);

  const handleTestConnection = () => {
    dispatch(checkBackendConnection());
  };

  const isConnected = status === 'succeeded';
  const isTesting = status === 'loading';

  return (
    <div className="min-h-screen bg-paper-50 text-ink px-4 py-8 md:py-10 text-left">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-paper-200">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 bg-signal rounded-xl text-white flex items-center justify-center font-heading font-bold text-base shadow-xs">
              TF
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-2xl font-heading font-bold text-ink">
                  Infrastructure Status
                </h1>
                <Badge variant="ink" size="sm">
                  Live Probe
                </Badge>
              </div>
              <p className="text-xs text-ink-500 mt-0.5">
                API health, CORS negotiation, and MongoDB Atlas connectivity
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {isConnected ? (
              <Badge variant="forest" size="md" dot>
                Backend Online
              </Badge>
            ) : isTesting ? (
              <Badge variant="ochre" size="md" dot>
                Probing...
              </Badge>
            ) : (
              <Badge variant="crimson" size="md" dot>
                Offline
              </Badge>
            )}

            <Button
              variant="primary"
              size="sm"
              leftIcon={RefreshCw}
              isLoading={isTesting}
              onClick={handleTestConnection}
            >
              Run Probe
            </Button>
          </div>
        </header>

        {/* Live Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Status Metric */}
          <Card padding="md" className="space-y-3">
            <div className="flex items-center justify-between text-ink-500">
              <span className="text-xs font-medium">
                REST API Status
              </span>
              <div className="w-8 h-8 rounded-lg bg-signal-50 text-signal flex items-center justify-center">
                <Server className="w-4 h-4 stroke-[2]" />
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              {isConnected ? (
                <CheckCircle2 className="w-5 h-5 text-forest-500 flex-shrink-0 stroke-[2]" />
              ) : (
                <XCircle className="w-5 h-5 text-crimson-500 flex-shrink-0 stroke-[2]" />
              )}
              <span className="text-xl font-heading font-bold text-ink">
                {isConnected ? 'Operational' : isTesting ? 'Testing...' : 'Offline'}
              </span>
            </div>
            <div className="text-xs text-ink-500 pt-2 border-t border-paper-200 flex justify-between">
              <span>Endpoint:</span>
              <code className="text-ink font-medium">/api/health</code>
            </div>
          </Card>

          {/* Latency Metric */}
          <Card padding="md" className="space-y-3">
            <div className="flex items-center justify-between text-ink-500">
              <span className="text-xs font-medium">
                Round-Trip Latency
              </span>
              <div className="w-8 h-8 rounded-lg bg-ochre-50 text-ochre-600 flex items-center justify-center">
                <Activity className="w-4 h-4 stroke-[2]" />
              </div>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-heading font-bold text-ink tabular-nums">
                {latencyMs !== null ? latencyMs : '--'}
              </span>
              <span className="text-xs font-mono text-ink-500">ms</span>
            </div>
            <div className="text-xs text-ink-500 pt-2 border-t border-paper-200 flex justify-between">
              <span>Checked:</span>
              <span className="font-mono text-ink">
                {lastChecked ? new Date(lastChecked).toLocaleTimeString() : 'Never'}
              </span>
            </div>
          </Card>

          {/* Database Metric */}
          <Card padding="md" className="space-y-3">
            <div className="flex items-center justify-between text-ink-500">
              <span className="text-xs font-medium">
                Database Service
              </span>
              <div className="w-8 h-8 rounded-lg bg-cobalt-50 text-cobalt-600 flex items-center justify-center">
                <Database className="w-4 h-4 stroke-[2]" />
              </div>
            </div>
            <div>
              <span className="text-xl font-heading font-bold text-ink capitalize">
                {healthData?.services?.database ||
                  (isConnected ? 'Connected' : 'Unavailable')}
              </span>
            </div>
            <div className="text-xs text-ink-500 pt-2 border-t border-paper-200 flex justify-between">
              <span>Driver:</span>
              <span className="font-medium text-ink">Mongoose / Atlas</span>
            </div>
          </Card>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="bg-crimson-50 border border-crimson-200 rounded-xl p-4 flex items-start gap-3">
            <XCircle className="w-5 h-5 text-crimson-600 flex-shrink-0 mt-0.5 stroke-[2]" />
            <div className="text-sm">
              <p className="font-heading font-semibold text-crimson-700">
                Connection Probe Failed
              </p>
              <p className="text-ink-700 mt-0.5 text-xs">{error}</p>
              <p className="text-xs font-mono text-ink-500 mt-1.5">
                Target URL: <code className="font-semibold text-ink">{import.meta.env.VITE_API_URL || '/api'}</code>
              </p>
            </div>
          </div>
        )}

        {/* Runtime Specification */}
        <Card padding="none" elevation="sm">
          <div className="px-6 py-4 bg-paper-50/70 border-b border-paper-200 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-signal stroke-[2]" />
              <h3 className="font-heading font-semibold text-xs text-ink">
                Active Runtime &amp; Server Info
              </h3>
            </div>
            {healthData?.uptime && (
              <span className="text-xs font-mono text-ink-500 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 stroke-[2]" />
                Uptime: <strong className="text-ink">{healthData.uptime}</strong>
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-b border-paper-200 divide-y md:divide-y-0 md:divide-x divide-paper-200 text-sm">
            <div className="p-4 space-y-1">
              <span className="text-xs font-medium text-ink-500">
                Frontend Stack
              </span>
              <p className="text-ink font-heading font-semibold">
                React 18 + Vite
              </p>
              <p className="text-xs text-ink-500">
                Axios, Redux Toolkit, and Socket.IO Client
              </p>
            </div>

            <div className="p-4 space-y-1">
              <span className="text-xs font-medium text-ink-500">
                Backend Runtime
              </span>
              <p className="text-ink font-heading font-semibold">
                Node.js {healthData?.meta?.nodeVersion || 'v20+'} &amp; Express.js
              </p>
              <p className="text-xs font-mono text-ink-500">
                Mode: {String(healthData?.environment || 'production')} &bull; Mem:{' '}
                {healthData?.meta?.memoryUsageMb || '--'} MB
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-b border-paper-200 divide-y md:divide-y-0 md:divide-x divide-paper-200 text-sm">
            <div className="p-4 space-y-1">
              <span className="text-xs font-medium text-ink-500">
                Configured API Target
              </span>
              <code className="text-xs font-mono font-semibold text-signal block truncate">
                {import.meta.env.VITE_API_URL || '/api'}
              </code>
            </div>

            <div className="p-4 space-y-1">
              <span className="text-xs font-medium text-ink-500">
                Transport Security
              </span>
              <p className="text-xs font-medium text-ink flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-forest-500 stroke-[2]" />
                Helmet, CORS whitelist &amp; rate limiting active
              </p>
            </div>
          </div>

          {/* Toggle Raw JSON Response */}
          <div className="p-4 bg-paper-50/40">
            <button
              type="button"
              onClick={() => setShowRawJson(!showRawJson)}
              className="text-xs font-medium text-ink-600 hover:text-signal flex items-center gap-1.5 transition-colors"
            >
              <Code className="w-4 h-4 stroke-[2]" />
              {showRawJson
                ? 'Hide raw health payload'
                : 'Inspect raw health payload'}
            </button>

            {showRawJson && (
              <pre className="mt-3 p-4 bg-ink text-paper-50 rounded-xl text-xs font-mono overflow-x-auto">
                {JSON.stringify(
                  healthData || { error: error || 'No payload received' },
                  null,
                  2
                )}
              </pre>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ConnectionTestPage;

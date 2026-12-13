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
import { BrandMark } from '../components/common/BotanicalMotifs.jsx';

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
    <div className="min-h-screen bg-washi-grain text-ink px-4 py-8 md:py-10 text-left">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Canopy Status Header Banner */}
        <header className="bg-forest-emerald-grad pattern-seigaiha-dark text-cream border-2 border-forest-950 rounded-3xl p-6 sm:p-7 shadow-elevated flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <BrandMark size={42} variant="sakura" />
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-cream">
                  Infrastructure{' '}
                  <span className="font-editorial italic font-normal text-sakura-200 text-[1.12em]">
                    Status
                  </span>
                </h1>
                <Badge variant="sakura" size="sm">
                  Live Probe
                </Badge>
              </div>
              <p className="text-xs text-peach-100/90 mt-0.5 font-medium">
                API health, CORS negotiation, and MongoDB Atlas connectivity
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {isConnected ? (
              <Badge variant="peach" size="md" dot>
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
              variant="sakura"
              size="sm"
              leftIcon={RefreshCw}
              isLoading={isTesting}
              onClick={handleTestConnection}
            >
              Run Probe
            </Button>
          </div>
        </header>

        {/* Live Telemetry Colorful Bento Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Status Metric — Deep Forest Card */}
          <Card padding="md" tone="forest" className="space-y-3">
            <div className="flex items-center justify-between text-peach-100">
              <span className="text-xs font-bold">REST API Status</span>
              <div className="w-8 h-8 rounded-xl bg-sakura-200 text-forest-900 flex items-center justify-center">
                <Server className="w-4 h-4 stroke-[2]" />
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              {isConnected ? (
                <CheckCircle2 className="w-5 h-5 text-sakura-200 flex-shrink-0 stroke-[2]" />
              ) : (
                <XCircle className="w-5 h-5 text-sakura-200 flex-shrink-0 stroke-[2]" />
              )}
              <span className="text-2xl font-display font-bold text-cream">
                {isConnected ? 'Operational' : isTesting ? 'Testing...' : 'Offline'}
              </span>
            </div>
            <div className="text-xs text-peach-100/85 pt-2 border-t border-sakura-200/20 flex justify-between">
              <span>Endpoint:</span>
              <code className="text-sakura-200 font-semibold">/api/health</code>
            </div>
          </Card>

          {/* Latency Metric — Sakura Peach Sunset Card */}
          <Card padding="md" tone="sakura" elevation="postal" className="space-y-3">
            <div className="flex items-center justify-between text-forest-900">
              <span className="text-xs font-bold">Round-Trip Latency</span>
              <div className="w-8 h-8 rounded-xl bg-forest-900 text-sakura-200 flex items-center justify-center">
                <Activity className="w-4 h-4 stroke-[2]" />
              </div>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-4xl font-display font-bold text-forest-900 tabular-nums leading-none">
                {latencyMs !== null ? latencyMs : '--'}
              </span>
              <span className="text-xs font-mono font-bold text-forest-900/75">ms</span>
            </div>
            <div className="text-xs text-forest-900/80 pt-2 border-t border-forest-900/15 flex justify-between">
              <span>Checked:</span>
              <span className="font-mono font-bold text-forest-900">
                {lastChecked ? new Date(lastChecked).toLocaleTimeString() : 'Never'}
              </span>
            </div>
          </Card>

          {/* Database Metric — Sage Botanical Card */}
          <Card padding="md" tone="sage" className="space-y-3">
            <div className="flex items-center justify-between text-forest-950">
              <span className="text-xs font-bold">Database Service</span>
              <div className="w-8 h-8 rounded-xl bg-forest-950 text-cream flex items-center justify-center">
                <Database className="w-4 h-4 stroke-[2]" />
              </div>
            </div>
            <div>
              <span className="text-2xl font-display font-bold text-forest-950 capitalize">
                {healthData?.services?.database ||
                  (isConnected ? 'Connected' : 'Unavailable')}
              </span>
            </div>
            <div className="text-xs text-forest-950/80 pt-2 border-t border-forest-950/15 flex justify-between">
              <span>Driver:</span>
              <span className="font-bold text-forest-950">Mongoose / Atlas</span>
            </div>
          </Card>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="bg-crimson-100 border-2 border-crimson-500 rounded-2xl p-4 flex items-start gap-3 shadow-xs">
            <XCircle className="w-5 h-5 text-crimson-700 flex-shrink-0 mt-0.5 stroke-[2]" />
            <div className="text-sm">
              <p className="font-display font-bold text-crimson-700">
                Connection Probe Failed
              </p>
              <p className="text-crimson-700/90 mt-0.5 text-xs font-medium">{error}</p>
              <p className="text-xs font-mono text-crimson-700 mt-1.5">
                Target URL: <code className="font-bold">{import.meta.env.VITE_API_URL || '/api'}</code>
              </p>
            </div>
          </div>
        )}

        {/* Runtime Specification */}
        <Card padding="none" tone="postal" elevation="postal">
          <div className="px-6 py-4 bg-peach-cream-grad/75 border-b border-cream-300 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-forest-900 stroke-[2]" />
              <h3 className="font-display font-bold text-base text-forest-900">
                Active Runtime &amp; Server Info
              </h3>
            </div>
            {healthData?.uptime && (
              <span className="text-xs font-mono text-forest-900 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 stroke-[2]" />
                Uptime: <strong className="text-forest-900">{healthData.uptime}</strong>
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-b border-cream-300 divide-y md:divide-y-0 md:divide-x divide-cream-300 text-sm">
            <div className="p-5 space-y-1">
              <span className="text-xs font-semibold text-ink-500">
                Frontend Stack
              </span>
              <p className="text-forest-900 font-display font-bold text-lg">
                React 18 + Vite
              </p>
              <p className="text-xs text-ink-600">
                Axios, Redux Toolkit, and Socket.IO Client
              </p>
            </div>

            <div className="p-5 space-y-1">
              <span className="text-xs font-semibold text-ink-500">
                Backend Runtime
              </span>
              <p className="text-forest-900 font-display font-bold text-lg">
                Node.js {healthData?.meta?.nodeVersion || 'v20+'} &amp; Express.js
              </p>
              <p className="text-xs font-mono text-ink-600">
                Mode: {String(healthData?.environment || 'production')} &bull; Mem:{' '}
                {healthData?.meta?.memoryUsageMb || '--'} MB
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-b border-cream-300 divide-y md:divide-y-0 md:divide-x divide-cream-300 text-sm">
            <div className="p-5 space-y-1">
              <span className="text-xs font-semibold text-ink-500">
                Configured API Target
              </span>
              <code className="text-xs font-mono font-bold text-forest-700 block truncate">
                {import.meta.env.VITE_API_URL || '/api'}
              </code>
            </div>

            <div className="p-5 space-y-1">
              <span className="text-xs font-semibold text-ink-500">
                Transport Security
              </span>
              <p className="text-xs font-bold text-forest-900 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-forest-700 stroke-[2]" />
                Helmet, CORS whitelist &amp; rate limiting active
              </p>
            </div>
          </div>

          {/* Toggle Raw JSON Response */}
          <div className="p-4 px-6 bg-cream-200/70">
            <button
              type="button"
              onClick={() => setShowRawJson(!showRawJson)}
              className="text-xs font-bold text-forest-900 hover:text-sakura-700 flex items-center gap-1.5 transition-colors"
            >
              <Code className="w-4 h-4 stroke-[2]" />
              {showRawJson
                ? 'Hide raw health payload'
                : 'Inspect raw health payload'}
            </button>

            {showRawJson && (
              <pre className="mt-3 p-4 bg-forest-950 text-cream rounded-xl text-xs font-mono overflow-x-auto">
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

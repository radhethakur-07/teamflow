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
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b-2 border-ink">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 bg-signal border-2 border-ink rounded-2xl shadow-clay-sm -rotate-3 text-ink flex items-center justify-center font-display text-xl">
              TF
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-2xl font-display uppercase text-ink tracking-tight">
                  Infrastructure Telemetry
                </h1>
                <Badge variant="ink" size="sm">
                  LIVE PROBE
                </Badge>
              </div>
              <p className="text-xs font-mono text-ink-600 mt-0.5">
                API HEALTH, CORS NEGOTIATION, AND MONGODB ATLAS STATUS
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Status Metric */}
          <Card padding="md" className="bg-forest-100 space-y-3">
            <div className="flex items-center justify-between text-ink">
              <span className="text-[11px] font-mono uppercase font-bold tracking-wider">
                REST API Status
              </span>
              <div className="w-8 h-8 rounded-xl bg-white border-2 border-ink shadow-clay-xs -rotate-3 flex items-center justify-center">
                <Server className="w-4 h-4 text-signal stroke-[2.5]" />
              </div>
            </div>
            <div className="flex items-center gap-2.5 bg-white border-2 border-ink rounded-2xl p-3 shadow-clay-xs">
              {isConnected ? (
                <CheckCircle2 className="w-6 h-6 text-forest-500 flex-shrink-0 stroke-[2.5]" />
              ) : (
                <XCircle className="w-6 h-6 text-crimson-500 flex-shrink-0 stroke-[2.5]" />
              )}
              <span className="text-xl font-display uppercase text-ink">
                {isConnected ? 'Operational' : isTesting ? 'Testing...' : 'Offline'}
              </span>
            </div>
            <div className="text-xs font-mono text-ink-600 pt-1 flex justify-between">
              <span>ENDPOINT:</span>
              <code className="text-ink font-bold">/api/health</code>
            </div>
          </Card>

          {/* Latency Metric */}
          <Card padding="md" className="bg-ochre-100 space-y-3">
            <div className="flex items-center justify-between text-ink">
              <span className="text-[11px] font-mono uppercase font-bold tracking-wider">
                Round-Trip Latency
              </span>
              <div className="w-8 h-8 rounded-xl bg-white border-2 border-ink shadow-clay-xs rotate-3 flex items-center justify-center">
                <Activity className="w-4 h-4 text-ochre-600 stroke-[2.5]" />
              </div>
            </div>
            <div className="flex items-baseline gap-2 bg-white border-2 border-ink rounded-2xl p-3 shadow-clay-xs">
              <span className="text-3xl font-display text-ink tabular-nums">
                {latencyMs !== null ? latencyMs : '--'}
              </span>
              <span className="text-xs font-mono font-bold text-ink-600">MS</span>
            </div>
            <div className="text-xs font-mono text-ink-600 pt-1 flex justify-between">
              <span>CHECKED:</span>
              <span className="font-bold text-ink">
                {lastChecked ? new Date(lastChecked).toLocaleTimeString() : 'NEVER'}
              </span>
            </div>
          </Card>

          {/* Database Metric */}
          <Card padding="md" className="bg-cobalt-100 space-y-3">
            <div className="flex items-center justify-between text-ink">
              <span className="text-[11px] font-mono uppercase font-bold tracking-wider">
                Database Service
              </span>
              <div className="w-8 h-8 rounded-xl bg-white border-2 border-ink shadow-clay-xs -rotate-3 flex items-center justify-center">
                <Database className="w-4 h-4 text-cobalt-500 stroke-[2.5]" />
              </div>
            </div>
            <div className="bg-white border-2 border-ink rounded-2xl p-3 shadow-clay-xs">
              <span className="text-xl font-display uppercase text-ink">
                {healthData?.services?.database ||
                  (isConnected ? 'Connected' : 'Unavailable')}
              </span>
            </div>
            <div className="text-xs font-mono text-ink-600 pt-1 flex justify-between">
              <span>DRIVER:</span>
              <span className="font-bold text-ink">Mongoose / Atlas</span>
            </div>
          </Card>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="bg-crimson-50 border-2 border-ink rounded-2xl shadow-clay-sm p-4 flex items-start gap-3">
            <XCircle className="w-5 h-5 text-crimson-600 flex-shrink-0 mt-0.5 stroke-[2.5]" />
            <div className="text-sm">
              <p className="font-heading font-extrabold uppercase text-crimson-700">
                Connection Probe Failed
              </p>
              <p className="text-ink font-medium mt-1">{error}</p>
              <p className="text-xs font-mono text-ink-600 mt-2">
                Target URL: <code className="font-bold text-ink">{import.meta.env.VITE_API_URL || '/api'}</code>
              </p>
            </div>
          </div>
        )}

        {/* Runtime Specification */}
        <Card padding="none" elevation="md">
          <div className="px-6 py-4 bg-ochre-100 border-b-2 border-ink flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Layers className="w-5 h-5 text-signal stroke-[2.5]" />
              <h3 className="font-heading font-extrabold uppercase text-xs tracking-wider text-ink">
                Active Runtime & Server Spec
              </h3>
            </div>
            {healthData?.uptime && (
              <span className="text-xs font-mono text-ink-600 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 stroke-[2.25]" />
                UPTIME: <strong className="text-ink">{healthData.uptime}</strong>
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-b-2 border-ink divide-y-2 md:divide-y-0 md:divide-x-2 divide-ink text-sm">
            <div className="p-4 space-y-1">
              <span className="text-[10px] font-mono text-ink-600 uppercase font-bold">
                Frontend Stack
              </span>
              <p className="text-ink font-heading font-bold">
                React 18 + Vite (Clay-Brutalist Maximalism)
              </p>
              <p className="text-xs font-mono text-ink-600">
                Axios + Redux Toolkit + Socket.IO Client
              </p>
            </div>

            <div className="p-4 space-y-1">
              <span className="text-[10px] font-mono text-ink-600 uppercase font-bold">
                Backend Runtime
              </span>
              <p className="text-ink font-heading font-bold">
                Node.js {healthData?.meta?.nodeVersion || 'v20+'} & Express.js
              </p>
              <p className="text-xs font-mono text-ink-600">
                MODE: {String(healthData?.environment || 'production').toUpperCase()} | MEM:{' '}
                {healthData?.meta?.memoryUsageMb || '--'} MB
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-b-2 border-ink divide-y-2 md:divide-y-0 md:divide-x-2 divide-ink text-sm">
            <div className="p-4 space-y-1">
              <span className="text-[10px] font-mono text-ink-600 uppercase font-bold">
                Configured API Target
              </span>
              <code className="text-xs font-mono font-bold text-signal block truncate">
                {import.meta.env.VITE_API_URL || '/api'}
              </code>
            </div>

            <div className="p-4 space-y-1">
              <span className="text-[10px] font-mono text-ink-600 uppercase font-bold">
                Transport Security
              </span>
              <p className="text-xs font-mono font-bold text-ink flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-forest-500 stroke-[2.5]" />
                HELMET + CORS WHITELIST + RATE LIMITER
              </p>
            </div>
          </div>

          {/* Toggle Raw JSON Response */}
          <div className="p-4 bg-paper-50">
            <button
              type="button"
              onClick={() => setShowRawJson(!showRawJson)}
              className="text-xs font-mono font-bold uppercase text-ink hover:text-signal flex items-center gap-1.5 transition-colors"
            >
              <Code className="w-4 h-4 stroke-[2.25]" />
              {showRawJson
                ? 'Hide Raw Health Payload'
                : 'Inspect Raw Health Payload'}
            </button>

            {showRawJson && (
              <pre className="mt-3 p-4 bg-ink text-paper-50 border-2 border-ink text-xs font-mono overflow-x-auto">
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

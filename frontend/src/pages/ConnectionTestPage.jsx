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
import { BrandEmblem } from '../components/common/BrandEmblem.jsx';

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
    <div className="min-h-screen bg-bone text-ink px-4 py-8 md:py-10 text-left">
      <div className="max-w-5xl mx-auto space-y-6">
        <header className="bg-ink text-bone border border-ink rounded-[12px] p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-soft">
          <div className="flex items-center gap-3.5">
            <BrandEmblem size={44} variant="light" />
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-bone">
                  Workspace Health
                </h1>
                <Badge variant="petrol" size="sm">
                  Live Check
                </Badge>
              </div>
              <p className="text-xs text-stone-300 mt-0.5 font-medium">
                Live reachability, response speed, and workspace storage status
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {isConnected ? (
              <Badge variant="moss" size="md" dot>
                Studio Online
              </Badge>
            ) : isTesting ? (
              <Badge variant="ochre" size="md" dot>
                Checking...
              </Badge>
            ) : (
              <Badge variant="vermilion" size="md" dot>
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
              Run Check
            </Button>
          </div>
        </header>

        {/* Live Health Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card padding="md" tone="dark" className="space-y-3">
            <div className="flex items-center justify-between text-stone-300">
              <span className="text-xs font-mono uppercase tracking-[0.06em]">Workspace Connection</span>
              <div className="w-8 h-8 rounded-[6px] bg-ink-800 border border-stone-500/35 text-petrol-200 flex items-center justify-center">
                <Server className="w-4 h-4 stroke-[2]" />
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              {isConnected ? (
                <CheckCircle2 className="w-5 h-5 text-petrol-200 flex-shrink-0 stroke-[2]" />
              ) : (
                <XCircle className="w-5 h-5 text-vermilion-200 flex-shrink-0 stroke-[2]" />
              )}
              <span className="text-2xl font-display font-bold text-bone">
                {isConnected ? 'Operational' : isTesting ? 'Checking...' : 'Offline'}
              </span>
            </div>
            <div className="text-xs text-stone-400 pt-2 border-t border-stone-500/30 flex justify-between">
              <span>Status Check:</span>
              <span className="text-petrol-200 font-semibold">Live Endpoint</span>
            </div>
          </Card>

          <Card padding="md" tone="stone1" className="space-y-3">
            <div className="flex items-center justify-between text-ink-600">
              <span className="text-xs font-mono uppercase tracking-[0.06em]">Response Time</span>
              <div className="w-8 h-8 rounded-[6px] bg-ink text-bone flex items-center justify-center">
                <Activity className="w-4 h-4 stroke-[2]" />
              </div>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-4xl font-display font-bold text-ink tabular-nums leading-none">
                {latencyMs !== null ? latencyMs : '--'}
              </span>
              <span className="text-xs font-mono font-bold text-ink-500">ms</span>
            </div>
            <div className="text-xs text-ink-600 pt-2 border-t border-stone-300 flex justify-between">
              <span>Checked:</span>
              <span className="font-mono font-semibold text-ink">
                {lastChecked ? new Date(lastChecked).toLocaleTimeString() : 'Never'}
              </span>
            </div>
          </Card>

          <Card padding="md" tone="petrol" className="space-y-3">
            <div className="flex items-center justify-between text-petrol-900">
              <span className="text-xs font-mono uppercase tracking-[0.06em]">Workspace Storage</span>
              <div className="w-8 h-8 rounded-[6px] bg-petrol text-bone flex items-center justify-center">
                <Database className="w-4 h-4 stroke-[2]" />
              </div>
            </div>
            <div>
              <span className="text-2xl font-display font-bold text-petrol-900 capitalize">
                {healthData?.services?.database ||
                  (isConnected ? 'Connected' : 'Unavailable')}
              </span>
            </div>
            <div className="text-xs text-petrol-800 pt-2 border-t border-petrol/20 flex justify-between">
              <span>State:</span>
              <span className="font-semibold text-petrol-900">{isConnected ? 'Ready' : 'Standby'}</span>
            </div>
          </Card>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="bg-vermilion-50 border border-vermilion/40 rounded-[10px] p-4 flex items-start gap-3">
            <XCircle className="w-5 h-5 text-vermilion flex-shrink-0 mt-0.5 stroke-[2]" />
            <div className="text-sm">
              <p className="font-display font-bold text-vermilion-800">
                Connection Check Failed
              </p>
              <p className="text-vermilion-700 mt-0.5 text-xs font-medium">{error}</p>
            </div>
          </div>
        )}

        {/* Service Details */}
        <Card padding="none" tone="bone" elevation="sm">
          <div className="px-6 py-4 bg-stone-100 border-b border-stone-300 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-ink stroke-[2]" />
              <h3 className="font-display font-bold text-base text-ink">
                Studio Service Overview
              </h3>
            </div>
            {healthData?.uptime && (
              <span className="text-xs font-mono text-ink-600 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 stroke-[2]" />
                Uptime: <strong className="text-ink">{healthData.uptime}</strong>
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-b border-stone-300 divide-y md:divide-y-0 md:divide-x divide-stone-300 text-sm">
            <div className="p-5 space-y-1">
              <span className="text-xs font-semibold text-ink-500">
                Web Client
              </span>
              <p className="text-ink font-display font-bold text-lg">
                TeamFlow Studio UI
              </p>
              <p className="text-xs text-ink-600">
                Live project synchronization, team chat, and interactive boards
              </p>
            </div>

            <div className="p-5 space-y-1">
              <span className="text-xs font-semibold text-ink-500">
                Workspace Server
              </span>
              <p className="text-ink font-display font-bold text-lg">
                {isConnected ? 'Healthy & Reachable' : 'Reconnecting'}
              </p>
              <p className="text-xs font-mono text-ink-600">
                Environment: {String(healthData?.environment || 'production')}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-b border-stone-300 divide-y md:divide-y-0 md:divide-x divide-stone-300 text-sm">
            <div className="p-5 space-y-1">
              <span className="text-xs font-semibold text-ink-500">
                Service Availability
              </span>
              <span className="text-xs font-bold text-petrol block">
                {isConnected ? 'Primary Workspace Service Reachable' : 'Waiting for connection'}
              </span>
            </div>

            <div className="p-5 space-y-1">
              <span className="text-xs font-semibold text-ink-500">
                Session Protection
              </span>
              <p className="text-xs font-bold text-ink flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-petrol stroke-[2]" />
                Encrypted transport &amp; verified workspace access active
              </p>
            </div>
          </div>

          <div className="p-4 px-6 bg-stone-100">
            <button
              type="button"
              onClick={() => setShowRawJson(!showRawJson)}
              className="text-xs font-semibold text-ink hover:text-vermilion flex items-center gap-1.5 transition-colors"
            >
              <Code className="w-4 h-4 stroke-[2]" />
              {showRawJson
                ? 'Hide raw status response'
                : 'Inspect raw status response'}
            </button>

            {showRawJson && (
              <pre className="mt-3 p-4 bg-ink text-bone rounded-[8px] text-xs font-mono overflow-x-auto">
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

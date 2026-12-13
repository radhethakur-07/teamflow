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
    <div className="min-h-screen mat-washi text-ink px-4 py-8 md:py-10 text-left">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Canopy Status Header Slab */}
        <header className="mat-forest-lacquer text-cream border-2 border-forest-950 rounded-none p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <BrandMark size={42} variant="sakura" />
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-cream">
                  Workspace{' '}
                  <span className="font-editorial italic font-normal text-sakura-200 text-[1.12em]">
                    Health
                  </span>
                </h1>
                <Badge variant="sakura" size="sm">
                  Live Check
                </Badge>
              </div>
              <p className="text-xs text-peach-100/90 mt-0.5 font-medium">
                Live reachability, response speed, and workspace storage status
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {isConnected ? (
              <Badge variant="peach" size="md" dot>
                Studio Online
              </Badge>
            ) : isTesting ? (
              <Badge variant="ochre" size="md" dot>
                Checking...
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
              Run Check
            </Button>
          </div>
        </header>

        {/* Live Health Sculpted Material Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Status Metric — Deep Forest Card */}
          <Card padding="md" tone="forest" shape="monolith" className="space-y-3">
            <div className="flex items-center justify-between text-peach-100">
              <span className="text-xs font-bold">Workspace Connection</span>
              <div className="w-8 h-8 rounded-none bg-sakura-200 text-forest-900 flex items-center justify-center">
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
                {isConnected ? 'Operational' : isTesting ? 'Checking...' : 'Offline'}
              </span>
            </div>
            <div className="text-xs text-peach-100/85 pt-2 border-t border-sakura-200/20 flex justify-between">
              <span>Status Check:</span>
              <span className="text-sakura-200 font-semibold">Live Endpoint</span>
            </div>
          </Card>

          {/* Latency Metric — Sakura Leaf Card */}
          <Card padding="md" tone="sakura" shape="leaf" className="space-y-3">
            <div className="flex items-center justify-between text-forest-900">
              <span className="text-xs font-bold">Response Time</span>
              <div className="w-8 h-8 rounded-none bg-forest-900 text-sakura-200 flex items-center justify-center">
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

          {/* Storage Metric — Moss Stone Card */}
          <Card padding="md" tone="sage" shape="leafFlip" className="space-y-3">
            <div className="flex items-center justify-between text-forest-950">
              <span className="text-xs font-bold">Workspace Storage</span>
              <div className="w-8 h-8 rounded-none bg-forest-950 text-cream flex items-center justify-center">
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
              <span>State:</span>
              <span className="font-bold text-forest-950">{isConnected ? 'Ready' : 'Standby'}</span>
            </div>
          </Card>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="bg-crimson-100 border-2 border-crimson-500 rounded-none p-4 flex items-start gap-3">
            <XCircle className="w-5 h-5 text-crimson-700 flex-shrink-0 mt-0.5 stroke-[2]" />
            <div className="text-sm">
              <p className="font-display font-bold text-crimson-700">
                Connection Check Failed
              </p>
              <p className="text-crimson-700/90 mt-0.5 text-xs font-medium">{error}</p>
            </div>
          </div>
        )}

        {/* Service Details */}
        <Card padding="none" tone="postal" elevation="postal">
          <div className="px-6 py-4 mat-peach-plaster border-b border-forest-900/20 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-forest-900 stroke-[2]" />
              <h3 className="font-display font-bold text-base text-forest-900">
                Studio Service Overview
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
                Web Client
              </span>
              <p className="text-forest-900 font-display font-bold text-lg">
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
              <p className="text-forest-900 font-display font-bold text-lg">
                {isConnected ? 'Healthy & Reachable' : 'Reconnecting'}
              </p>
              <p className="text-xs font-mono text-ink-600">
                Environment: {String(healthData?.environment || 'production')}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-b border-cream-300 divide-y md:divide-y-0 md:divide-x divide-cream-300 text-sm">
            <div className="p-5 space-y-1">
              <span className="text-xs font-semibold text-ink-500">
                Service Availability
              </span>
              <span className="text-xs font-bold text-forest-700 block">
                {isConnected ? 'Primary Workspace Service Reachable' : 'Waiting for connection'}
              </span>
            </div>

            <div className="p-5 space-y-1">
              <span className="text-xs font-semibold text-ink-500">
                Session Protection
              </span>
              <p className="text-xs font-bold text-forest-900 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-forest-700 stroke-[2]" />
                Encrypted transport &amp; verified workspace access active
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
                ? 'Hide raw status response'
                : 'Inspect raw status response'}
            </button>

            {showRawJson && (
              <pre className="mt-3 p-4 bg-forest-950 text-cream rounded-none text-xs font-mono overflow-x-auto">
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

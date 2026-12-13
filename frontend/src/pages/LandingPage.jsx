import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Zap,
  ShieldCheck,
  Database,
  Upload,
  Kanban,
  BarChart3,
  MessageSquare,
} from 'lucide-react';
import Button from '../components/common/Button.jsx';

export const LandingPage = () => {
  const [activeTab, setActiveTab] = useState('board');

  return (
    <div className="min-h-screen bg-paper-50 text-ink selection:bg-ochre-400 selection:text-ink">
      {/* Sticky Clay-Brutalist Navigation Bar */}
      <header className="sticky top-0 z-30 bg-paper-50 border-b-2 border-ink px-3 sm:px-6 md:px-10 py-3.5 flex items-center justify-between gap-2 sm:gap-4">
        <Link to="/" className="flex items-center gap-2 sm:gap-3 shrink-0 group">
          <div className="w-8 h-8 sm:w-9 sm:h-9 bg-signal border-2 border-ink rounded-xl shadow-clay-xs -rotate-3 group-hover:rotate-0 transition-transform text-ink flex items-center justify-center font-display text-sm sm:text-base">
            TF
          </div>
          <span className="font-display text-lg sm:text-xl uppercase tracking-tight text-ink">
            TeamFlow
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider text-ink">
          <a
            href="#workflow"
            className="px-3 py-1.5 rounded-xl border-2 border-transparent hover:border-ink hover:bg-ochre-100 transition-colors"
          >
            Board Engine
          </a>
          <a
            href="#architecture"
            className="px-3 py-1.5 rounded-xl border-2 border-transparent hover:border-ink hover:bg-peach-100 transition-colors"
          >
            Architecture
          </a>
          <a
            href="#comparison"
            className="px-3 py-1.5 rounded-xl border-2 border-transparent hover:border-ink hover:bg-cobalt-100 transition-colors"
          >
            Specs
          </a>
          <Link
            to="/status"
            className="px-3 py-1.5 rounded-xl border-2 border-ink bg-forest-100 hover:bg-forest-200 transition-colors inline-flex items-center gap-2 font-mono shadow-clay-xs"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-forest-500 border border-ink inline-block" />
            <span>STATUS</span>
          </Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link to="/login">
            <Button variant="secondary" size="sm" className="whitespace-nowrap">
              Sign In
            </Button>
          </Link>
          <Link to="/register">
            <Button variant="primary" size="sm" rightIcon={ArrowRight} className="whitespace-nowrap">
              <span className="sm:hidden">Start</span>
              <span className="hidden sm:inline">Start Workspace</span>
            </Button>
          </Link>
        </div>
      </header>

      {/* First Viewport Maximalist Clay-Brutalist Hero */}
      <section className="bg-paper-50 border-b-2 border-ink px-4 md:px-10 py-12 md:py-18 overflow-hidden">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Thesis & Action Block */}
          <div className="lg:col-span-7 text-left space-y-6">
            <h1 className="text-4xl sm:text-5xl md:text-[3.4rem] font-display uppercase text-ink leading-[1.03] tracking-tight">
              Execution without{' '}
              <span className="inline-block bg-ochre-400 border-2 border-ink rounded-2xl px-3 py-0.5 shadow-clay-sm -rotate-1 mt-1">
                visual noise.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-ink-600 max-w-xl font-medium leading-relaxed">
              TeamFlow fuses real-time Socket.IO Kanban boards, workspace chat, and live MongoDB telemetry inside tactile clay surfaces built for high-velocity engineering squads.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <Link to="/register">
                <Button variant="primary" size="lg" rightIcon={ArrowRight} className="w-full sm:w-auto">
                  Deploy Free Workspace
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button variant="ochre" size="lg" className="w-full sm:w-auto">
                  Open Live Workspace
                </Button>
              </Link>
            </div>

            {/* Color-Blocked Ceramic Guarantee Trio */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono font-bold text-ink">
              <div className="flex items-center gap-2.5 p-3 bg-forest-100 border-2 border-ink rounded-2xl shadow-clay-xs">
                <CheckCircle2 className="w-4 h-4 text-forest-700 shrink-0 stroke-[2.5]" />
                <span>Socket.IO Room Sync</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 bg-cobalt-100 border-2 border-ink rounded-2xl shadow-clay-xs">
                <CheckCircle2 className="w-4 h-4 text-cobalt-700 shrink-0 stroke-[2.5]" />
                <span>4-Tier Role Isolation</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 bg-peach-100 border-2 border-ink rounded-2xl shadow-clay-xs">
                <CheckCircle2 className="w-4 h-4 text-signal-700 shrink-0 stroke-[2.5]" />
                <span>Live Atlas Telemetry</span>
              </div>
            </div>
          </div>

          {/* Right: Interactive Tactile Clay Specimen Showcase */}
          <div className="lg:col-span-5 relative pt-3">
            {/* Overlapping Maximalist Corner Stamp */}
            <div className="hidden sm:flex items-center gap-1.5 absolute -top-1 right-4 z-20 bg-ochre-400 border-2 border-ink rounded-xl px-3 py-1 shadow-clay-sm rotate-3 font-mono text-[10px] font-bold uppercase text-ink">
              <span className="w-2 h-2 rounded-full bg-signal border border-ink" />
              <span>SYNC &lt;100MS</span>
            </div>

            <div className="bg-white border-2 border-ink rounded-3xl shadow-clay-xl overflow-hidden text-left">
              {/* Header Bar + Interactive Specimen Mode Tabs */}
              <div className="bg-ink text-white px-4 py-3 flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink">
                <span className="font-mono text-[11px] font-bold text-ochre-400">
                  TEAMFLOW://SPECIMEN
                </span>
                <div className="flex items-center gap-1 bg-ink-800 p-1 rounded-xl border border-paper-50/20">
                  {[
                    { id: 'board', label: 'Board', icon: Kanban },
                    { id: 'analytics', label: 'Metrics', icon: BarChart3 },
                    { id: 'chat', label: 'Chat', icon: MessageSquare },
                  ].map((tab) => {
                    const TabIcon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-mono text-[10px] font-bold uppercase transition-all ${
                          active
                            ? 'bg-ochre-400 text-ink shadow-clay-xs'
                            : 'text-paper-200 hover:text-white'
                        }`}
                      >
                        <TabIcon className="w-3 h-3 stroke-[2.5]" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Specimen Stage */}
              <div className="p-4 sm:p-5 bg-paper-100 space-y-3 min-h-[296px] flex flex-col justify-between">
                {activeTab === 'board' && (
                  <div className="space-y-3">
                    <div className="bg-white border-2 border-ink rounded-2xl p-3.5 shadow-clay-sm space-y-2">
                      <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase">
                        <span className="bg-ochre-400 border border-ink rounded-lg px-2 py-0.5 text-ink">
                          IN PROGRESS
                        </span>
                        <span className="text-ink-500 tabular-nums">DUE: NOV 12</span>
                      </div>
                      <p className="text-sm font-heading font-extrabold text-ink">
                        Enforce cross-tenant workspace RBAC guard
                      </p>
                      <div className="flex items-center justify-between pt-2 border-t border-ink/20 font-mono text-[10px] font-bold text-ink-600">
                        <span>CHECKLIST 3/4</span>
                        <span>ASSIGNEE: A. CHEN</span>
                      </div>
                    </div>

                    <div className="bg-peach-100 border-2 border-ink rounded-2xl p-3.5 shadow-clay-sm space-y-2">
                      <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase">
                        <span className="bg-signal border border-ink rounded-lg px-2 py-0.5 text-ink">
                          URGENT
                        </span>
                        <span className="text-ink-600 tabular-nums">STAGE: REVIEW</span>
                      </div>
                      <p className="text-sm font-heading font-extrabold text-ink">
                        Optimize MongoDB velocity aggregation pipeline
                      </p>
                    </div>

                    <div className="bg-forest-100 border-2 border-ink rounded-2xl p-3 shadow-clay-xs flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-ink line-through truncate">
                        Wire Brevo OTP email verification & token rotation
                      </span>
                      <span className="font-mono text-[10px] font-bold bg-forest-500 text-white px-2 py-0.5 rounded-lg border border-ink shrink-0">
                        DONE
                      </span>
                    </div>
                  </div>
                )}

                {activeTab === 'analytics' && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-ochre-100 border-2 border-ink rounded-2xl p-3.5 shadow-clay-sm">
                        <span className="font-mono text-[10px] font-bold uppercase text-ink-600 block">
                          Completion
                        </span>
                        <span className="font-display text-3xl text-ink tabular-nums">
                          84%
                        </span>
                      </div>
                      <div className="bg-cobalt-100 border-2 border-ink rounded-2xl p-3.5 shadow-clay-sm">
                        <span className="font-mono text-[10px] font-bold uppercase text-ink-600 block">
                          Sprint Velocity
                        </span>
                        <span className="font-display text-3xl text-ink tabular-nums">
                          42
                        </span>
                      </div>
                    </div>

                    <div className="bg-white border-2 border-ink rounded-2xl p-4 shadow-clay-sm space-y-2.5">
                      <div className="flex items-center justify-between font-mono text-[11px] font-bold">
                        <span>WEEKLY COMPLETION TARGET</span>
                        <span>38 / 45 TASKS</span>
                      </div>
                      <div className="w-full h-4 bg-paper-100 border-2 border-ink rounded-xl shadow-clay-well p-0.5 overflow-hidden">
                        <div className="h-full w-4/5 bg-forest-500 rounded-lg border border-ink" />
                      </div>
                      <p className="text-[11px] font-mono text-ink-500">
                        Calculated live from persisted Atlas collections.
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === 'chat' && (
                  <div className="space-y-3">
                    <div className="bg-white border-2 border-ink rounded-2xl p-3 shadow-clay-sm max-w-[88%]">
                      <span className="font-mono text-[10px] font-bold text-cobalt-600 uppercase block mb-0.5">
                        MAYA LIN • CORE API
                      </span>
                      <p className="text-xs font-medium text-ink">
                        Cloudinary signed attachment drawer is pushed to staging. Ready for review!
                      </p>
                    </div>

                    <div className="bg-ochre-400 border-2 border-ink rounded-2xl p-3 shadow-clay-sm max-w-[88%] ml-auto">
                      <span className="font-mono text-[10px] font-bold text-ink uppercase block mb-0.5">
                        ALEX CHEN • JUST NOW
                      </span>
                      <p className="text-xs font-bold text-ink">
                        Verified Socket room isolation — moving ticket to Completed.
                      </p>
                    </div>

                    <div className="bg-white border-2 border-ink rounded-xl px-3 py-2 shadow-clay-well font-mono text-[11px] text-ink-500 flex items-center justify-between">
                      <span>2 teammates online in #core-api...</span>
                      <span className="w-2.5 h-2.5 rounded-full bg-forest-500 border border-ink" />
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between font-mono text-[10px] font-bold text-ink-600 pt-1 px-1">
                  <span>WORKSPACE://PRODUCTION</span>
                  <span>MONGODB + SOCKET.IO</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Maximalist Color-Blocked Architecture Grid */}
      <section id="architecture" className="px-4 md:px-10 py-16 md:py-20 bg-white border-b-2 border-ink">
        <div className="max-w-6xl mx-auto space-y-10 text-left">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-ink pb-5">
            <h2 className="text-3xl md:text-4xl font-display uppercase tracking-tight text-ink">
              Engineered as a{' '}
              <span className="inline-block bg-forest-100 border-2 border-ink rounded-xl px-2.5 py-0.5 shadow-clay-xs">
                tactile tool.
              </span>
            </h2>
            <p className="text-sm font-medium text-ink-600 max-w-md">
              Built on React 18, Vite, Express, MongoDB Atlas, and Socket.IO with explicit reliability guarantees per layer.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 md:p-8 bg-peach-100 border-2 border-ink rounded-3xl shadow-clay-md space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 bg-signal border-2 border-ink rounded-2xl shadow-clay-sm -rotate-3 flex items-center justify-center text-ink">
                  <Zap className="w-6 h-6 stroke-[2.5]" />
                </div>
                <span className="font-mono text-xs font-bold bg-white border-2 border-ink rounded-xl px-2.5 py-1 shadow-clay-xs text-ink">
                  01 // REALTIME
                </span>
              </div>
              <h3 className="text-xl font-heading font-extrabold uppercase text-ink">
                Socket.IO Channel & Direct Sync
              </h3>
              <p className="text-sm text-ink-700 leading-relaxed font-medium">
                Authenticated WebSocket rooms propagate task moves, read receipts, presence indicators, and instant team messages without manual refreshes.
              </p>
            </div>

            <div className="p-6 md:p-8 bg-forest-100 border-2 border-ink rounded-3xl shadow-clay-md space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 bg-forest-500 border-2 border-ink rounded-2xl shadow-clay-sm rotate-2 flex items-center justify-center text-white">
                  <Database className="w-6 h-6 stroke-[2.5]" />
                </div>
                <span className="font-mono text-xs font-bold bg-white border-2 border-ink rounded-xl px-2.5 py-1 shadow-clay-xs text-ink">
                  02 // TELEMETRY
                </span>
              </div>
              <h3 className="text-xl font-heading font-extrabold uppercase text-ink">
                Live Database Aggregations
              </h3>
              <p className="text-sm text-ink-700 leading-relaxed font-medium">
                Completion percentages, overdue flags, and workload breakdowns calculate directly against persisted MongoDB collections across custom windows.
              </p>
            </div>

            <div className="p-6 md:p-8 bg-cobalt-100 border-2 border-ink rounded-3xl shadow-clay-md space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 bg-cobalt-500 border-2 border-ink rounded-2xl shadow-clay-sm rotate-2 flex items-center justify-center text-white">
                  <ShieldCheck className="w-6 h-6 stroke-[2.5]" />
                </div>
                <span className="font-mono text-xs font-bold bg-white border-2 border-ink rounded-xl px-2.5 py-1 shadow-clay-xs text-ink">
                  03 // ACCESS CONTROL
                </span>
              </div>
              <h3 className="text-xl font-heading font-extrabold uppercase text-ink">
                4-Tier Workspace Governance
              </h3>
              <p className="text-sm text-ink-700 leading-relaxed font-medium">
                Owner, Administrator, Project Manager, and Team Member boundaries isolate workspaces and enforce permission gates at every endpoint.
              </p>
            </div>

            <div className="p-6 md:p-8 bg-ochre-100 border-2 border-ink rounded-3xl shadow-clay-md space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 bg-ochre-400 border-2 border-ink rounded-2xl shadow-clay-sm -rotate-3 flex items-center justify-center text-ink">
                  <Upload className="w-6 h-6 stroke-[2.5]" />
                </div>
                <span className="font-mono text-xs font-bold bg-white border-2 border-ink rounded-xl px-2.5 py-1 shadow-clay-xs text-ink">
                  04 // ASSETS
                </span>
              </div>
              <h3 className="text-xl font-heading font-extrabold uppercase text-ink">
                Signed Cloudinary Uploads
              </h3>
              <p className="text-sm text-ink-700 leading-relaxed font-medium">
                Attach specs, screenshots, and deliverables up to 10MB directly inside task drawers with type checks and instant preview links.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Comparison Ledger Table */}
      <section id="comparison" className="px-4 md:px-10 py-16 md:py-20 bg-paper-50">
        <div id="workflow" className="max-w-5xl mx-auto space-y-8 text-left">
          <div className="space-y-2">
            <h2 className="text-3xl font-display uppercase tracking-tight text-ink">
              System Comparison
            </h2>
            <p className="text-sm font-medium text-ink-600">
              High operational clarity without configuration drag or enterprise tax.
            </p>
          </div>

          <div className="bg-white border-2 border-ink rounded-3xl shadow-clay-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-paper-100 border-b-2 border-ink font-mono font-bold uppercase text-ink">
                    <th className="p-4 border-r-2 border-ink">Capability</th>
                    <th className="p-4 border-r-2 border-ink bg-ochre-400 text-ink">TeamFlow</th>
                    <th className="p-4 border-r-2 border-ink text-ink-600">Legacy Trackers</th>
                    <th className="p-4 text-ink-600">Ad-Hoc Docs</th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-ink font-medium text-ink">
                  <tr>
                    <td className="p-4 border-r-2 border-ink font-bold">Real-Time State</td>
                    <td className="p-4 border-r-2 border-ink font-mono font-bold text-forest-700 bg-forest-50">
                      Socket.IO Event Bus
                    </td>
                    <td className="p-4 border-r-2 border-ink text-ink-600">Polling / reload required</td>
                    <td className="p-4 text-ink-600">Stale embedded blocks</td>
                  </tr>
                  <tr>
                    <td className="p-4 border-r-2 border-ink font-bold">Interface System</td>
                    <td className="p-4 border-r-2 border-ink font-mono font-bold text-ink bg-ochre-50">
                      Clay-Brutalist Maximalism
                    </td>
                    <td className="p-4 border-r-2 border-ink text-ink-600">Nested enterprise chrome</td>
                    <td className="p-4 text-ink-600">Unstructured text walls</td>
                  </tr>
                  <tr>
                    <td className="p-4 border-r-2 border-ink font-bold">Provisioning Time</td>
                    <td className="p-4 border-r-2 border-ink font-mono font-bold text-forest-700 bg-forest-50">
                      Under 60 seconds
                    </td>
                    <td className="p-4 border-r-2 border-ink text-ink-600">Workflow schema setup</td>
                    <td className="p-4 text-ink-600">Manual template cloning</td>
                  </tr>
                  <tr>
                    <td className="p-4 border-r-2 border-ink font-bold">Role Enforcement</td>
                    <td className="p-4 border-r-2 border-ink font-mono font-bold text-cobalt-700 bg-cobalt-50">
                      API-verified 4-tier RBAC
                    </td>
                    <td className="p-4 border-r-2 border-ink text-ink-600">Complex permission matrices</td>
                    <td className="p-4 text-ink-600">Workspace-wide binary roles</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Monumental Footer */}
      <footer className="bg-ink text-paper-50 border-t-4 border-ink px-4 md:px-10 py-14 text-left">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-10 border-b-2 border-paper-50/20">
            <div className="space-y-2 max-w-xl">
              <h3 className="text-2xl md:text-4xl font-display uppercase tracking-tight text-white">
                Ship projects in vivid clarity.
              </h3>
              <p className="text-xs font-mono text-paper-200">
                Full-stack React + Vite, Node.js, Express, MongoDB Atlas, and Socket.IO.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link to="/register">
                <Button variant="primary" size="md" rightIcon={ArrowRight}>
                  Create Workspace
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button variant="ochre" size="md">
                  Open Dashboard
                </Button>
              </Link>
            </div>
          </div>

          <div className="text-xs font-mono text-paper-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p>&copy; 2026 TEAMFLOW WORKSPACE SYSTEMS</p>
            <div className="flex items-center gap-6 uppercase font-bold">
              <Link to="/login" className="hover:text-signal transition-colors">
                Sign In
              </Link>
              <Link to="/register" className="hover:text-signal transition-colors">
                Register
              </Link>
              <Link to="/status" className="hover:text-signal transition-colors">
                System Status
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;

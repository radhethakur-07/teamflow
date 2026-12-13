import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Zap,
  ShieldCheck,
  Database,
  Upload,
} from 'lucide-react';
import Button from '../components/common/Button.jsx';

export const LandingPage = () => {
  return (
    <div className="min-h-screen bg-paper-50 text-ink selection:bg-signal selection:text-ink">
      {/* Sticky Brutalist Navigation Bar */}
      <header className="sticky top-0 z-30 bg-paper-50 border-b-2 border-ink px-3 sm:px-6 md:px-10 py-3.5 flex items-center justify-between gap-2 sm:gap-4">
        <Link to="/" className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="w-8 h-8 sm:w-9 sm:h-9 bg-signal border-2 border-ink shadow-brutal-xs text-ink flex items-center justify-center font-display text-sm sm:text-base">
            TF
          </div>
          <span className="font-display text-lg sm:text-xl uppercase tracking-tight text-ink">
            TeamFlow
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-xs font-heading font-bold uppercase tracking-wider text-ink">
          <a href="#workflow" className="hover:text-signal transition-colors">
            Board Engine
          </a>
          <a href="#architecture" className="hover:text-signal transition-colors">
            Architecture
          </a>
          <a href="#comparison" className="hover:text-signal transition-colors">
            Specs
          </a>
          <Link
            to="/status"
            className="hover:text-signal transition-colors inline-flex items-center gap-2 font-mono"
          >
            <span className="w-2.5 h-2.5 bg-forest-500 border border-ink inline-block" />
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

      {/* First Viewport Hero */}
      <section className="bg-paper-50 border-b-2 border-ink px-4 md:px-10 py-14 md:py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Thesis & Action Block */}
          <div className="lg:col-span-7 text-left space-y-6">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display uppercase text-ink leading-[0.98] tracking-tight">
              Execution without visual noise.
            </h1>

            <p className="text-base sm:text-lg text-ink-600 max-w-xl font-medium leading-relaxed">
              TeamFlow pairs real-time Socket.IO Kanban boards, workspace chat, and live MongoDB analytics in a stark, high-contrast interface stripped of bloat.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <Link to="/register">
                <Button variant="primary" size="lg" rightIcon={ArrowRight} className="w-full sm:w-auto">
                  Deploy Free Workspace
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  Open Live Workspace
                </Button>
              </Link>
            </div>

            {/* Direct Technical Guarantees (no pill wrappers) */}
            <div className="pt-4 border-t-2 border-ink grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono font-bold text-ink">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-forest-500 shrink-0 stroke-[2.5]" />
                <span>Socket.IO Room Sync</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-forest-500 shrink-0 stroke-[2.5]" />
                <span>4-Tier Role Isolation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-forest-500 shrink-0 stroke-[2.5]" />
                <span>Live Atlas Telemetry</span>
              </div>
            </div>
          </div>

          {/* Right: Working Brutalist Board Mechanism Specimen */}
          <div className="lg:col-span-5 bg-white border-2 border-ink shadow-brutal-xl text-left">
            <div className="bg-ink text-white px-4 py-2.5 flex items-center justify-between border-b-2 border-ink font-mono text-[11px] font-bold">
              <span>BOARD://CORE-API-SPRINT</span>
              <span className="inline-flex items-center gap-1.5 text-ochre-400">
                <span className="w-2 h-2 bg-forest-500 border border-white inline-block" />
                LIVE SYNC
              </span>
            </div>

            <div className="p-4 space-y-3 bg-paper-100">
              {/* Lane 01 */}
              <div className="bg-white border-2 border-ink p-3.5 shadow-brutal-xs space-y-2">
                <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase">
                  <span className="bg-ochre-400 border border-ink px-1.5 py-0.5 text-ink">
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

              {/* Lane 02 */}
              <div className="bg-white border-2 border-ink p-3.5 shadow-brutal-xs space-y-2">
                <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase">
                  <span className="bg-signal border border-ink px-1.5 py-0.5 text-ink">
                    URGENT
                  </span>
                  <span className="text-ink-500 tabular-nums">CHECK: 2M AGO</span>
                </div>
                <p className="text-sm font-heading font-extrabold text-ink">
                  Optimize MongoDB velocity aggregation pipeline
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-ink/20 font-mono text-[10px] font-bold text-ink-600">
                  <span>BOARD STAGE: REVIEW</span>
                  <span>ASSIGNEE: M. LIN</span>
                </div>
              </div>

              {/* Lane 03 */}
              <div className="bg-forest-50 border-2 border-ink p-3 space-y-1">
                <div className="flex items-center justify-between font-mono text-[10px] font-bold text-forest-700">
                  <span>COMPLETED</span>
                  <span className="tabular-nums">100%</span>
                </div>
                <p className="text-xs font-bold text-ink line-through">
                  Wire Brevo OTP verification and token rotation
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Grid: 4 Core Capabilities */}
      <section id="architecture" className="px-4 md:px-10 py-16 md:py-20 bg-white border-b-2 border-ink">
        <div className="max-w-6xl mx-auto space-y-8 text-left">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-ink pb-5">
            <h2 className="text-3xl md:text-4xl font-display uppercase tracking-tight text-ink">
              Engineered as a structural tool.
            </h2>
            <p className="text-sm font-medium text-ink-600 max-w-md">
              Built on React 18, Vite, Express, MongoDB Atlas, and Socket.IO with explicit guarantees per layer.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-2 border-ink shadow-brutal-md bg-paper-50">
            <div className="p-6 md:p-8 border-b-2 md:border-r-2 border-ink space-y-3">
              <div className="flex items-center justify-between">
                <Zap className="w-6 h-6 text-signal stroke-[2.5]" />
                <span className="font-mono text-xs font-bold text-ink-500">01 // REALTIME</span>
              </div>
              <h3 className="text-xl font-heading font-extrabold uppercase text-ink">
                Socket.IO Channel & Direct Sync
              </h3>
              <p className="text-sm text-ink-600 leading-relaxed">
                Authenticated WebSocket rooms propagate task moves, read receipts, presence indicators, and instant team messages without manual refreshes.
              </p>
            </div>

            <div className="p-6 md:p-8 border-b-2 border-ink space-y-3">
              <div className="flex items-center justify-between">
                <Database className="w-6 h-6 text-forest-500 stroke-[2.5]" />
                <span className="font-mono text-xs font-bold text-ink-500">02 // TELEMETRY</span>
              </div>
              <h3 className="text-xl font-heading font-extrabold uppercase text-ink">
                Live Database Aggregations
              </h3>
              <p className="text-sm text-ink-600 leading-relaxed">
                Completion percentages, overdue flags, and workload breakdowns calculate directly against persisted MongoDB collections across custom windows.
              </p>
            </div>

            <div className="p-6 md:p-8 border-b-2 md:border-b-0 md:border-r-2 border-ink space-y-3">
              <div className="flex items-center justify-between">
                <ShieldCheck className="w-6 h-6 text-cobalt-500 stroke-[2.5]" />
                <span className="font-mono text-xs font-bold text-ink-500">03 // ACCESS CONTROL</span>
              </div>
              <h3 className="text-xl font-heading font-extrabold uppercase text-ink">
                4-Tier Workspace Governance
              </h3>
              <p className="text-sm text-ink-600 leading-relaxed">
                Owner, Administrator, Project Manager, and Team Member boundaries isolate workspaces and enforce permission gates at every endpoint.
              </p>
            </div>

            <div className="p-6 md:p-8 space-y-3">
              <div className="flex items-center justify-between">
                <Upload className="w-6 h-6 text-ochre-600 stroke-[2.5]" />
                <span className="font-mono text-xs font-bold text-ink-500">04 // ASSETS</span>
              </div>
              <h3 className="text-xl font-heading font-extrabold uppercase text-ink">
                Signed Cloudinary Uploads
              </h3>
              <p className="text-sm text-ink-600 leading-relaxed">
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

          <div className="bg-white border-2 border-ink shadow-brutal-md overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-paper-100 border-b-2 border-ink font-mono font-bold uppercase text-ink">
                  <th className="p-4 border-r-2 border-ink">Capability</th>
                  <th className="p-4 border-r-2 border-ink bg-signal text-ink">TeamFlow</th>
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
                  <td className="p-4 border-r-2 border-ink font-bold">Interface Grammar</td>
                  <td className="p-4 border-r-2 border-ink font-mono font-bold text-ink bg-ochre-50">
                    Brutalist High-Contrast Grid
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
                  <td className="p-4 border-r-2 border-ink font-mono font-bold text-ink bg-paper-100">
                    API-verified 4-tier RBAC
                  </td>
                  <td className="p-4 border-r-2 border-ink text-ink-600">Complex permission matrices</td>
                  <td className="p-4 text-ink-600">Workspace-wide binary roles</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Dark Monumental Footer */}
      <footer className="bg-ink text-paper-50 border-t-4 border-ink px-4 md:px-10 py-14 text-left">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-10 border-b-2 border-paper-50/20">
            <div className="space-y-2 max-w-xl">
              <h3 className="text-2xl md:text-4xl font-display uppercase tracking-tight text-white">
                Ship projects in sharp focus.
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
                <Button variant="secondary" size="md">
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

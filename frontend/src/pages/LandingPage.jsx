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
    <div className="min-h-screen bg-paper-50 text-ink">
      {/* Clean Sticky Navigation */}
      <header className="sticky top-0 z-30 bg-paper-50/95 backdrop-blur-sm border-b border-paper-200 px-4 sm:px-6 md:px-10 py-3.5 flex items-center justify-between gap-2 sm:gap-4">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 bg-signal rounded-lg text-white flex items-center justify-center font-heading font-bold text-sm shadow-xs">
            TF
          </div>
          <span className="font-heading font-bold text-lg text-ink tracking-tight">
            TeamFlow
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-ink-600">
          <a href="#workflow" className="hover:text-ink transition-colors">
            Workflow
          </a>
          <a href="#features" className="hover:text-ink transition-colors">
            Features
          </a>
          <a href="#comparison" className="hover:text-ink transition-colors">
            Comparison
          </a>
          <Link
            to="/status"
            className="hover:text-ink transition-colors inline-flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-forest-500 inline-block" />
            <span>Status</span>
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
              <span className="hidden sm:inline">Get Started</span>
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="px-4 md:px-10 py-14 md:py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Copy & CTA */}
          <div className="lg:col-span-6 text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-signal-50 border border-signal-200 text-xs font-medium text-signal-700">
              <span className="w-1.5 h-1.5 rounded-full bg-signal" />
              <span>Real-time workspace &amp; Kanban delivery</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-ink leading-[1.12] tracking-tight">
              Keep every project moving{' '}
              <span className="text-signal">without the clutter.</span>
            </h1>

            <p className="text-base sm:text-lg text-ink-600 max-w-xl leading-relaxed">
              TeamFlow brings live Kanban boards, team messaging, milestone calendars, and real database analytics into a warm, focused workspace built for modern squads.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <Link to="/register">
                <Button variant="primary" size="lg" rightIcon={ArrowRight} className="w-full sm:w-auto">
                  Start Free Workspace
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  Open Live Workspace
                </Button>
              </Link>
            </div>

            <div className="pt-4 border-t border-paper-200 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-medium text-ink-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-forest-500 shrink-0 stroke-[2]" />
                <span>Socket.IO Live Sync</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-forest-500 shrink-0 stroke-[2]" />
                <span>Role-Based Access</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-forest-500 shrink-0 stroke-[2]" />
                <span>Brevo OTP Verified</span>
              </div>
            </div>
          </div>

          {/* Right: Clean Realistic Workspace Preview Window */}
          <div className="lg:col-span-6">
            <div className="bg-white border border-paper-200 rounded-2xl shadow-elevated overflow-hidden text-left">
              {/* Top App Chrome + Tabs */}
              <div className="bg-paper-50 px-4 py-3 flex flex-wrap items-center justify-between gap-2 border-b border-paper-200">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-signal-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-ochre-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-forest-500" />
                  <span className="text-xs font-medium text-ink-500 ml-2">
                    Core API Sprint
                  </span>
                </div>

                <div className="flex items-center gap-1 bg-paper-100 p-1 rounded-lg border border-paper-200">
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
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                          active
                            ? 'bg-white text-ink shadow-xs'
                            : 'text-ink-500 hover:text-ink'
                        }`}
                      >
                        <TabIcon className="w-3.5 h-3.5 stroke-[2]" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Interactive Preview Stage */}
              <div className="p-5 bg-paper-50/40 space-y-3 min-h-[296px] flex flex-col justify-between">
                {activeTab === 'board' && (
                  <div className="space-y-3">
                    <div className="bg-white border border-paper-200 rounded-xl p-4 shadow-xs space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="bg-ochre-50 text-ochre-700 border border-ochre-200 rounded-md px-2 py-0.5 font-medium">
                          In Progress
                        </span>
                        <span className="text-ink-400 font-mono text-[11px] tabular-nums">
                          Due Nov 12
                        </span>
                      </div>
                      <p className="text-sm font-heading font-semibold text-ink">
                        Enforce cross-tenant workspace RBAC guard
                      </p>
                      <div className="flex items-center justify-between pt-2 border-t border-paper-200 text-xs text-ink-500">
                        <span>Checklist 3/4</span>
                        <span>A. Chen</span>
                      </div>
                    </div>

                    <div className="bg-white border border-paper-200 rounded-xl p-4 shadow-xs space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="bg-signal-50 text-signal-700 border border-signal-200 rounded-md px-2 py-0.5 font-medium">
                          Urgent
                        </span>
                        <span className="text-ink-400 text-[11px]">Stage: Review</span>
                      </div>
                      <p className="text-sm font-heading font-semibold text-ink">
                        Optimize MongoDB velocity aggregation pipeline
                      </p>
                    </div>

                    <div className="bg-forest-50/70 border border-forest-200 rounded-xl p-3 flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-ink-600 line-through truncate">
                        Wire Brevo OTP email verification &amp; token rotation
                      </span>
                      <span className="text-[11px] font-medium bg-forest-500 text-white px-2 py-0.5 rounded-md shrink-0">
                        Done
                      </span>
                    </div>
                  </div>
                )}

                {activeTab === 'analytics' && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-white border border-paper-200 rounded-xl p-4 shadow-xs">
                        <span className="text-xs font-medium text-ink-500 block">
                          Completion Rate
                        </span>
                        <span className="font-heading font-bold text-3xl text-ink tabular-nums mt-1 block">
                          84%
                        </span>
                      </div>
                      <div className="bg-white border border-paper-200 rounded-xl p-4 shadow-xs">
                        <span className="text-xs font-medium text-ink-500 block">
                          Sprint Velocity
                        </span>
                        <span className="font-heading font-bold text-3xl text-forest-600 tabular-nums mt-1 block">
                          42
                        </span>
                      </div>
                    </div>

                    <div className="bg-white border border-paper-200 rounded-xl p-4 shadow-xs space-y-2.5">
                      <div className="flex items-center justify-between text-xs font-medium">
                        <span className="text-ink">Weekly Sprint Target</span>
                        <span className="font-mono text-ink-600">38 / 45 tasks</span>
                      </div>
                      <div className="w-full h-2.5 bg-paper-100 rounded-full overflow-hidden">
                        <div className="h-full w-4/5 bg-forest-500 rounded-full" />
                      </div>
                      <p className="text-xs text-ink-500">
                        Calculated in real time from persisted workspace collections.
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === 'chat' && (
                  <div className="space-y-3">
                    <div className="bg-white border border-paper-200 rounded-2xl rounded-bl-sm p-3.5 shadow-xs max-w-[85%]">
                      <span className="text-[11px] font-semibold text-cobalt-600 block mb-0.5">
                        Maya Lin &bull; Core API
                      </span>
                      <p className="text-xs text-ink leading-relaxed">
                        Cloudinary signed attachment drawer is live on staging. Ready for review!
                      </p>
                    </div>

                    <div className="bg-signal text-white rounded-2xl rounded-br-sm p-3.5 shadow-xs max-w-[85%] ml-auto">
                      <span className="text-[11px] font-medium text-white/80 block mb-0.5">
                        Alex Chen &bull; Just now
                      </span>
                      <p className="text-xs leading-relaxed">
                        Verified Socket room isolation — moving the ticket to Completed now.
                      </p>
                    </div>

                    <div className="bg-white border border-paper-200 rounded-xl px-3.5 py-2 text-xs text-ink-500 flex items-center justify-between">
                      <span>2 teammates online in #core-api</span>
                      <span className="w-2 h-2 rounded-full bg-forest-500" />
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between text-[11px] text-ink-400 pt-1">
                  <span>Live workspace preview</span>
                  <span>MongoDB Atlas &bull; Socket.IO</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features Grid */}
      <section id="features" className="px-4 md:px-10 py-16 md:py-20 bg-white border-y border-paper-200">
        <div id="workflow" className="max-w-6xl mx-auto space-y-10 text-left">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-ink">
                Everything a shipping team relies on
              </h2>
              <p className="text-sm text-ink-600 max-w-xl">
                Built cleanly on React, Express, MongoDB Atlas, and Socket.IO so updates feel immediate and predictable.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="p-6 bg-paper-50/60 hover:bg-white border border-paper-200 hover:shadow-soft rounded-2xl transition-all space-y-3">
              <div className="w-10 h-10 bg-signal-50 text-signal rounded-xl flex items-center justify-center">
                <Zap className="w-5 h-5 stroke-[2]" />
              </div>
              <h3 className="text-base font-heading font-bold text-ink">
                Real-Time Channels
              </h3>
              <p className="text-xs text-ink-600 leading-relaxed">
                Authenticated WebSocket rooms propagate task moves, read receipts, presence indicators, and project messages without manual refreshes.
              </p>
            </div>

            <div className="p-6 bg-paper-50/60 hover:bg-white border border-paper-200 hover:shadow-soft rounded-2xl transition-all space-y-3">
              <div className="w-10 h-10 bg-forest-50 text-forest-600 rounded-xl flex items-center justify-center">
                <Database className="w-5 h-5 stroke-[2]" />
              </div>
              <h3 className="text-base font-heading font-bold text-ink">
                Database Analytics
              </h3>
              <p className="text-xs text-ink-600 leading-relaxed">
                Completion rates, overdue flags, and team capacity metrics calculate directly from live MongoDB aggregations across custom windows.
              </p>
            </div>

            <div className="p-6 bg-paper-50/60 hover:bg-white border border-paper-200 hover:shadow-soft rounded-2xl transition-all space-y-3">
              <div className="w-10 h-10 bg-cobalt-50 text-cobalt-600 rounded-xl flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 stroke-[2]" />
              </div>
              <h3 className="text-base font-heading font-bold text-ink">
                4-Tier Governance
              </h3>
              <p className="text-xs text-ink-600 leading-relaxed">
                Owner, Administrator, Project Manager, and Member permissions isolate workspaces and protect sensitive endpoints cleanly.
              </p>
            </div>

            <div className="p-6 bg-paper-50/60 hover:bg-white border border-paper-200 hover:shadow-soft rounded-2xl transition-all space-y-3">
              <div className="w-10 h-10 bg-ochre-50 text-ochre-600 rounded-xl flex items-center justify-center">
                <Upload className="w-5 h-5 stroke-[2]" />
              </div>
              <h3 className="text-base font-heading font-bold text-ink">
                Cloud Attachments
              </h3>
              <p className="text-xs text-ink-600 leading-relaxed">
                Attach specs, mockups, and deliverables up to 10MB inside task drawers via signed Cloudinary uploads with instant previews.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Comparison Table */}
      <section id="comparison" className="px-4 md:px-10 py-16 md:py-20 bg-paper-50">
        <div className="max-w-5xl mx-auto space-y-6 text-left">
          <div className="space-y-1.5">
            <h2 className="text-2xl font-heading font-bold text-ink">
              Focused clarity vs legacy bloat
            </h2>
            <p className="text-sm text-ink-600">
              Designed for speed and daily legibility without complex setup overhead.
            </p>
          </div>

          <div className="bg-white border border-paper-200 rounded-2xl shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-paper-50 border-b border-paper-200 font-heading font-semibold text-ink">
                    <th className="p-4">Capability</th>
                    <th className="p-4 bg-signal-50/70 text-signal-700">TeamFlow</th>
                    <th className="p-4 text-ink-500">Legacy Trackers</th>
                    <th className="p-4 text-ink-500">Ad-Hoc Docs</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-paper-200 text-ink-700">
                  <tr>
                    <td className="p-4 font-semibold text-ink">Real-Time Updates</td>
                    <td className="p-4 bg-signal-50/30 font-semibold text-forest-700">
                      Instant Socket.IO event sync
                    </td>
                    <td className="p-4 text-ink-500">Manual refresh or slow polling</td>
                    <td className="p-4 text-ink-500">Static embedded lists</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-ink">Daily Experience</td>
                    <td className="p-4 bg-signal-50/30 font-semibold text-ink">
                      Warm, distraction-free UI
                    </td>
                    <td className="p-4 text-ink-500">Nested enterprise menus</td>
                    <td className="p-4 text-ink-500">Unstructured text walls</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-ink">Setup Time</td>
                    <td className="p-4 bg-signal-50/30 font-semibold text-forest-700">
                      Ready in under a minute
                    </td>
                    <td className="p-4 text-ink-500">Complex workflow schemas</td>
                    <td className="p-4 text-ink-500">Manual template cloning</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-ink">Access Isolation</td>
                    <td className="p-4 bg-signal-50/30 font-semibold text-cobalt-700">
                      API-verified 4-tier RBAC
                    </td>
                    <td className="p-4 text-ink-500">Heavy permission matrices</td>
                    <td className="p-4 text-ink-500">Broad binary sharing links</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Footer */}
      <footer className="bg-ink text-paper-100 px-4 md:px-10 py-14 text-left">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-10 border-b border-white/10">
            <div className="space-y-2 max-w-xl">
              <h3 className="text-2xl md:text-3xl font-heading font-bold text-white">
                Bring calm focus to your team&apos;s next sprint.
              </h3>
              <p className="text-sm text-paper-300">
                Built with React, Vite, Node.js, Express, MongoDB Atlas, and Socket.IO.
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

          <div className="text-xs text-paper-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p>&copy; 2026 TeamFlow Workspace Systems</p>
            <div className="flex items-center gap-6 font-medium">
              <Link to="/login" className="hover:text-white transition-colors">
                Sign In
              </Link>
              <Link to="/register" className="hover:text-white transition-colors">
                Register
              </Link>
              <Link to="/status" className="hover:text-white transition-colors">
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

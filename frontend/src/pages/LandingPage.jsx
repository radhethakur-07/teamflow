import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Kanban,
  MessageSquare,
  Calendar,
  Check,
  Minus,
  Paperclip,
  Bell,
  Users,
  CheckSquare,
  Clock,
} from 'lucide-react';
import Button from '../components/common/Button.jsx';
import { BrandEmblem, HorizontalRule } from '../components/common/BrandEmblem.jsx';

export const LandingPage = () => {
  const [activeTab, setActiveTab] = useState('board');

  return (
    <div className="min-h-screen bg-bone text-ink flex flex-col overflow-x-hidden">
      <a
        href="#landing-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-[8px] focus:bg-vermilion focus:text-bone focus:text-xs focus:font-semibold focus:shadow-elevated"
      >
        Skip to workspace content
      </a>

      {/* Sticky Architectural Masthead — Oversized Geometric Emblem (40px-44px) */}
      <header className="sticky top-0 z-40 bg-bone/95 backdrop-blur-sm border-b border-stone-400 px-3.5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between gap-2 sm:gap-4">
        <Link to="/" className="flex items-center gap-2 sm:gap-3.5 shrink-0 group">
          <BrandEmblem
            size={40}
            className="sm:w-[44px] sm:h-[44px] transition-transform duration-150 ease-studio group-hover:scale-[1.03]"
          />
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-[17px] sm:text-2xl tracking-[-0.03em] text-ink leading-none">
              TeamFlow
            </span>
            <span className="hidden sm:block font-mono text-[10.5px] uppercase tracking-[0.14em] text-petrol mt-1">
              Studio Workspace
            </span>
          </div>
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          <a
            href="#workspace-tour"
            className="px-4 py-2 rounded-[8px] text-xs font-semibold text-ink-700 hover:text-ink hover:bg-stone-200 transition-colors"
          >
            Workspace Tour
          </a>
          <a
            href="#bento"
            className="px-4 py-2 rounded-[8px] text-xs font-semibold text-ink-700 hover:text-ink hover:bg-stone-200 transition-colors"
          >
            Capabilities
          </a>
          <a
            href="#comparison"
            className="px-4 py-2 rounded-[8px] text-xs font-semibold text-ink-700 hover:text-ink hover:bg-stone-200 transition-colors"
          >
            Architecture
          </a>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <Link
            to="/login"
            className="px-2 sm:px-3.5 py-2 rounded-[8px] text-xs font-semibold text-ink hover:bg-stone-200 transition-colors whitespace-nowrap"
          >
            Sign In
          </Link>
          <Button
            as={Link}
            to="/register"
            variant="primary"
            size="sm"
            className="px-2.5 sm:px-3.5"
            endIcon={<ArrowRight className="w-3.5 h-3.5 hidden sm:inline" />}
          >
            <span className="sm:hidden">Start Free</span>
            <span className="hidden sm:inline">Create Workspace</span>
          </Button>
        </div>
      </header>

      <main id="landing-main" className="flex-1">
        {/* ══ (1) 2-COLUMN EDITORIAL HERO + LIVE TEAM PULSE CARD ══ */}
        <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-10 pb-14 lg:pt-12 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Monumental Display Headline, Verb-First CTAs & Top-Ruled Capability Strip */}
            <div className="lg:col-span-7 space-y-7">
              <div className="space-y-4">
                <h1 className="font-display font-extrabold text-ink tracking-[-0.035em] leading-[1.02] text-[clamp(2.35rem,4.4vw,3.9rem)]">
                  Keep boards, schedules, and team chat under one roof.
                </h1>
                <p className="text-base sm:text-lg text-ink-700 leading-relaxed max-w-[54ch]">
                  TeamFlow brings Kanban task delivery, project-linked room chat, and shared milestone calendars together so engineering and creative teams stop chasing status across disconnected tools.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button
                  as={Link}
                  to="/register"
                  id="hero-register-cta"
                  variant="primary"
                  size="lg"
                  endIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Create Free Workspace
                </Button>
                <Button
                  as={Link}
                  to="/login"
                  variant="petrol"
                  size="lg"
                >
                  Open Live Demo
                </Button>
              </div>

              {/* Top-Ruled Capability Strip */}
              <div className="pt-6 border-t border-stone-400 grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="space-y-1.5">
                  <p className="text-sm font-semibold text-ink flex items-center gap-2">
                    <span className="w-2 h-2 rounded-[2px] bg-vermilion shrink-0" aria-hidden="true" />
                    <span>Stage cards &amp; priorities</span>
                  </p>
                  <p className="text-xs text-ink-600 leading-relaxed">
                    Move deliverables from backlog through review with checklists and file attachments.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <p className="text-sm font-semibold text-ink flex items-center gap-2">
                    <span className="w-2 h-2 rounded-[2px] bg-petrol shrink-0" aria-hidden="true" />
                    <span>Rooms tied to projects</span>
                  </p>
                  <p className="text-xs text-ink-600 leading-relaxed">
                    Discuss specs beside active tickets with unread counters and read receipts.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <p className="text-sm font-semibold text-ink flex items-center gap-2">
                    <span className="w-2 h-2 rounded-[2px] bg-ink shrink-0" aria-hidden="true" />
                    <span>Monthly &amp; weekly rhythm</span>
                  </p>
                  <p className="text-xs text-ink-600 leading-relaxed">
                    Inspect overdue tasks and release milestones directly on shared sprint calendars.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Stepped Live Product / Team Pulse Card */}
            <aside
              id="pulse-card"
              aria-label="Sample sprint pulse card"
              className="lg:col-span-5 bg-stone-100 border border-stone-400 rounded-[12px] p-5 sm:p-6 shadow-soft space-y-4 studio-settle"
            >
              <div className="flex items-start justify-between gap-3 border-b border-stone-300 pb-3.5">
                <div className="min-w-0">
                  <h2 className="font-display font-bold text-lg text-ink tracking-tight leading-snug">
                    Q4 Release Cycle
                  </h2>
                  <p className="font-mono text-[11px] text-ink-500 mt-0.5">
                    Sample sprint pulse &middot; 24 tracked cards
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-[6px] bg-petrol-100 text-petrol-800 border border-petrol/25 shrink-0 whitespace-nowrap">
                  On Track
                </span>
              </div>

              {/* Direct Pulse Metrics & Stage Breakdown */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <span className="text-xs font-semibold text-ink">
                    Completed deliverables
                  </span>
                  <span className="font-mono text-xs font-semibold text-ink tabular-nums">
                    15 of 24 done (62.5%)
                  </span>
                </div>

                <div className="h-2.5 bg-stone-200 border border-stone-300 rounded-[6px] overflow-hidden flex">
                  <div className="h-full bg-petrol" style={{ width: '62.5%' }} title="Completed: 15" />
                  <div className="h-full bg-ink" style={{ width: '16.7%' }} title="In Review: 4" />
                  <div className="h-full bg-vermilion" style={{ width: '8.3%' }} title="Active: 2" />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-2 border-y border-stone-300 py-3 font-mono text-xs tabular-nums">
                  <div className="flex items-center justify-between sm:block">
                    <span className="text-ink-500 text-[10px] uppercase inline-flex items-center gap-1.5 sm:block">
                      <span className="w-1.5 h-1.5 rounded-[2px] bg-stone-400 inline-block sm:mr-1" aria-hidden="true" />
                      To Do
                    </span>
                    <span className="font-semibold text-ink block">03</span>
                  </div>
                  <div className="flex items-center justify-between sm:block">
                    <span className="text-vermilion-700 text-[10px] uppercase inline-flex items-center gap-1.5 sm:block">
                      <span className="w-1.5 h-1.5 rounded-[2px] bg-vermilion inline-block sm:mr-1" aria-hidden="true" />
                      Active
                    </span>
                    <span className="font-semibold text-vermilion-800 block">02</span>
                  </div>
                  <div className="flex items-center justify-between sm:block">
                    <span className="text-ink-600 text-[10px] uppercase inline-flex items-center gap-1.5 sm:block">
                      <span className="w-1.5 h-1.5 rounded-[2px] bg-ink inline-block sm:mr-1" aria-hidden="true" />
                      Review
                    </span>
                    <span className="font-semibold text-ink block">04</span>
                  </div>
                  <div className="flex items-center justify-between sm:block">
                    <span className="text-petrol-800 text-[10px] uppercase inline-flex items-center gap-1.5 sm:block">
                      <span className="w-1.5 h-1.5 rounded-[2px] bg-petrol inline-block sm:mr-1" aria-hidden="true" />
                      Done
                    </span>
                    <span className="font-semibold text-petrol-900 block">15</span>
                  </div>
                </div>
              </div>

              {/* Direct Active Pulse Rows */}
              <div className="divide-y divide-stone-300">
                <div className="py-2.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs">
                  <span className="font-medium text-ink">
                    Finalize API pagination cursor tests
                  </span>
                  <span className="font-mono text-[11px] px-2 py-0.5 rounded-[6px] bg-vermilion text-bone shrink-0 whitespace-nowrap">
                    Due Today
                  </span>
                </div>
                <div className="pt-2.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs">
                  <span className="font-medium text-ink">
                    #release-qa &bull; 3 unread notes from Maya K.
                  </span>
                  <span className="font-mono text-[11px] text-petrol shrink-0 whitespace-nowrap">
                    10:42 AM
                  </span>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* ══ (2) INTERACTIVE TABBED WORKSPACE TOUR ══ */}
        <section id="workspace-tour" className="border-t border-stone-400 bg-stone-100 py-14 lg:py-16">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
            <HorizontalRule />

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink tracking-[-0.03em]">
                  Switch between boards, chat, and deadlines in one workspace.
                </h2>
                <p className="text-sm sm:text-base text-ink-600">
                  Explore how TeamFlow structures execution across core project views without switching browser tabs.
                </p>
              </div>

              {/* Architectural Segmented Tab Switcher (6px–8px corners, single row across mobile & desktop) */}
              <div
                role="tablist"
                aria-label="Workspace tour modules"
                className="grid grid-cols-[1.28fr_1.05fr_0.92fr] sm:inline-flex items-center gap-1 p-1 sm:p-1.5 bg-stone-200 border border-stone-400 rounded-[10px] w-full lg:w-auto shrink-0"
              >
                {[
                  { id: 'board', label: 'Kanban Board', Icon: Kanban },
                  { id: 'chat', label: 'Team Chat', Icon: MessageSquare },
                  { id: 'calendar', label: 'Calendar', Icon: Calendar },
                ].map(({ id, label, Icon }) => {
                  const isActive = activeTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(id)}
                      className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-2 rounded-[6px] text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-colors duration-200 ease-studio ${
                        isActive
                          ? 'bg-ink text-bone shadow-xs'
                          : 'text-ink-700 hover:bg-stone-100 hover:text-ink'
                      }`}
                    >
                      <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" aria-hidden="true" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tour Viewport Frame */}
            <div className="bg-bone border border-stone-400 rounded-[12px] shadow-soft overflow-hidden">
              <div className="px-4 sm:px-5 py-3 bg-stone-200 border-b border-stone-300 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 font-mono text-[10.5px] sm:text-[11px] text-ink-600 uppercase tracking-[0.06em] sm:tracking-[0.08em] min-w-0">
                  <span className="w-2.5 h-2.5 rounded-[3px] bg-vermilion inline-block shrink-0" />
                  <span className="truncate">Core Platform Release — Autumn Sprint</span>
                </div>
                <span className="font-mono text-[10.5px] sm:text-[11px] text-petrol font-medium uppercase shrink-0 whitespace-nowrap">
                  {activeTab === 'board'
                    ? 'Board View'
                    : activeTab === 'chat'
                    ? 'Room #core-release'
                    : 'Schedule Grid'}
                </span>
              </div>

              <div key={activeTab} className="p-5 sm:p-8 tour-panel-enter">
                {activeTab === 'board' && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {/* Column 1 */}
                    <div className="bg-stone-100 border border-stone-300 rounded-[10px] p-4 space-y-3">
                      <div className="flex items-center justify-between pb-2.5 border-b border-stone-300">
                        <span className="text-xs font-semibold text-ink">To Do</span>
                        <span className="font-mono text-[11px] px-2 py-0.5 rounded-[6px] bg-stone-200 text-ink-700">
                          03
                        </span>
                      </div>
                      <div className="bg-stone-50 border border-stone-300 rounded-[8px] p-3.5 space-y-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-vermilion font-semibold">
                          <span className="w-2 h-2 rounded-[2px] bg-vermilion" />
                          Urgent
                        </span>
                        <p className="text-sm font-semibold text-ink">
                          Verify billing invoice webhook retries
                        </p>
                        <div className="flex items-center justify-between text-[11px] font-mono text-ink-500 pt-1">
                          <span>Checklists 2/4</span>
                          <span>Due Oct 18</span>
                        </div>
                      </div>
                    </div>

                    {/* Column 2 */}
                    <div className="bg-stone-100 border border-stone-300 rounded-[10px] p-4 space-y-3">
                      <div className="flex items-center justify-between pb-2.5 border-b border-stone-300">
                        <span className="text-xs font-semibold text-ink">In Progress</span>
                        <span className="font-mono text-[11px] px-2 py-0.5 rounded-[6px] bg-vermilion-100 text-vermilion-700">
                          02
                        </span>
                      </div>
                      <div className="bg-stone-50 border border-stone-300 rounded-[8px] p-3.5 space-y-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-petrol font-semibold">
                          <span className="w-2 h-2 rounded-[2px] bg-petrol" />
                          In Review Ready
                        </span>
                        <p className="text-sm font-semibold text-ink">
                          Audit invitation permissions across teams
                        </p>
                        <div className="flex items-center justify-between text-[11px] font-mono text-ink-500 pt-1">
                          <span>2 Attachments</span>
                          <span>Rohan S.</span>
                        </div>
                      </div>
                    </div>

                    {/* Column 3 */}
                    <div className="bg-petrol-100/70 border border-petrol/25 rounded-[10px] p-4 space-y-3">
                      <div className="flex items-center justify-between pb-2.5 border-b border-petrol/20">
                        <span className="text-xs font-semibold text-petrol-900">Completed</span>
                        <span className="font-mono text-[11px] px-2 py-0.5 rounded-[6px] bg-petrol text-bone">
                          15
                        </span>
                      </div>
                      <div className="bg-stone-50 border border-petrol/20 rounded-[8px] p-3.5 space-y-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-moss-700 font-semibold">
                          <span className="w-2 h-2 rounded-[2px] bg-moss-700" />
                          Shipped
                        </span>
                        <p className="text-sm font-semibold text-ink">
                          Publish keyboard navigation shortcuts
                        </p>
                        <div className="flex items-center justify-between text-[11px] font-mono text-ink-500 pt-1">
                          <span>Completed</span>
                          <span>Maya K.</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'chat' && (
                  <div className="grid grid-cols-1 md:grid-cols-12 border border-stone-300 rounded-[10px] overflow-hidden bg-stone-50">
                    <div className="md:col-span-4 bg-stone-100 border-b md:border-b-0 md:border-r border-stone-300 p-4 space-y-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-500 block">
                        Project Rooms
                      </span>
                      <div className="space-y-1 text-xs">
                        <div className="px-3 py-2 rounded-[6px] bg-ink text-bone font-semibold flex items-center justify-between">
                          <span># core-release</span>
                          <span className="font-mono text-[11px] bg-vermilion px-1.5 py-0.5 rounded-[4px]">
                            2
                          </span>
                        </div>
                        <div className="px-3 py-2 rounded-[6px] text-ink-700 hover:bg-stone-200">
                          # design-reviews
                        </div>
                        <div className="px-3 py-2 rounded-[6px] text-ink-700 hover:bg-stone-200">
                          # general
                        </div>
                      </div>
                    </div>
                    <div className="md:col-span-8 p-5 space-y-4">
                      <div className="max-w-md bg-stone-100 border border-stone-300 rounded-[10px] p-3.5 space-y-1">
                        <div className="flex items-center justify-between text-[11px] font-mono text-ink-500">
                          <span className="font-semibold text-petrol">Maya K.</span>
                          <span>10:38 AM</span>
                        </div>
                        <p className="text-sm text-ink">
                          Uploaded revised schedule specs to card #114. Ready for sprint sign-off once QA passes.
                        </p>
                      </div>
                      <div className="max-w-md ml-auto bg-ink text-bone rounded-[10px] p-3.5 space-y-1">
                        <div className="flex items-center justify-between text-[11px] font-mono text-stone-400">
                          <span className="text-petrol-200 font-semibold">Rohan S.</span>
                          <span>10:42 AM · Read</span>
                        </div>
                        <p className="text-sm text-bone">
                          Reviewed and moved card #114 to Completed. Remaining launch dates updated on the calendar.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'calendar' && (
                  <div className="grid grid-cols-1 sm:grid-cols-5 border border-stone-300 rounded-[10px] divide-y sm:divide-y-0 sm:divide-x divide-stone-300 bg-stone-50">
                    {[
                      { day: 'Mon 14', items: [{ label: 'Design Audit', tone: 'petrol' }] },
                      { day: 'Tue 15', items: [{ label: 'Webhook Retry Fix', tone: 'vermilion' }] },
                      { day: 'Wed 16', items: [{ label: 'Mid-Sprint Review', tone: 'stone' }] },
                      { day: 'Thu 17', items: [{ label: 'QA Cutoff 5 PM', tone: 'vermilion' }] },
                      { day: 'Fri 18', items: [{ label: 'v2.4 Milestone', tone: 'petrol' }] },
                    ].map((col) => (
                      <div key={col.day} className="p-4 space-y-3">
                        <span className="font-mono text-xs font-semibold text-ink-600 block">
                          {col.day}
                        </span>
                        <div className="space-y-2">
                          {col.items.map((item) => (
                            <div
                              key={item.label}
                              className={`p-2.5 rounded-[6px] border text-xs font-medium ${
                                item.tone === 'vermilion'
                                  ? 'bg-vermilion-50 border-vermilion/30 text-vermilion-800'
                                  : item.tone === 'petrol'
                                  ? 'bg-petrol-100 border-petrol/25 text-petrol-900'
                                  : 'bg-stone-100 border-stone-300 text-ink'
                              }`}
                            >
                              {item.label}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ══ (3) ASYMMETRIC BENTO CAPABILITIES ══ */}
        <section id="bento" className="py-14 lg:py-16 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
          <HorizontalRule />

          <div className="max-w-2xl space-y-2">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink tracking-[-0.03em]">
              Built for teams shipping real software, not endless status decks.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Tile A (7 cols): Progress & Priority Breakdown */}
            <div className="lg:col-span-7 bg-stone-100 border border-stone-400 rounded-[12px] p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <h3 className="font-display font-bold text-2xl text-ink">
                  Real delivery percentages across active initiatives
                </h3>
                <p className="text-sm text-ink-600 max-w-xl">
                  Track open tasks, review queues, and overdue blockers rolled directly from live workspace activity without manual spreadsheet tallies.
                </p>
              </div>

              <div className="bg-stone-50 border border-stone-300 rounded-[10px] p-4 space-y-3">
                {[
                  { name: 'Checkout Reliability Sprint', count: '14/16', width: 'w-[88%]', fill: 'bg-petrol' },
                  { name: 'Customer Onboarding Flows', count: '9/14', width: 'w-[64%]', fill: 'bg-vermilion' },
                ].map((proj) => (
                  <div key={proj.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-medium text-ink">
                      <span>{proj.name}</span>
                      <span className="font-mono tabular-nums text-ink-600">{proj.count}</span>
                    </div>
                    <div className="h-2 bg-stone-200 rounded-[4px] overflow-hidden">
                      <div className={`h-full ${proj.width} ${proj.fill}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tile B (5 cols): Direct Attachments */}
            <div className="lg:col-span-5 bg-petrol-100 border border-petrol/25 rounded-[12px] p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <Paperclip className="w-5 h-5 text-petrol stroke-[2]" aria-hidden="true" />
                <h3 className="font-display font-bold text-2xl text-petrol-900">
                  Card-attached specs &amp; proofs
                </h3>
                <p className="text-sm text-petrol-900/80">
                  Preview design PDFs and deliverables right inside task drawers with size guards and instant download access.
                </p>
              </div>

              <div className="space-y-2 font-mono text-xs">
                <div className="bg-bone border border-petrol/20 rounded-[8px] px-3.5 py-2.5 flex items-center justify-between">
                  <span className="text-ink truncate">sprint-release-spec.pdf</span>
                  <span className="text-petrol shrink-0">2.4 MB</span>
                </div>
                <div className="bg-bone border border-petrol/20 rounded-[8px] px-3.5 py-2.5 flex items-center justify-between">
                  <span className="text-ink truncate">wireframe-grid-v2.png</span>
                  <span className="text-petrol shrink-0">840 KB</span>
                </div>
              </div>
            </div>

            {/* Tile C (5 cols): Targeted Alerts */}
            <div className="lg:col-span-5 bg-stone-200 border border-stone-400 rounded-[12px] p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div className="space-y-2">
                <Bell className="w-5 h-5 text-vermilion stroke-[2]" aria-hidden="true" />
                <h3 className="font-display font-bold text-2xl text-ink">
                  Filterable assignment alerts
                </h3>
                <p className="text-sm text-ink-600">
                  See direct task assignments, mentions, and approaching deadlines cleanly in one notification stream.
                </p>
              </div>

              <div className="bg-stone-50 border border-stone-300 rounded-[8px] divide-y divide-stone-300 text-xs">
                <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 font-medium text-ink min-w-0">
                    <Clock className="w-3.5 h-3.5 text-vermilion shrink-0" aria-hidden="true" />
                    <span className="truncate">2 tasks due within 24h</span>
                  </span>
                  <span className="font-mono text-[11px] text-vermilion font-semibold shrink-0">Unread</span>
                </div>
                <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 font-medium text-ink min-w-0">
                    <CheckSquare className="w-3.5 h-3.5 text-petrol shrink-0" aria-hidden="true" />
                    <span className="truncate">Maya assigned permission audit</span>
                  </span>
                  <span className="font-mono text-[11px] text-ink-500 shrink-0">14m</span>
                </div>
                <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 font-medium text-ink min-w-0">
                    <MessageSquare className="w-3.5 h-3.5 text-ink-600 shrink-0" aria-hidden="true" />
                    <span className="truncate">Mentioned in #core-release</span>
                  </span>
                  <span className="font-mono text-[11px] text-ink-500 shrink-0">1h</span>
                </div>
              </div>
            </div>

            {/* Tile D (7 cols): Team Workload & Role Clarity */}
            <div className="lg:col-span-7 bg-stone-50 border border-stone-400 rounded-[12px] p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div className="space-y-2">
                <Users className="w-5 h-5 text-ink stroke-[2]" aria-hidden="true" />
                <h3 className="font-display font-bold text-2xl text-ink">
                  Balanced member workload &amp; squad views
                </h3>
                <p className="text-sm text-ink-600 max-w-xl">
                  Assign owners, group specialists into functional squads, and monitor active ticket capacity per contributor.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                {[
                  { name: 'Maya Kulkarni', role: 'Lead Designer', active: '4 active', done: '11 done' },
                  { name: 'Rohan Sharma', role: 'Backend Engineer', active: '5 active', done: '14 done' },
                  { name: 'Elena Vance', role: 'QA Coordinator', active: '3 active', done: '9 done' },
                ].map((m) => (
                  <div key={m.name} className="bg-stone-100 border border-stone-300 rounded-[8px] p-3 space-y-1">
                    <p className="font-semibold text-ink truncate">{m.name}</p>
                    <p className="text-[11px] text-ink-500 truncate">{m.role}</p>
                    <p className="font-mono text-[11px] text-petrol pt-1">{m.active} · {m.done}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ══ (4) HIGH-CONTRAST DARK COMPARISON BAND ══ */}
        <section id="comparison" className="bg-ink text-bone py-16 lg:py-24 border-y border-ink-800">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
            <div className="space-y-3 max-w-2xl">
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-bone tracking-[-0.03em] leading-[1.04]">
                Fewer tabs, fewer forgotten handoffs.
              </h2>
            </div>

            <div className="border border-stone-500/35 rounded-[12px] overflow-hidden bg-ink-800/40">
              <div className="grid grid-cols-12 border-b border-stone-500/35 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.04em] sm:tracking-[0.1em] bg-ink-950/60">
                <div className="col-span-5 sm:col-span-6 p-3 sm:p-4 text-stone-300 font-semibold">
                  Daily Workflow
                </div>
                <div className="col-span-3 p-3 sm:p-4 border-l border-stone-500/35 text-center text-stone-400">
                  Other Tools
                </div>
                <div className="col-span-4 sm:col-span-3 p-3 sm:p-4 border-l border-stone-500/35 text-center text-petrol-200 font-semibold">
                  TeamFlow
                </div>
              </div>

              {[
                {
                  label: 'Task status tied directly to deadline calendar',
                  other: false,
                  ours: 'Single source',
                },
                {
                  label: 'Project-scoped chat channels with read tracking',
                  other: 'Separate app',
                  ours: 'Built into sidebar',
                },
                {
                  label: 'Global search across cards, projects, and members',
                  other: false,
                  ours: 'Ctrl K command menu',
                },
                {
                  label: 'Real workload breakdown without CSV exports',
                  other: 'Manual sheets',
                  ours: 'Live aggregation',
                },
              ].map((row, idx) => (
                <div
                  key={row.label}
                  className={`grid grid-cols-12 items-center text-xs sm:text-sm ${
                    idx > 0 ? 'border-t border-stone-500/25' : ''
                  }`}
                >
                  <div className="col-span-5 sm:col-span-6 p-3 sm:p-4 font-medium text-bone">{row.label}</div>
                  <div className="col-span-3 p-3 sm:p-4 border-l border-stone-500/25 text-center text-stone-400 flex items-center justify-center text-[11px] sm:text-xs">
                    {row.other === false ? (
                      <Minus className="w-4 h-4 text-stone-500" aria-label="Not included" />
                    ) : (
                      <span>{row.other}</span>
                    )}
                  </div>
                  <div className="col-span-4 sm:col-span-3 p-3 sm:p-4 border-l border-stone-500/25 text-center font-medium text-petrol-200 flex items-center justify-center gap-1.5 text-[11px] sm:text-xs">
                    <Check className="w-4 h-4 text-petrol-200 shrink-0 hidden sm:inline" aria-hidden="true" />
                    <span>{row.ours}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ FINAL CALL TO ACTION ══ */}
        <section className="bg-stone-100 py-16 lg:py-24">
          <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center space-y-6">
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-ink tracking-[-0.03em]">
              Open a focused workspace for your next sprint.
            </h2>
            <p className="text-sm sm:text-base text-ink-600 max-w-xl mx-auto">
              Create your workspace in under two minutes, invite contributors, and inspect boards, schedules, and discussions side by side.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Button
                as={Link}
                to="/register"
                variant="primary"
                size="lg"
                endIcon={<ArrowRight className="w-4 h-4" />}
              >
                Create Free Workspace
              </Button>
              <Button
                as={Link}
                to="/login"
                variant="outline"
                size="lg"
              >
                Sign In to Account
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Anchored Studio Footer */}
      <footer className="bg-stone-200 border-t border-stone-400 px-5 sm:px-8 lg:px-12 py-10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-3.5">
            <BrandEmblem size={40} />
            <div>
              <span className="font-display font-bold text-lg text-ink block leading-none">
                TeamFlow
              </span>
              <span className="font-mono text-[11px] text-ink-600 mt-1 block">
                Structured workspace for project teams.
              </span>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-6 text-xs font-semibold text-ink-700">
            <a href="#workspace-tour" className="hover:text-vermilion transition-colors">
              Workspace Tour
            </a>
            <Link to="/login" className="hover:text-vermilion transition-colors">
              Sign In
            </Link>
            <Link to="/register" className="hover:text-vermilion transition-colors">
              Create Account
            </Link>
            <Link to="/dashboard" className="hover:text-vermilion transition-colors">
              Dashboard
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;

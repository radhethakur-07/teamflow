import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Kanban,
  BarChart3,
  MessageSquare,
  Calendar,
  Paperclip,
  Check,
  Minus,
} from 'lucide-react';
import Button from '../components/common/Button.jsx';
import {
  BrandMark,
  SakuraCrest,
  BotanicalCanopyScene,
  CherryBranchCorner,
  CanopySealStamp,
  KaresansuiWaveStrip,
} from '../components/common/BotanicalMotifs.jsx';

export const LandingPage = () => {
  const [activeTab, setActiveTab] = useState('board');

  return (
    <div className="min-h-screen mat-washi text-charcoal flex flex-col overflow-x-hidden">
      <a
        href="#landing-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-[2px] focus:bg-forest-900 focus:text-cream focus:text-xs focus:font-bold focus:uppercase"
      >
        Skip to content
      </a>

      {/* Architectural Brutalist Masthead — Flush Ruled Grid */}
      <header className="sticky top-0 z-40 bg-cream border-b-2 border-forest-900 px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 shrink-0 group">
          <BrandMark size={34} variant="forest" className="group-hover:scale-105 transition-transform" />
          <div className="flex items-baseline gap-2">
            <span className="font-display font-bold text-2xl text-forest-900 tracking-tight">
              TeamFlow
            </span>
            <span className="hidden md:inline font-mono text-[10px] uppercase tracking-[0.18em] text-forest-700">
              Studio Workspace
            </span>
          </div>
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center h-full">
          <a
            href="#workflow"
            className="h-full px-5 flex items-center text-xs font-bold uppercase tracking-[0.1em] text-forest-900 border-l border-forest-900/20 hover:bg-sakura-200 transition-colors"
          >
            Workspace
          </a>
          <a
            href="#architecture"
            className="h-full px-5 flex items-center text-xs font-bold uppercase tracking-[0.1em] text-forest-900 border-l border-forest-900/20 hover:bg-peach-200 transition-colors"
          >
            Capabilities
          </a>
          <a
            href="#comparison"
            className="h-full px-5 flex items-center text-xs font-bold uppercase tracking-[0.1em] text-forest-900 border-x border-forest-900/20 hover:bg-forest-100 transition-colors"
          >
            Philosophy
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="px-3 py-2 text-xs font-bold uppercase tracking-[0.08em] text-forest-900 hover:text-sakura-700 transition-colors"
          >
            Sign In
          </Link>
          <Button
            as={Link}
            to="/register"
            variant="primary"
            size="sm"
            endIcon={<ArrowRight className="w-3.5 h-3.5" />}
          >
            Start Free
          </Button>
        </div>
      </header>

      <main id="landing-main" className="flex-1">
        {/* ══ HERO: COLLIDING COLOR PLANES × SCULPTURAL BOTANICAL ARCH ══ */}
        <section className="grid grid-cols-1 lg:grid-cols-12 border-b-2 border-forest-900">
          {/* Left Typographic Monolith (Warm Washi Cream) */}
          <div className="lg:col-span-7 px-5 sm:px-10 lg:px-14 py-12 lg:py-16 flex flex-col justify-between lg:border-r-2 border-forest-900 relative">
            <div className="space-y-8 max-w-2xl">
              {/* Ruled Editorial Kicker — No Pill */}
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-forest-700">
                <SakuraCrest size={16} />
                <span>Edition 01 — Forest &amp; Blossom</span>
                <span className="h-[1px] flex-1 max-w-[120px] bg-forest-900/25" aria-hidden="true" />
              </div>

              <h1 className="font-display font-bold text-forest-900 tracking-tight leading-[0.94] text-[clamp(2.85rem,6.2vw,5.4rem)]">
                Shape projects{' '}
                <em className="font-editorial italic font-normal text-sakura-700 block sm:inline">
                  with quiet power
                </em>{' '}
                and clear rhythm.
              </h1>

              <p className="text-base sm:text-lg text-ink-700 font-sans leading-relaxed max-w-xl">
                TeamFlow gathers project boards, creative briefs, shared schedules, and studio conversations inside one structured calm workspace built for teams that care about craft.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button
                  as={Link}
                  to="/register"
                  variant="forest"
                  size="lg"
                  endIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Open Your Workspace
                </Button>
                <Button
                  as={Link}
                  to="/login"
                  variant="sakura"
                  size="lg"
                >
                  Sign In to Studio
                </Button>
              </div>
            </div>

            {/* Ruled Architectural Discipline Row */}
            <div className="mt-12 pt-6 border-t-2 border-forest-900 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="border-l-2 border-forest-700 pl-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-500">
                  Visual Planning
                </p>
                <p className="font-display font-bold text-lg text-forest-900 mt-0.5">
                  Kanban &amp; Briefs
                </p>
              </div>
              <div className="border-l-2 border-sakura-600 pl-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-500">
                  Team Cadence
                </p>
                <p className="font-display font-bold text-lg text-forest-900 mt-0.5">
                  Shared Chat &amp; Calendar
                </p>
              </div>
              <div className="border-l-2 border-peach-500 pl-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-500">
                  Delivery Insights
                </p>
                <p className="font-display font-bold text-lg text-forest-900 mt-0.5">
                  Clear Progress Metrics
                </p>
              </div>
            </div>
          </div>

          {/* Right Botanical Sanctuary Slab (Deep Forest Lacquer + Sculptural Arch & Circle) */}
          <div className="lg:col-span-5 mat-forest-lacquer p-6 sm:p-10 flex flex-col items-center justify-center relative overflow-hidden min-h-[420px] border-t-2 lg:border-t-0 border-forest-900">
            {/* Circular Stamp Medallion */}
            <div className="absolute top-6 right-6 z-20 hidden sm:block text-cream">
              <CanopySealStamp size={92} label="STUDIO 01" />
            </div>

            {/* Arch Cutout Frame Holding Lightweight Vector Canopy */}
            <div className="relative w-full max-w-sm">
              <div className="shape-arch border-2 border-cream/35 bg-forest-950/60 overflow-hidden aspect-[4/4.6] relative">
                <BotanicalCanopyScene className="w-full h-full object-cover" />
              </div>

              {/* Overlapping Crisp Architectural Card Strip */}
              <div className="-mt-12 relative z-10 mx-4 mat-sakura-petal border-2 border-forest-900 p-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-forest-900 font-bold">
                    Autumn Lookbook
                  </p>
                  <p className="font-display font-bold text-lg text-forest-900 mt-0.5">
                    14 of 18 tasks shipped
                  </p>
                </div>
                <span className="font-mono text-2xl font-bold text-forest-900">
                  78%
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Wave Transition */}
        <KaresansuiWaveStrip className="w-full h-7 text-forest-900 border-b border-forest-900/15" />

        {/* ══ INTERACTIVE STUDIO COMMAND SHOWCASE ══ */}
        <section id="workflow" className="px-4 sm:px-8 lg:px-14 py-14 lg:py-20 border-b-2 border-forest-900">
          <div className="max-w-6xl mx-auto space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-sakura-700 font-bold block">
                  Inside The Workspace
                </span>
                <h2 className="font-display font-bold text-3xl sm:text-5xl text-forest-900 leading-[1.02] tracking-tight">
                  Every surface serves <em className="font-editorial italic font-normal text-forest-700">one coherent</em> rhythm.
                </h2>
              </div>

              {/* Brutalist Segmented Control — Sharp Zero-Radius */}
              <div
                role="tablist"
                aria-label="Workspace preview modes"
                className="inline-flex border-2 border-forest-900 bg-cream-50 shrink-0"
              >
                {[
                  { id: 'board', label: 'Task Board', Icon: Kanban },
                  { id: 'analytics', label: 'Progress', Icon: BarChart3 },
                  { id: 'chat', label: 'Team Chat', Icon: MessageSquare },
                ].map(({ id, label, Icon }, idx) => {
                  const active = activeTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(id)}
                      className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 text-xs font-bold uppercase tracking-[0.06em] transition-colors ${
                        idx > 0 ? 'border-l-2 border-forest-900' : ''
                      } ${
                        active
                          ? 'bg-forest-900 text-cream'
                          : 'text-forest-900 hover:bg-sakura-200'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* High-Contrast Showcase Frame */}
            <div className="border-2 border-forest-900 bg-cream-50">
              {/* Ruled Browser Chrome Strip */}
              <div className="px-5 py-3 border-b-2 border-forest-900 mat-forest-lacquer flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 bg-sakura-500 border border-cream/30 inline-block" />
                  <span className="w-3 h-3 bg-peach-400 border border-cream/30 inline-block" />
                  <span className="w-3 h-3 bg-forest-300 border border-cream/30 inline-block" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-cream/85 ml-2">
                    Studio — Seasonal Print Campaign
                  </span>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-sakura-200">
                  Live Workspace View
                </span>
              </div>

              <div className="p-5 sm:p-8 mat-washi">
                {activeTab === 'board' && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Sharp Rect Column */}
                    <div className="border-[1.5px] border-forest-900 bg-cream-50 p-5 space-y-4">
                      <div className="flex items-center justify-between border-b border-forest-900/15 pb-3">
                        <span className="font-mono text-xs font-bold uppercase tracking-[0.1em] text-forest-900">
                          01 · To Do
                        </span>
                        <span className="font-mono text-xs text-ink-500">03</span>
                      </div>
                      <div className="border-l-4 border-peach-500 bg-peach-50 p-3.5 space-y-1.5">
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-peach-800 font-bold">
                          High Priority
                        </span>
                        <p className="font-display font-bold text-base text-forest-900">
                          Finalize paper stock proofs
                        </p>
                        <p className="text-xs text-ink-600">
                          Compare ivory linen samples before print lock.
                        </p>
                      </div>
                      <div className="border-l-4 border-forest-700 bg-cream-100 p-3.5 space-y-1.5">
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-forest-700 font-bold">
                          Photography
                        </span>
                        <p className="font-display font-bold text-base text-forest-900">
                          Studio daylight shot list
                        </p>
                      </div>
                    </div>

                    {/* Leaf Curve Column */}
                    <div className="shape-leaf border-[1.5px] border-forest-900 mat-sakura-petal p-6 space-y-4">
                      <div className="flex items-center justify-between border-b border-forest-900/20 pb-3">
                        <span className="font-mono text-xs font-bold uppercase tracking-[0.1em] text-forest-900">
                          02 · In Review
                        </span>
                        <span className="font-mono text-xs font-bold text-forest-900">02</span>
                      </div>
                      <div className="bg-cream-50 border border-forest-900/25 p-4 space-y-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-sakura-700 font-bold">
                          Editorial
                        </span>
                        <p className="font-display font-bold text-base text-forest-900">
                          Approve winter lookbook copy
                        </p>
                        <p className="text-xs text-ink-600">
                          Maya K. uploaded revised typography layouts for sign-off.
                        </p>
                      </div>
                    </div>

                    {/* Flip Leaf Deep Forest Column */}
                    <div className="shape-leaf-flip border-[1.5px] border-forest-900 mat-forest-lacquer p-6 space-y-4">
                      <div className="flex items-center justify-between border-b border-cream/20 pb-3">
                        <span className="font-mono text-xs font-bold uppercase tracking-[0.1em] text-sakura-200">
                          03 · Shipped
                        </span>
                        <span className="font-mono text-xs font-bold text-cream">14</span>
                      </div>
                      <div className="bg-forest-950/60 border border-cream/20 p-4 space-y-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-peach-300 font-bold">
                          Completed
                        </span>
                        <p className="font-display font-bold text-base text-cream">
                          Release kit photography grid
                        </p>
                        <p className="text-xs text-cream/75">
                          Delivered on schedule by Rohan S.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'analytics' && (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                    <div className="md:col-span-5 mat-peach-plaster border-[1.5px] border-forest-900 shape-arch p-8 flex flex-col justify-between text-center">
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-forest-900 font-bold">
                        Completion Cadence
                      </span>
                      <p className="font-display font-bold text-7xl text-forest-900 my-4 leading-none">
                        78%
                      </p>
                      <p className="text-sm text-ink-800">
                        42 of 54 deliverables finalized cleanly ahead of Friday milestone review.
                      </p>
                    </div>
                    <div className="md:col-span-7 border-[1.5px] border-forest-900 bg-cream-50 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                      <div>
                        <h3 className="font-display font-bold text-2xl text-forest-900">
                          Team Workload Balance
                        </h3>
                        <p className="text-sm text-ink-600 mt-1">
                          Clear visibility across active sprints so nobody silently hits overload.
                        </p>
                      </div>
                      <div className="space-y-4">
                        {[
                          { label: 'Editorial Direction', pct: '86%', width: 'w-[86%]', bar: 'bg-forest-900' },
                          { label: 'Brand Illustration', pct: '64%', width: 'w-[64%]', bar: 'bg-sakura-600' },
                          { label: 'Print & Production', pct: '92%', width: 'w-[92%]', bar: 'bg-peach-500' },
                        ].map((row) => (
                          <div key={row.label} className="space-y-1.5">
                            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.06em] text-forest-900">
                              <span>{row.label}</span>
                              <span className="font-mono">{row.pct}</span>
                            </div>
                            <div className="h-3 bg-cream-200 border border-forest-900/20">
                              <div className={`h-full ${row.width} ${row.bar}`} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'chat' && (
                  <div className="grid grid-cols-1 md:grid-cols-12 border-[1.5px] border-forest-900 bg-cream-50">
                    <div className="md:col-span-4 mat-forest-lacquer p-5 space-y-3 border-b md:border-b-0 md:border-r-[1.5px] border-forest-900">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-sakura-200">
                        Project Rooms
                      </p>
                      <div className="space-y-1">
                        <div className="bg-sakura-500 text-forest-900 px-3 py-2 font-sans font-bold text-xs flex justify-between">
                          <span># winter-lookbook</span>
                          <span className="font-mono">2</span>
                        </div>
                        <div className="px-3 py-2 text-cream/80 text-xs font-medium hover:bg-forest-950/50">
                          # print-vendors
                        </div>
                        <div className="px-3 py-2 text-cream/80 text-xs font-medium hover:bg-forest-950/50">
                          # creative-critique
                        </div>
                      </div>
                    </div>
                    <div className="md:col-span-8 p-6 space-y-4">
                      <div className="max-w-md border-[1.5px] border-forest-900/20 bg-cream-100 p-3.5">
                        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-sakura-700 font-bold mb-1">
                          Maya K. · 10:42 AM
                        </p>
                        <p className="text-sm text-forest-900">
                          Updated cover typography with deeper forest ink contrast. Ready for final sign-off before afternoon proofing.
                        </p>
                      </div>
                      <div className="max-w-md ml-auto mat-forest-lacquer p-3.5 text-cream">
                        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-sakura-200 font-bold mb-1">
                          Rohan S. · 10:45 AM
                        </p>
                        <p className="text-sm">
                          Looks crisp. Marked the task ready for press and linked the final print PDF on the board.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ══ FOUR SCULPTURAL SHAPES & MATERIALS ══ */}
        <section id="architecture" className="px-4 sm:px-8 lg:px-14 py-16 lg:py-24 border-b-2 border-forest-900 mat-blush-vellum relative">
          <CherryBranchCorner className="top-0 right-0 w-44 h-44 text-forest-900" opacity={0.18} />

          <div className="max-w-6xl mx-auto space-y-12 relative z-10">
            <div className="max-w-2xl space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-forest-700 font-bold block">
                Sculpted Material System
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-forest-900 leading-[1.02]">
                Designed with tactile weight, <em className="font-editorial italic font-normal text-sakura-700">never boxy clutter</em>.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {/* Arch Material */}
              <div className="shape-arch mat-forest-lacquer border-2 border-forest-950 p-7 pt-16 sm:pt-14 flex flex-col justify-between space-y-6">
                <div className="w-11 h-11 bg-sakura-500 text-forest-900 flex items-center justify-center border border-forest-950">
                  <Kanban className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-2xl text-cream">
                    Structured Boards
                  </h3>
                  <p className="text-sm text-cream/85 leading-relaxed">
                    Organize daily work across focused columns with priority markers, due dates, and instant stage filtering.
                  </p>
                </div>
              </div>

              {/* Leaf Curve Material */}
              <div className="shape-leaf mat-sakura-petal border-2 border-forest-900 p-7 flex flex-col justify-between space-y-6">
                <div className="w-11 h-11 bg-forest-900 text-cream flex items-center justify-center">
                  <BarChart3 className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-2xl text-forest-900">
                    Progress Overview
                  </h3>
                  <p className="text-sm text-ink-800 leading-relaxed">
                    Spot overdue deadlines, review workload distribution, and watch project completion build across the week.
                  </p>
                </div>
              </div>

              {/* Chamfer Diagonal Cut Material */}
              <div className="shape-chamfer mat-peach-plaster border-2 border-forest-900 p-7 flex flex-col justify-between space-y-6">
                <div className="w-11 h-11 bg-cream-50 text-forest-900 border-[1.5px] border-forest-900 flex items-center justify-center">
                  <Calendar className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-2xl text-forest-900">
                    Shared Schedule
                  </h3>
                  <p className="text-sm text-ink-800 leading-relaxed">
                    View upcoming milestones, team sprints, and review dates together in monthly or weekly rhythms.
                  </p>
                </div>
              </div>

              {/* Reverse Leaf Moss Material */}
              <div className="shape-leaf-flip mat-moss-stone border-2 border-forest-900 p-7 flex flex-col justify-between space-y-6">
                <div className="w-11 h-11 bg-forest-900 text-peach-200 flex items-center justify-center">
                  <Paperclip className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-2xl text-ink-900">
                    Files &amp; Discussions
                  </h3>
                  <p className="text-sm text-ink-900/90 leading-relaxed">
                    Attach design proofs directly inside tasks and talk through feedback inside project-linked chat rooms.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══ RULED LEDGER COMPARISON ══ */}
        <section id="comparison" className="px-4 sm:px-8 lg:px-14 py-16 lg:py-24 border-b-2 border-forest-900">
          <div className="max-w-5xl mx-auto space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-sakura-700 font-bold block">
                Studio Contrast
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-forest-900">
                Calm craft over noisy sprawl.
              </h2>
            </div>

            <div className="border-2 border-forest-900 bg-cream-50 overflow-hidden">
              <div className="grid grid-cols-12 border-b-2 border-forest-900 mat-forest-lacquer text-cream font-mono text-[11px] sm:text-xs uppercase tracking-[0.08em] sm:tracking-[0.12em]">
                <div className="col-span-5 sm:col-span-6 p-3 sm:p-4 font-bold">Workflow</div>
                <div className="col-span-3 p-3 sm:p-4 border-l border-cream/20 text-center">Others</div>
                <div className="col-span-4 sm:col-span-3 p-3 sm:p-4 border-l border-cream/20 text-center text-sakura-200 font-bold">
                  TeamFlow
                </div>
              </div>

              {[
                {
                  label: 'Unified boards, deadlines, and project chat',
                  other: false,
                  ours: 'Built together',
                },
                {
                  label: 'Restful typography and high-contrast legibility',
                  other: false,
                  ours: 'High-contrast craft',
                },
                {
                  label: 'Direct task attachment previews alongside briefs',
                  other: 'Disjointed add-ons',
                  ours: 'Native cards',
                },
                {
                  label: 'Clear workspace isolation for distinct studios',
                  other: 'Cluttered feeds',
                  ours: 'Dedicated rooms',
                },
              ].map((row, idx) => (
                <div
                  key={row.label}
                  className={`grid grid-cols-12 items-center text-xs sm:text-sm ${
                    idx > 0 ? 'border-t border-forest-900/20' : ''
                  }`}
                >
                  <div className="col-span-5 sm:col-span-6 p-3 sm:p-4 font-medium text-forest-900">{row.label}</div>
                  <div className="col-span-3 p-3 sm:p-4 border-l border-forest-900/20 text-center text-ink-500 flex items-center justify-center gap-1 text-[11px] sm:text-xs">
                    {row.other === false ? (
                      <Minus className="w-4 h-4 text-ink-400" aria-label="Not included cleanly" />
                    ) : (
                      <span>{row.other}</span>
                    )}
                  </div>
                  <div className="col-span-4 sm:col-span-3 p-3 sm:p-4 border-l border-forest-900/20 bg-sakura-100/80 text-center font-bold text-forest-900 flex items-center justify-center gap-1.5 text-[11px] sm:text-xs">
                    <Check className="w-4 h-4 text-forest-800 shrink-0 hidden sm:inline" aria-hidden="true" />
                    <span>{row.ours}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ══ CLOSING CALL TO ACTION & FOOTER ══ */}
      <footer className="grid grid-cols-1 lg:grid-cols-12 border-t-0">
        <div className="lg:col-span-7 mat-sakura-petal px-6 sm:px-12 py-14 lg:py-20 flex flex-col justify-center space-y-6 lg:border-r-2 border-forest-900">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-forest-900 font-bold">
            Ready When Your Team Is
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-6xl text-forest-900 leading-[0.98]">
            Begin your next season <em className="font-editorial italic font-normal">without noise</em>.
          </h2>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              as={Link}
              to="/register"
              variant="forest"
              size="lg"
              endIcon={<ArrowRight className="w-4 h-4" />}
            >
              Create Free Account
            </Button>
            <Button
              as={Link}
              to="/login"
              variant="outline"
              size="lg"
            >
              Sign In
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5 mat-forest-lacquer px-6 sm:px-10 py-14 lg:py-20 flex flex-col justify-between space-y-8 border-t-2 lg:border-t-0 border-forest-900">
          <div className="flex items-start justify-between gap-4">
            <BrandMark size={40} variant="sakura" />
            <SakuraCrest size={28} petalColor="#EFC3A4" strokeColor="#FAF3E7" />
          </div>
          <div className="space-y-3">
            <p className="font-editorial italic text-2xl text-cream leading-snug">
              “Calm geometry, clear accountability, and warmer mornings for creative studios.”
            </p>
            <nav aria-label="Footer links" className="pt-4 border-t border-cream/20 flex flex-wrap gap-x-6 gap-y-2 text-xs font-bold uppercase tracking-[0.08em] text-sakura-200">
              <Link to="/login" className="hover:text-cream transition-colors">Sign In</Link>
              <Link to="/register" className="hover:text-cream transition-colors">Create Account</Link>
              <Link to="/dashboard" className="hover:text-cream transition-colors">Workspace</Link>
              <a href="#workflow" className="hover:text-cream transition-colors">Features</a>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;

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
  Calendar,
  Sparkles,
} from 'lucide-react';
import Button from '../components/common/Button.jsx';
import {
  BrandMark,
  CherryBranchCorner,
  BotanicalDivider,
  SakuraCrest,
  CanopySealStamp,
  KaresansuiWaveStrip,
} from '../components/common/BotanicalMotifs.jsx';

export const LandingPage = () => {
  const [activeTab, setActiveTab] = useState('board');

  return (
    <div className="min-h-screen bg-washi-grain text-charcoal flex flex-col overflow-x-hidden">
      <a
        href="#landing-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-forest-900 focus:text-cream focus:text-xs focus:font-semibold focus:shadow-elevated"
      >
        Skip to content
      </a>

      {/* Sticky Editorial Top Navigation */}
      <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur-md border-b-2 border-forest-900/15 px-4 sm:px-6 md:px-10 py-3.5 flex items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-3 shrink-0 group">
          <BrandMark size={36} variant="forest" className="group-hover:scale-105 transition-transform" />
          <div className="flex items-baseline gap-1.5">
            <span className="font-display font-bold text-xl text-forest-900 tracking-tight">
              TeamFlow
            </span>
            <span className="hidden sm:inline font-editorial italic text-base text-sakura-700">
              studio
            </span>
          </div>
        </Link>

        <nav
          aria-label="Landing navigation"
          className="hidden md:flex items-center gap-7 text-xs font-bold tracking-wide text-forest-900/80"
        >
          <a href="#workflow" className="hover:text-forest-700 transition-colors">
            Workspace Bento
          </a>
          <a href="#architecture" className="hover:text-forest-700 transition-colors">
            Craft &amp; Engine
          </a>
          <a href="#comparison" className="hover:text-forest-700 transition-colors">
            Comparison
          </a>
          <Link
            to="/status"
            className="px-3 py-1.5 rounded-full bg-forest-100 border border-forest-300/70 text-forest-900 hover:bg-sakura-100 hover:border-sakura-300 transition-colors inline-flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-forest-700 inline-block" aria-hidden="true" />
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
            <Button variant="sakura" size="sm" rightIcon={ArrowRight} className="whitespace-nowrap">
              <span className="sm:hidden">Start</span>
              <span className="hidden sm:inline">Get Started</span>
            </Button>
          </Link>
        </div>
      </header>

      <main id="landing-main" className="flex-1">
        {/* HERO SECTION — Layered Botanical Illustration + Interactive Kanban Bento */}
        <section className="relative overflow-hidden px-4 sm:px-6 md:px-10 pt-10 pb-16 md:pt-16 md:pb-24">
          {/* Ghosted Monumental Watermark Backdrop */}
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none select-none absolute -top-6 left-1/2 -translate-x-1/2 font-display font-extrabold text-[11rem] leading-none text-forest-900/[0.03] whitespace-nowrap"
          >
            BOTANICAL
          </div>

          <CherryBranchCorner className="hidden lg:block absolute top-0 right-0 w-80 opacity-70" />

          <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Copy & Editorial Contrast Hierarchy */}
            <div className="lg:col-span-6 text-left space-y-6 relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sakura-100 border border-sakura-300 text-sakura-800 text-xs font-bold shadow-xs">
                <SakuraCrest size={16} petalColor="#F2B8C6" strokeColor="#6B213B" />
                <span>Real-Time Multi-Tenant Agile Sanctuary</span>
              </div>

              <h1 className="text-4xl sm:text-5xl xl:text-[4.15rem] font-display font-bold text-forest-900 leading-[1.05] tracking-[-0.02em]">
                Where team{' '}
                <span className="font-editorial italic font-normal text-sakura-700 text-[1.12em] underline decoration-sakura-300 decoration-2 underline-offset-4">
                  momentum
                </span>{' '}
                blooms in vivid clarity.
              </h1>

              <p className="text-base sm:text-lg text-charcoal-700 max-w-[52ch] leading-relaxed font-medium">
                Unite drag-and-drop Kanban pipelines, encrypted workspace chat, delivery calendars, and live MongoDB aggregations inside a bold editorial sanctuary built to outshine dreary generic dashboards.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                <Link to="/register">
                  <Button variant="primary" size="lg" rightIcon={ArrowRight} className="w-full sm:w-auto">
                    Launch Free Sanctuary
                  </Button>
                </Link>
                <Link to="/dashboard">
                  <Button variant="sakura" size="lg" className="w-full sm:w-auto">
                    Open Live Workspace
                  </Button>
                </Link>
              </div>

              {/* Expressive Tinted Proof Tiles */}
              <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-bold">
                <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-forest-100/90 border border-forest-300/70 text-forest-900">
                  <Zap className="w-4 h-4 text-forest-700 shrink-0 stroke-[2.2]" aria-hidden="true" />
                  <span>Socket.IO Live Sync</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-sakura-100/90 border border-sakura-300/80 text-sakura-800">
                  <ShieldCheck className="w-4 h-4 text-sakura-700 shrink-0 stroke-[2.2]" aria-hidden="true" />
                  <span>4-Tier Tenant RBAC</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-peach-100/90 border border-peach-300 text-forest-900">
                  <Sparkles className="w-4 h-4 text-peach-700 shrink-0 stroke-[2.2]" aria-hidden="true" />
                  <span>Brevo OTP Verified</span>
                </div>
              </div>
            </div>

            {/* Right: Overlapping Custom Japanese Botanical Art + Live Interactive Workspace Showcase */}
            <div className="lg:col-span-6 relative">
              {/* Top Framing Woodblock Artwork Card */}
              <div className="relative rounded-3xl overflow-hidden border-2 border-forest-900 shadow-postal-emerald bg-forest-900">
                <img
                  src="/assets/art/hero-botanical-sanctuary.jpg"
                  alt="Enchanted emerald forest ridges with pink cherry blossoms illuminated by warm morning sunlight"
                  className="w-full h-56 sm:h-64 md:h-72 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-transparent pointer-events-none" />
                <div className="absolute top-3 left-3 flex items-center gap-2 px-3 py-1 rounded-full bg-cream/95 border border-forest-900 text-forest-900 text-[11px] font-mono font-bold shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-sakura-500 animate-pulse" />
                  <span>SPRING CANOPY EDITION</span>
                </div>
              </div>

              {/* Overlapping Live Interactive Workspace Showcase Window */}
              <div className="relative -mt-10 sm:-mt-14 mx-2 sm:mx-5 bg-cream-50 border-2 border-forest-900 rounded-3xl shadow-postal overflow-hidden text-left">
                {/* Dark Emerald Titlebar + Interactive Switcher */}
                <div className="bg-forest-emerald-grad px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-cream border-b-2 border-forest-900">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-sakura-200" aria-hidden="true" />
                    <span className="w-2.5 h-2.5 rounded-full bg-peach-200" aria-hidden="true" />
                    <span className="w-2.5 h-2.5 rounded-full bg-forest-300" aria-hidden="true" />
                    <span className="text-xs font-mono font-bold text-cream ml-1.5">
                      Core API Sprint
                    </span>
                  </div>

                  <div className="flex items-center gap-1 bg-forest-950/70 p-1 rounded-xl border border-sakura-200/25">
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
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                            active
                              ? 'bg-sakura-200 text-forest-900 shadow-xs'
                              : 'text-cream/85 hover:text-sakura-100'
                          }`}
                        >
                          <TabIcon className="w-3.5 h-3.5 stroke-[2]" aria-hidden="true" />
                          <span>{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Stateful Showcase Body */}
                <div className="p-4 sm:p-5 bg-cream bg-washi-grain space-y-3 min-h-[250px] flex flex-col justify-between">
                  {activeTab === 'board' && (
                    <div className="space-y-2.5">
                      <div className="bg-peach-cream-grad border border-peach-300 rounded-2xl p-3.5 shadow-xs space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="bg-forest-900 text-peach-100 rounded-full px-2.5 py-0.5 font-bold text-[11px]">
                            In Progress
                          </span>
                          <span className="text-forest-900 font-mono font-bold text-[11px] tabular-nums">
                            Due Nov 12
                          </span>
                        </div>
                        <p className="text-sm font-display font-bold text-forest-900">
                          Enforce cross-tenant workspace RBAC guard
                        </p>
                        <div className="flex items-center justify-between pt-1.5 border-t border-forest-900/15 text-[11px] font-semibold text-forest-900/75">
                          <span>Checklist 3/4</span>
                          <span>Maya L.</span>
                        </div>
                      </div>

                      <div className="bg-sakura-peach-grad border border-sakura-400 rounded-2xl p-3.5 shadow-xs space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="bg-cream-50 text-sakura-800 border border-sakura-300 rounded-full px-2.5 py-0.5 font-bold text-[11px]">
                            High Priority
                          </span>
                          <span className="text-forest-900 font-mono font-semibold text-[11px]">
                            Stage: Review
                          </span>
                        </div>
                        <p className="text-sm font-display font-bold text-forest-900">
                          Optimize MongoDB velocity aggregation pipeline
                        </p>
                      </div>

                      <div className="flex items-center justify-between bg-forest-900 text-cream rounded-2xl p-3.5 text-xs">
                        <span className="font-semibold text-cream truncate pr-3">
                          Wire Brevo OTP email verification &amp; token rotation
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-sakura-200 text-forest-900 font-bold text-[11px] shrink-0">
                          Done
                        </span>
                      </div>
                    </div>
                  )}

                  {activeTab === 'analytics' && (
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-forest-emerald-grad p-4 rounded-2xl text-cream border border-forest-800 space-y-1">
                          <p className="text-xs font-semibold text-peach-100">Completion Rate</p>
                          <p className="text-3xl font-display font-bold text-sakura-200 tabular-nums">
                            84%
                          </p>
                        </div>
                        <div className="bg-sakura-peach-grad p-4 rounded-2xl text-forest-900 border border-sakura-400 space-y-1">
                          <p className="text-xs font-bold text-sakura-900">Sprint Velocity</p>
                          <p className="text-3xl font-display font-bold text-forest-900 tabular-nums">
                            42
                          </p>
                        </div>
                      </div>

                      <div className="bg-sage-moss-grad p-4 rounded-2xl border border-forest-400/60 space-y-2">
                        <div className="flex justify-between text-xs font-bold text-forest-950">
                          <span>Weekly Sprint Target</span>
                          <span className="font-mono tabular-nums">38 / 45 tasks</span>
                        </div>
                        <div className="w-full h-3 bg-cream/60 rounded-full overflow-hidden border border-forest-900/20">
                          <div className="h-full bg-forest-900 rounded-full w-[84%]" />
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'chat' && (
                    <div className="space-y-2.5">
                      <div className="bg-cream-50 border border-forest-900/20 rounded-2xl p-3 space-y-1">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-bold text-forest-900">Maya Lin (#core-api)</span>
                          <span className="font-mono text-ink-500">10:42 AM</span>
                        </div>
                        <p className="text-xs text-charcoal leading-relaxed">
                          MongoDB sprint index aggregation deployed. Latency dropped from 180ms to 24ms.
                        </p>
                      </div>

                      <div className="bg-forest-emerald-grad text-cream rounded-2xl p-3 space-y-1 ml-6">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-bold text-sakura-200">You</span>
                          <span className="font-mono text-peach-100/80">Read 10:44 AM</span>
                        </div>
                        <p className="text-xs text-cream leading-relaxed">
                          Live Socket room broadcast confirmed. Moving card into Production Review!
                        </p>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-sakura-800 bg-sakura-100 border border-sakura-300 rounded-xl px-3 py-2 font-medium">
                        <span className="w-2 h-2 rounded-full bg-sakura-700 animate-pulse" />
                        <span>Alex Chen is typing in #core-api...</span>
                      </div>
                    </div>
                  )}

                  <div className="pt-2 border-t border-cream-300 flex items-center justify-between text-[11px] font-bold text-forest-900/70">
                    <span>Interactive workspace preview</span>
                    <span className="font-mono text-sakura-700">MongoDB Atlas &bull; Socket.IO</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Wave Divider into Deep Enchanted Forest Section */}
        <KaresansuiWaveStrip fillColor="#0B221B" />

        {/* SECTION 2: FULL-BLEED DEEP FOREST ASYMMETRIC BENTO ECOSYSTEM */}
        <section
          id="workflow"
          className="bg-forest-950 pattern-seigaiha-dark text-cream px-4 sm:px-6 md:px-10 py-16 md:py-24"
        >
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-sakura-200/20 pb-8">
              <div className="text-left space-y-3 max-w-2xl">
                <span className="inline-block text-xs font-mono font-bold uppercase tracking-widest text-sakura-200">
                  Expressive Workspace Architecture
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-cream leading-tight">
                  One vivid{' '}
                  <span className="font-editorial italic font-normal text-sakura-200 text-[1.15em]">
                    canopy
                  </span>{' '}
                  designed for shipping squads.
                </h2>
              </div>

              <div className="flex items-center gap-4 text-left md:text-right">
                <CanopySealStamp label="EDITION IV" size={76} className="text-sakura-200 hidden sm:block" />
                <p className="text-sm text-peach-100/90 max-w-xs leading-relaxed">
                  Every tool uses distinct botanical surfaces and crisp contrast so priorities, velocity, and conversations stand out immediately.
                </p>
              </div>
            </div>

            {/* Asymmetric Color-Blocked 12-Col Bento Matrix */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 text-left">
              {/* Tile 01: Warm Cream Paper Editorial Card */}
              <div className="md:col-span-7 bg-cream-50 bg-washi-grain border-2 border-sakura-200 rounded-3xl p-7 text-forest-900 shadow-postal-sakura flex flex-col justify-between gap-6 group hover:-translate-y-1 transition-transform duration-200 ease-botanical">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2 max-w-lg">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-100 text-forest-900 border border-forest-300 text-xs font-bold">
                      <Kanban className="w-3.5 h-3.5 stroke-[2]" />
                      <span>Multi-Stage Kanban</span>
                    </div>
                    <h3 className="text-2xl font-display font-bold text-forest-900">
                      Drag-and-drop workflows synced live to every teammate
                    </h3>
                    <p className="text-sm text-ink-600 leading-relaxed">
                      Move tickets across To Do, In Progress, Review, and Completed lanes with instant Socket.IO broadcasting, Cloudinary file previews, checklists, and live comment drawers.
                    </p>
                  </div>
                  <span className="font-editorial italic text-6xl text-forest-900/15 leading-none select-none">
                    01
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-cream-300">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-sakura-200 text-forest-900">
                    To Do Stage
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-peach-200 text-forest-900">
                    In Progress
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-forest-100 text-forest-900 border border-forest-300">
                    In Review
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-forest-900 text-cream">
                    Completed
                  </span>
                </div>
              </div>

              {/* Tile 02: Vibrant Sakura-Peach Sunset Card */}
              <div className="md:col-span-5 bg-sakura-peach-grad border-2 border-cream rounded-3xl p-7 text-forest-900 flex flex-col justify-between gap-6 group hover:-translate-y-1 transition-transform duration-200 ease-botanical">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-forest-900 text-sakura-200 flex items-center justify-center shadow-soft">
                    <MessageSquare className="w-5 h-5 stroke-[2]" />
                  </div>
                  <span className="font-editorial italic text-6xl text-forest-900/20 leading-none select-none">
                    02
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-display font-bold text-forest-900">
                    Scoped Project Channels &amp; Direct Threads
                  </h3>
                  <p className="text-sm text-forest-900/85 font-medium leading-relaxed">
                    Authorized room guards verify project membership on every handshake, supporting live typing indicators, unread badges, and read receipts.
                  </p>
                </div>

                <div className="bg-cream/90 border border-forest-900/20 rounded-2xl px-4 py-2.5 text-xs font-bold text-forest-900 flex items-center justify-between">
                  <span>#design-system-v3</span>
                  <span className="px-2 py-0.5 rounded-full bg-forest-900 text-sakura-200 font-mono">
                    3 live
                  </span>
                </div>
              </div>

              {/* Tile 03: Rich Sage-Moss Gradient Card */}
              <div className="md:col-span-4 bg-sage-moss-grad border border-cream/40 rounded-3xl p-7 text-forest-950 flex flex-col justify-between gap-5 group hover:-translate-y-1 transition-transform duration-200 ease-botanical">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-forest-950/75">
                    Atlas Analytics
                  </span>
                  <BarChart3 className="w-5 h-5 text-forest-950 stroke-[2]" />
                </div>
                <div>
                  <p className="text-5xl font-display font-bold text-forest-950 tabular-nums leading-none">
                    100%
                  </p>
                  <p className="text-sm font-bold text-forest-950 mt-2">
                    Database-verified sprint completion &amp; overdue aggregations
                  </p>
                </div>
                <p className="text-xs text-forest-950/80 font-medium leading-relaxed">
                  Zero invented figures. Filter 7D, 30D, 90D, or lifetime project metrics in real time.
                </p>
              </div>

              {/* Tile 04: Warm Peach-Cream Card */}
              <div className="md:col-span-4 bg-peach-cream-grad border border-peach-300 rounded-3xl p-7 text-forest-900 flex flex-col justify-between gap-5 group hover:-translate-y-1 transition-transform duration-200 ease-botanical">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-peach-700">
                    Delivery Rhythm
                  </span>
                  <Calendar className="w-5 h-5 text-forest-900 stroke-[2]" />
                </div>
                <h3 className="text-2xl font-display font-bold text-forest-900 leading-snug">
                  Monthly &amp; Weekly Milestone Timelines
                </h3>
                <div className="grid grid-cols-5 gap-1.5 text-center font-mono text-xs font-bold">
                  {['14', '15', '16', '17', '18'].map((d) => (
                    <div
                      key={d}
                      className={`py-2 rounded-xl border ${
                        d === '16'
                          ? 'bg-sakura-200 border-forest-900 text-forest-900 shadow-xs'
                          : 'bg-cream/80 border-peach-300 text-forest-900/75'
                      }`}
                    >
                      {d}
                    </div>
                  ))}
                </div>
              </div>

              {/* Tile 05: Deep Emerald Canopy Card */}
              <div className="md:col-span-4 bg-forest-emerald-grad border border-sakura-200/35 rounded-3xl p-7 text-cream flex flex-col justify-between gap-5 group hover:-translate-y-1 transition-transform duration-200 ease-botanical">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-sakura-200">
                    Tenant Security
                  </span>
                  <ShieldCheck className="w-5 h-5 text-sakura-200 stroke-[2]" />
                </div>
                <h3 className="text-2xl font-display font-bold text-cream leading-snug">
                  Strict RBAC &amp; Hashed Brevo Email OTPs
                </h3>
                <p className="text-xs text-peach-100/90 leading-relaxed">
                  Role-isolated workspaces, Helmet CORS whitelists, encrypted OTP verification, and rate-limited auth pipelines.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: PEACH-BLUSH EDITORIAL ARCHITECTURE & INFRASTRUCTURE BAND */}
        <section
          id="architecture"
          className="bg-peach-cream-grad pattern-lattice-sage border-y-2 border-forest-900 px-4 sm:px-6 md:px-10 py-16 md:py-24"
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center text-left">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-900 text-sakura-200 text-xs font-mono font-bold">
                <span>PRODUCTION STACK</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-forest-900 leading-[1.08]">
                Artisanal surface craft,{' '}
                <span className="font-editorial italic font-normal text-sakura-800 text-[1.12em]">
                  industrial
                </span>{' '}
                backbone.
              </h2>
              <p className="text-sm sm:text-base text-forest-900/80 font-medium leading-relaxed">
                Designed without visual compromise on top of battle-tested MERN engineering ready for instant Vercel and Render deployment.
              </p>

              <BotanicalDivider />

              <div className="flex items-center gap-3 pt-1">
                <Link to="/status">
                  <Button variant="primary" size="md" rightIcon={ArrowRight}>
                    Inspect Health Probe
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-forest-emerald-grad pattern-seigaiha-dark text-cream p-6 rounded-3xl border border-forest-900 shadow-elevated space-y-3">
                <div className="w-10 h-10 rounded-xl bg-sakura-200 text-forest-900 flex items-center justify-center">
                  <Database className="w-5 h-5 stroke-[2]" />
                </div>
                <h3 className="font-display font-bold text-xl text-cream">
                  MongoDB Atlas Pipelines
                </h3>
                <p className="text-xs text-peach-100/90 leading-relaxed">
                  Indexed schemas, multi-tenant document isolation, and server-side stage velocity queries.
                </p>
              </div>

              <div className="bg-cream-50 border-2 border-forest-900 rounded-3xl p-6 shadow-postal-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-sakura-200 text-forest-900 border border-forest-900/20 flex items-center justify-center">
                  <Upload className="w-5 h-5 stroke-[2]" />
                </div>
                <h3 className="font-display font-bold text-xl text-forest-900">
                  Cloudinary Task Media
                </h3>
                <p className="text-xs text-ink-600 leading-relaxed">
                  Guarded 10MB file uploads attached directly to tasks with instant image thumbnails inside drawers.
                </p>
              </div>

              <div className="sm:col-span-2 bg-sakura-100 border-2 border-forest-900 rounded-3xl p-6 shadow-postal-sakura flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-xl text-forest-900">
                    Global Keyboard Command Menu
                  </h3>
                  <p className="text-xs font-medium text-sakura-800">
                    Jump across tasks, projects, and squad teammates in one keystroke from any screen.
                  </p>
                </div>
                <kbd className="px-4 py-2 rounded-2xl bg-forest-900 text-sakura-200 font-mono text-sm font-bold shrink-0 self-start sm:self-center shadow-soft">
                  Ctrl + K
                </kbd>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: VIVID COMPARISON TABLE */}
        <section id="comparison" className="px-4 sm:px-6 md:px-10 py-16 md:py-24">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-left">
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-sakura-700">
                  Side-by-Side Discipline
                </span>
                <h2 className="text-3xl sm:text-4xl font-display font-bold text-forest-900">
                  Engineered past boring software defaults
                </h2>
              </div>
              <p className="text-sm text-ink-600 max-w-sm">
                Contrast expressive visual hierarchy with rigid legacy enterprise suites and noisy chat apps.
              </p>
            </div>

            <div className="bg-cream-50 border-2 border-forest-900 rounded-3xl shadow-postal overflow-hidden text-left">
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse min-w-[660px]">
                  <thead>
                    <tr className="border-b-2 border-forest-900 bg-cream-200/85">
                      <th className="py-4 px-6 font-display font-bold text-forest-900">
                        Capability
                      </th>
                      <th className="py-4 px-6 font-display font-bold text-sakura-200 bg-forest-900">
                        TeamFlow Studio
                      </th>
                      <th className="py-4 px-6 font-semibold text-ink-600">
                        Generic SaaS Dashboards
                      </th>
                      <th className="py-4 px-6 font-semibold text-ink-600">
                        Ad-Hoc Chat Channels
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-cream-300">
                    <tr>
                      <td className="py-4 px-6 font-bold text-forest-900">Visual Atmosphere</td>
                      <td className="py-4 px-6 bg-forest-900 text-cream font-semibold">
                        Editorial Forest &amp; Sakura Bento craft
                      </td>
                      <td className="py-4 px-6 text-ink-600">Monotonous flat white cards</td>
                      <td className="py-4 px-6 text-ink-600">Cramped chronological text feeds</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-bold text-forest-900">Real-Time Sync</td>
                      <td className="py-4 px-6 bg-forest-900 text-sakura-200 font-semibold">
                        Authenticated Socket.IO room guards
                      </td>
                      <td className="py-4 px-6 text-ink-600">Delayed manual polling</td>
                      <td className="py-4 px-6 text-ink-600">Messages detached from delivery status</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-bold text-forest-900">Data Integrity</td>
                      <td className="py-4 px-6 bg-forest-900 text-cream font-semibold">
                        Live MongoDB Atlas aggregations
                      </td>
                      <td className="py-4 px-6 text-ink-600">Rigid static exports</td>
                      <td className="py-4 px-6 text-ink-600">Lost deadlines in scrollback</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-bold text-forest-900">Access Isolation</td>
                      <td className="py-4 px-6 bg-forest-900 text-peach-200 font-semibold">
                        4-Tier Tenant RBAC + Brevo OTP
                      </td>
                      <td className="py-4 px-6 text-ink-600">Bloated seat configuration</td>
                      <td className="py-4 px-6 text-ink-600">Public channel leakage risks</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="px-6 py-2.5 bg-cream-200/80 border-t border-cream-300 flex items-center justify-between text-[11px] font-mono font-semibold text-forest-900/75">
                <span>Swipe horizontally on small screens</span>
                <span>Updated Architecture</span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: MONUMENTAL ENCHANTED CANOPY FOOTER */}
        <footer className="relative overflow-hidden bg-forest-950 pattern-seigaiha-dark text-cream border-t-2 border-forest-900">
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute bottom-10 left-1/2 -translate-x-1/2 font-display font-extrabold text-[8rem] sm:text-[13rem] leading-none text-cream/[0.03] whitespace-nowrap"
          >
            TEAMFLOW
          </div>

          <div className="relative max-w-5xl mx-auto px-6 py-20 md:py-24 text-center space-y-7">
            <div className="inline-flex items-center justify-center">
              <SakuraCrest size={34} petalColor="#F2B8C6" strokeColor="#FAF3E7" coreColor="#EFC3A4" />
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-cream leading-[1.08]">
              Make your team&apos;s workspace a daily{' '}
              <span className="font-editorial italic font-normal text-sakura-200 text-[1.15em]">
                sanctuary.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-peach-100/90 max-w-lg mx-auto leading-relaxed">
              Full MERN production stack engineered with React, Vite, Express, MongoDB Atlas, Brevo OTP verification, and Socket.IO.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-3.5 pt-2">
              <Link to="/register">
                <Button variant="sakura" size="lg" rightIcon={ArrowRight} className="w-full sm:w-auto">
                  Create Workspace
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  Open Dashboard
                </Button>
              </Link>
            </div>

            <div className="pt-10 border-t border-sakura-200/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-forest-200">
              <div className="flex items-center gap-2.5">
                <BrandMark size={26} variant="sakura" />
                <span className="font-medium">&copy; {new Date().getFullYear()} TeamFlow Workspace Systems</span>
              </div>
              <div className="flex items-center gap-6 font-semibold">
                <Link to="/login" className="hover:text-sakura-200 transition-colors">
                  Sign In
                </Link>
                <Link to="/register" className="hover:text-sakura-200 transition-colors">
                  Register
                </Link>
                <Link to="/status" className="hover:text-sakura-200 transition-colors">
                  System Status
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default LandingPage;

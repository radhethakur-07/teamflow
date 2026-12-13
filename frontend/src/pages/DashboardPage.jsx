import React, { useState, useEffect, useCallback } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import {
  Plus,
  FolderKanban,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  BarChart3,
  RefreshCw,
  Flame,
} from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import analyticsService from '../services/analyticsService.js';
import StatWidget from '../components/domain/StatWidget.jsx';
import Button from '../components/common/Button.jsx';
import Badge from '../components/common/Badge.jsx';
import Avatar from '../components/common/Avatar.jsx';
import { CherryBranchCorner, SakuraCrest } from '../components/common/BotanicalMotifs.jsx';

export const DashboardPage = () => {
  const { onOpenNewTask } = useOutletContext() || {};
  const { currentUser, projects, tasks, workspace } = useApp();

  const [timeframe, setTimeframe] = useState('30d');
  const [analytics, setAnalytics] = useState(null);
  const [isLoadingAnalytics, setIsLoadingAnalytics] = useState(true);
  const [analyticsError, setAnalyticsError] = useState(null);

  const fetchAnalytics = useCallback(async () => {
    const wsId = workspace?._id || workspace?.id;
    if (!wsId) {
      setIsLoadingAnalytics(false);
      return;
    }

    setIsLoadingAnalytics(true);
    setAnalyticsError(null);
    try {
      const data = await analyticsService.getWorkspaceAnalytics(wsId, timeframe);
      setAnalytics(data);
    } catch (err) {
      console.error('Failed to load workspace analytics:', err);
      setAnalyticsError(err.message || 'Failed to retrieve analytics metrics.');
    } finally {
      setIsLoadingAnalytics(false);
    }
  }, [workspace, timeframe]);

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  const displayName = currentUser?.name || 'Workspace Member';
  const firstName = displayName.split(' ')[0];

  const taskBreakdown = analytics?.taskBreakdown || {
    total: tasks.length,
    todo: tasks.filter((t) => t.column === 'todo').length,
    inprogress: tasks.filter(
      (t) => t.column === 'inprogress' || t.column === 'in_progress'
    ).length,
    review: tasks.filter(
      (t) => t.column === 'review' || t.column === 'in_review'
    ).length,
    done: tasks.filter((t) => t.column === 'done' || t.column === 'completed')
      .length,
    completionRate:
      tasks.length > 0
        ? Math.round(
            (tasks.filter((t) => t.column === 'done' || t.column === 'completed')
              .length /
              tasks.length) *
              100
          )
        : 0,
  };

  const projectMetrics = analytics?.projectMetrics || [];
  const teamWorkload = analytics?.teamWorkload || [];
  const overdueSummary = analytics?.overdueSummary || { count: 0, tasks: [] };
  const completionRate =
    typeof taskBreakdown?.completionRate === 'number'
      ? taskBreakdown.completionRate
      : taskBreakdown?.total > 0
      ? Math.round(((taskBreakdown.done || 0) / taskBreakdown.total) * 100)
      : 0;
  const rawVelocity = analytics?.activityVelocity;
  const activityVelocity =
    typeof rawVelocity === 'object' && rawVelocity !== null
      ? rawVelocity.totalEvents ?? 0
      : rawVelocity ?? 0;

  const urgentTasks = tasks
    .filter((t) => t.priority === 'urgent' || t.priority === 'high')
    .slice(0, 5);

  return (
    <div className="space-y-7 text-left">
      {/* Enchanted Canopy Editorial Banner */}
      <div className="relative overflow-hidden bg-forest-emerald-grad pattern-seigaiha-dark text-cream rounded-3xl p-6 sm:p-8 border-2 border-forest-950 shadow-elevated">
        <CherryBranchCorner className="hidden md:block absolute -top-2 -right-4 w-72 opacity-20" />

        <div className="relative z-10 flex flex-col xl:flex-row xl:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-cream tracking-tight leading-tight">
                Good to see you,{' '}
                <span className="font-editorial italic font-normal text-sakura-200 text-[1.15em]">
                  {firstName}
                </span>
              </h1>
              <Badge variant="peach" size="md">
                {workspace?.name || 'Workspace'}
              </Badge>
            </div>
            <p className="text-sm text-peach-100/90 font-medium max-w-2xl">
              Real-time database aggregations, workflow cadence, and live team momentum across your sanctuary.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {/* Dark Canopy Timeframe Switcher */}
            <div className="inline-flex items-center gap-1 p-1 bg-forest-950/70 border border-sakura-200/30 rounded-2xl">
              {['7d', '30d', '90d', 'all'].map((tf) => (
                <button
                  key={tf}
                  type="button"
                  onClick={() => setTimeframe(tf)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                    timeframe === tf
                      ? 'bg-sakura-200 text-forest-900 shadow-xs'
                      : 'text-cream/85 hover:text-sakura-100'
                  }`}
                >
                  {tf === '7d' ? '7D' : tf === '30d' ? '30D' : tf === '90d' ? '90D' : 'All'}
                </button>
              ))}
            </div>

            <Button
              variant="secondary"
              size="sm"
              leftIcon={RefreshCw}
              onClick={fetchAnalytics}
              isLoading={isLoadingAnalytics}
              title="Refresh database aggregations"
            >
              Sync
            </Button>

            <Button
              variant="sakura"
              size="sm"
              leftIcon={Plus}
              onClick={onOpenNewTask}
            >
              New Task
            </Button>
          </div>
        </div>
      </div>

      {/* Explicit Analytics Error Banner */}
      {analyticsError && (
        <div className="p-4 bg-crimson-100 border-2 border-crimson-500 rounded-2xl flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs font-bold text-crimson-700">
            <AlertCircle className="w-4 h-4 shrink-0 stroke-[2.2]" />
            <span>{analyticsError}</span>
          </div>
          <Button variant="secondary" size="sm" onClick={fetchAnalytics}>
            Retry
          </Button>
        </div>
      )}

      {/* Primary KPI Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatWidget
          title="Active Projects"
          value={projects.filter((p) => p.status === 'active').length}
          change={`${projects.length} total projects`}
          trend="up"
          color="forest"
          icon={FolderKanban}
        />
        <StatWidget
          title="Completion Rate"
          value={`${completionRate}%`}
          change={`${taskBreakdown.done || 0} of ${taskBreakdown.total || 0} completed`}
          trend={completionRate >= 50 ? 'up' : 'neutral'}
          color="sakura"
          icon={CheckCircle2}
        />
        <StatWidget
          title="Overdue Tasks"
          value={overdueSummary.count}
          change={
            overdueSummary.count === 0 ? 'All tasks on schedule' : 'Needs immediate attention'
          }
          trend={overdueSummary.count === 0 ? 'up' : 'down'}
          color={overdueSummary.count > 0 ? 'crimson' : 'moss'}
          icon={AlertCircle}
        />
        <StatWidget
          title="Activity Velocity"
          value={activityVelocity}
          change="Audited team events"
          trend="up"
          color="peach"
          icon={Flame}
        />
      </div>

      {/* Asymmetric Editorial Row 1 (7 / 5) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Workflow Stage Distribution — Warm Cream Poster Card */}
        <div className="lg:col-span-7 bg-cream-50 bg-washi-grain border-2 border-forest-900 rounded-3xl shadow-postal-sm overflow-hidden flex flex-col justify-between">
          <div className="px-6 py-4 border-b border-cream-300 bg-peach-cream-grad/75 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-forest-900 text-sakura-200 flex items-center justify-center">
                <BarChart3 className="w-4 h-4 stroke-[2]" />
              </div>
              <h2 className="text-base font-display font-bold text-forest-900">
                Workflow Stage Distribution ({taskBreakdown.total})
              </h2>
            </div>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-cream-50 border border-forest-900/20 text-forest-900 uppercase">
              Window: {timeframe}
            </span>
          </div>

          <div className="p-6 space-y-5 flex-1 flex flex-col justify-center">
            {/* Multi-Hue Segmented Progress Track */}
            <div className="w-full h-4 bg-cream-200 border border-forest-900/20 rounded-full overflow-hidden flex gap-0.5 p-0.5">
              {taskBreakdown.total > 0 ? (
                <>
                  {taskBreakdown.done > 0 && (
                    <div
                      style={{
                        width: `${(taskBreakdown.done / taskBreakdown.total) * 100}%`,
                      }}
                      className="bg-forest-900 rounded-full transition-[width] duration-300"
                      title={`Completed: ${taskBreakdown.done}`}
                    />
                  )}
                  {taskBreakdown.review > 0 && (
                    <div
                      style={{
                        width: `${(taskBreakdown.review / taskBreakdown.total) * 100}%`,
                      }}
                      className="bg-forest-700 rounded-full transition-[width] duration-300"
                      title={`In Review: ${taskBreakdown.review}`}
                    />
                  )}
                  {taskBreakdown.inprogress > 0 && (
                    <div
                      style={{
                        width: `${(taskBreakdown.inprogress / taskBreakdown.total) * 100}%`,
                      }}
                      className="bg-peach-300 rounded-full transition-[width] duration-300"
                      title={`In Progress: ${taskBreakdown.inprogress}`}
                    />
                  )}
                  {taskBreakdown.todo > 0 && (
                    <div
                      style={{
                        width: `${(taskBreakdown.todo / taskBreakdown.total) * 100}%`,
                      }}
                      className="bg-sakura-200 rounded-full transition-[width] duration-300"
                      title={`To Do: ${taskBreakdown.todo}`}
                    />
                  )}
                </>
              ) : (
                <div className="w-full flex items-center justify-center text-[11px] text-ink-400" />
              )}
            </div>

            {/* 4 Distinctly Colored Stage Bento Tiles */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3.5 bg-sakura-100 border border-sakura-300 rounded-2xl space-y-1.5 text-forest-900">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-sakura-500 shrink-0" />
                  <span className="font-bold">To Do</span>
                </div>
                <p className="text-2xl font-display font-bold tabular-nums leading-none">
                  {taskBreakdown.todo}
                </p>
              </div>

              <div className="p-3.5 bg-peach-100 border border-peach-300 rounded-2xl space-y-1.5 text-forest-900">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-peach-500 shrink-0" />
                  <span className="font-bold">In Progress</span>
                </div>
                <p className="text-2xl font-display font-bold tabular-nums leading-none">
                  {taskBreakdown.inprogress}
                </p>
              </div>

              <div className="p-3.5 bg-forest-100 border border-forest-300 rounded-2xl space-y-1.5 text-forest-900">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-forest-700 shrink-0" />
                  <span className="font-bold">In Review</span>
                </div>
                <p className="text-2xl font-display font-bold tabular-nums leading-none">
                  {taskBreakdown.review}
                </p>
              </div>

              <div className="p-3.5 bg-forest-900 border border-forest-950 rounded-2xl space-y-1.5 text-cream">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-sakura-200 shrink-0" />
                  <span className="font-bold text-sakura-100">Completed</span>
                </div>
                <p className="text-2xl font-display font-bold text-sakura-200 tabular-nums leading-none">
                  {taskBreakdown.done}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Project Completion Progress — Soft Blush & Sakura Botanical Card */}
        <div className="lg:col-span-5 bg-gradient-to-br from-sakura-100 via-sakura-50 to-peach-100 border-2 border-forest-900 rounded-3xl shadow-postal-sakura overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-sakura-300/70 flex items-center justify-between">
            <div>
              <h2 className="text-base font-display font-bold text-forest-900">
                Project Progress
              </h2>
              <p className="text-xs text-sakura-800 font-medium">
                Live milestone completion
              </p>
            </div>
            <Link
              to="/projects"
              className="text-xs font-bold text-forest-900 hover:text-forest-700 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-cream-50/90 border border-forest-900/20 transition-colors"
            >
              <span>Manage</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.2]" />
            </Link>
          </div>

          <div className="divide-y divide-sakura-300/50 flex-1">
            {projectMetrics.map((pm, idx) => (
              <div
                key={pm.projectId || pm._id || pm.id || idx}
                className="p-4 space-y-2 hover:bg-cream-50/55 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-3 h-3 rounded-full shrink-0 ring-2 ring-cream-50"
                      style={{ backgroundColor: pm.color || '#163D32' }}
                    />
                    <span className="font-display font-bold text-sm text-forest-900 truncate">
                      {pm.name}
                    </span>
                    {pm.overdueTasks > 0 && (
                      <Badge variant="crimson" size="sm">
                        {pm.overdueTasks} overdue
                      </Badge>
                    )}
                  </div>
                  <span className="font-mono font-bold text-forest-900 tabular-nums shrink-0">
                    {pm.completionPercentage}% ({pm.completedTasks}/{pm.totalTasks})
                  </span>
                </div>

                <div className="w-full h-2.5 bg-cream-50/85 border border-forest-900/15 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-forest-900 rounded-full transition-[width] duration-300"
                    style={{ width: `${pm.completionPercentage}%` }}
                  />
                </div>
              </div>
            ))}

            {projectMetrics.length === 0 && (
              <div className="p-8 text-center text-xs font-medium text-forest-900/75">
                No active projects indexed yet.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Asymmetric Editorial Row 2 (5 / 7) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Team Workload — Rich Sage-Moss Gradient Bento Card */}
        <div className="lg:col-span-5 bg-sage-moss-grad border-2 border-forest-900/85 rounded-3xl shadow-soft overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-forest-900/15 flex items-center justify-between">
            <div>
              <h2 className="text-base font-display font-bold text-forest-950">
                Team Workload
              </h2>
              <p className="text-xs text-forest-900/85 font-medium">
                Active queue vs completed deliverables
              </p>
            </div>
            <Link
              to="/members"
              className="text-xs font-bold text-forest-950 hover:text-forest-700 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-cream-50/90 border border-forest-900/20 transition-colors"
            >
              <span>Roster</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.2]" />
            </Link>
          </div>

          <div className="p-4 space-y-2.5 flex-1">
            {teamWorkload.map((tw, idx) => (
              <div
                key={tw.userId || tw._id || tw.email || idx}
                className="p-3 bg-cream-50/95 border border-forest-900/15 rounded-2xl flex items-center justify-between gap-3 hover:border-forest-900 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Avatar name={tw.name} size="sm" />
                  <div className="min-w-0">
                    <h4 className="text-xs font-sans font-bold text-forest-900 truncate">
                      {tw.name}
                    </h4>
                    <p className="text-[11px] text-ink-500 truncate">
                      {tw.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <Badge variant="peach" size="sm" title="Active pending tasks">
                    {tw.activeCount ?? tw.active ?? 0} active
                  </Badge>
                  <Badge variant="forest" size="sm" title="Completed tasks">
                    {tw.completedCount ?? tw.completed ?? 0} done
                  </Badge>
                </div>
              </div>
            ))}

            {teamWorkload.length === 0 && (
              <div className="p-6 text-center text-xs font-medium text-forest-950/80">
                No team task assignments recorded yet.
              </div>
            )}
          </div>
        </div>

        {/* Urgent & High Priority Queue — Expressive Deep Forest Header Table */}
        <div className="lg:col-span-7 bg-cream-50 border-2 border-forest-900 rounded-3xl shadow-postal-sm overflow-hidden">
          <div className="px-6 py-4 bg-forest-900 text-cream flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <SakuraCrest size={20} petalColor="#F2B8C6" strokeColor="#FAF3E7" coreColor="#EFC3A4" />
              <div>
                <h2 className="text-base font-display font-bold text-cream">
                  Urgent &amp; High Priority Queue
                </h2>
                <p className="text-xs text-peach-100/85">
                  Tickets requiring prompt attention across projects
                </p>
              </div>
            </div>

            <Link
              to="/board"
              className="text-xs font-bold text-forest-900 bg-sakura-200 hover:bg-sakura-100 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1 transition-colors"
            >
              <span>Open Board</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.2]" />
            </Link>
          </div>

          <div className="divide-y divide-cream-300">
            {urgentTasks.map((t) => (
              <div
                key={t._id || t.id}
                className="p-4 px-6 flex items-center justify-between gap-4 hover:bg-peach-50/75 transition-colors"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <Badge
                      variant={t.priority === 'urgent' ? 'crimson' : 'sakura'}
                      size="sm"
                      className="capitalize"
                    >
                      {t.priority}
                    </Badge>
                    <span className="text-sm font-display font-bold text-forest-900 truncate">
                      {t.title}
                    </span>
                  </div>
                  <p className="text-xs text-ink-600 line-clamp-1">
                    {t.description || 'No description provided'}
                  </p>
                </div>

                <div className="shrink-0">
                  <Badge variant="ink" size="sm" className="capitalize">
                    {t.column}
                  </Badge>
                </div>
              </div>
            ))}

            {urgentTasks.length === 0 && (
              <div className="py-12 text-center text-ink-500 text-xs font-medium">
                You&apos;re clear &mdash; no urgent or high-priority tasks pending.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;

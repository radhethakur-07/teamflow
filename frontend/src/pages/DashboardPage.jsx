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
import { BrandEmblem } from '../components/common/BrandEmblem.jsx';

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
      {/* Stepped Warm Stone Dashboard Header */}
      <div className="bg-stone-100 border border-stone-400 rounded-[12px] p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-ink tracking-[-0.03em] leading-tight">
                Good to see you, {firstName}
              </h1>
              <Badge variant="petrol" size="md">
                {workspace?.name || 'Workspace'}
              </Badge>
            </div>
            <p className="text-sm text-ink-600 font-medium max-w-2xl">
              Live delivery overview, milestone pace, and priority queues across your studio.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {/* Segmented Timeframe Switcher */}
            <div className="inline-flex items-center p-1 bg-stone-200 border border-stone-400 rounded-[8px]">
              {['7d', '30d', '90d', 'all'].map((tf) => (
                <button
                  key={tf}
                  type="button"
                  onClick={() => setTimeframe(tf)}
                  className={`px-3 py-1.5 rounded-[6px] text-xs font-mono font-semibold uppercase transition-colors ${
                    timeframe === tf
                      ? 'bg-ink text-bone'
                      : 'text-ink-700 hover:text-ink hover:bg-stone-100'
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
              title="Refresh studio overview"
            >
              Refresh
            </Button>

            <Button
              variant="primary"
              size="sm"
              leftIcon={Plus}
              onClick={onOpenNewTask}
            >
              New Task
            </Button>
          </div>
        </div>
      </div>

      {/* Error Banner */}
      {analyticsError && (
        <div className="p-4 bg-vermilion-50 border border-vermilion/40 rounded-[10px] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs font-semibold text-vermilion-800">
            <AlertCircle className="w-4 h-4 shrink-0 stroke-[2.2]" />
            <span>{analyticsError}</span>
          </div>
          <Button variant="secondary" size="sm" onClick={fetchAnalytics}>
            Retry
          </Button>
        </div>
      )}

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatWidget
          title="Active Projects"
          value={projects.filter((p) => p.status === 'active').length}
          change={`${projects.length} total projects`}
          trend="up"
          color="dark"
          icon={FolderKanban}
        />
        <StatWidget
          title="Completion Rate"
          value={`${completionRate}%`}
          change={`${taskBreakdown.done || 0} of ${taskBreakdown.total || 0} completed`}
          trend={completionRate >= 50 ? 'up' : 'neutral'}
          color="petrol"
          icon={CheckCircle2}
        />
        <StatWidget
          title="Overdue Tasks"
          value={overdueSummary.count}
          change={
            overdueSummary.count === 0 ? 'All tasks on schedule' : 'Needs immediate attention'
          }
          trend={overdueSummary.count === 0 ? 'up' : 'down'}
          color={overdueSummary.count > 0 ? 'crimson' : 'stone'}
          icon={AlertCircle}
        />
        <StatWidget
          title="Activity Velocity"
          value={activityVelocity}
          change="Recent studio updates"
          trend="up"
          color="peach"
          icon={Flame}
        />
      </div>

      {/* Asymmetric Row 1 (7 / 5) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Workflow Stage Distribution */}
        <div className="lg:col-span-7 bg-stone-50 border border-stone-400 rounded-[12px] overflow-hidden flex flex-col justify-between shadow-xs">
          <div className="px-6 py-4 border-b border-stone-300 bg-stone-100 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-[8px] bg-ink text-bone flex items-center justify-center">
                <BarChart3 className="w-4 h-4 stroke-[2]" />
              </div>
              <h2 className="text-base font-display font-bold text-ink">
                Workflow Stage Distribution ({taskBreakdown.total})
              </h2>
            </div>
            <span className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-[6px] border border-stone-400 bg-stone-50 text-ink uppercase">
              Window: {timeframe}
            </span>
          </div>

          <div className="p-6 space-y-5 flex-1 flex flex-col justify-center">
            <div className="w-full h-3 bg-stone-200 border border-stone-300 rounded-[6px] overflow-hidden flex gap-0.5 p-0.5">
              {taskBreakdown.total > 0 ? (
                <>
                  {taskBreakdown.done > 0 && (
                    <div
                      style={{
                        width: `${(taskBreakdown.done / taskBreakdown.total) * 100}%`,
                      }}
                      className="bg-petrol rounded-[4px] transition-[width] duration-300"
                      title={`Completed: ${taskBreakdown.done}`}
                    />
                  )}
                  {taskBreakdown.review > 0 && (
                    <div
                      style={{
                        width: `${(taskBreakdown.review / taskBreakdown.total) * 100}%`,
                      }}
                      className="bg-ink rounded-[4px] transition-[width] duration-300"
                      title={`In Review: ${taskBreakdown.review}`}
                    />
                  )}
                  {taskBreakdown.inprogress > 0 && (
                    <div
                      style={{
                        width: `${(taskBreakdown.inprogress / taskBreakdown.total) * 100}%`,
                      }}
                      className="bg-vermilion rounded-[4px] transition-[width] duration-300"
                      title={`In Progress: ${taskBreakdown.inprogress}`}
                    />
                  )}
                  {taskBreakdown.todo > 0 && (
                    <div
                      style={{
                        width: `${(taskBreakdown.todo / taskBreakdown.total) * 100}%`,
                      }}
                      className="bg-stone-500 rounded-[4px] transition-[width] duration-300"
                      title={`To Do: ${taskBreakdown.todo}`}
                    />
                  )}
                </>
              ) : (
                <div className="w-full" />
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3.5 bg-stone-100 border border-stone-300 rounded-[8px] space-y-1.5 text-ink">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-[3px] bg-stone-500 shrink-0" />
                  <span className="font-semibold">To Do</span>
                </div>
                <p className="text-2xl font-display font-bold tabular-nums leading-none">
                  {taskBreakdown.todo}
                </p>
              </div>

              <div className="p-3.5 bg-vermilion-50 border border-vermilion/25 rounded-[8px] space-y-1.5 text-vermilion-900">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-[3px] bg-vermilion shrink-0" />
                  <span className="font-semibold">In Progress</span>
                </div>
                <p className="text-2xl font-display font-bold tabular-nums leading-none">
                  {taskBreakdown.inprogress}
                </p>
              </div>

              <div className="p-3.5 bg-stone-200 border border-stone-400 rounded-[8px] space-y-1.5 text-ink">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-[3px] bg-ink shrink-0" />
                  <span className="font-semibold">In Review</span>
                </div>
                <p className="text-2xl font-display font-bold tabular-nums leading-none">
                  {taskBreakdown.review}
                </p>
              </div>

              <div className="p-3.5 bg-petrol-100 border border-petrol/25 rounded-[8px] space-y-1.5 text-petrol-900">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-[3px] bg-petrol shrink-0" />
                  <span className="font-semibold">Completed</span>
                </div>
                <p className="text-2xl font-display font-bold tabular-nums leading-none">
                  {taskBreakdown.done}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Project Completion Progress */}
        <div className="lg:col-span-5 bg-stone-100 border border-stone-400 rounded-[12px] overflow-hidden flex flex-col shadow-xs">
          <div className="px-6 py-4 border-b border-stone-300 bg-stone-200/70 flex items-center justify-between">
            <div>
              <h2 className="text-base font-display font-bold text-ink">
                Project Progress
              </h2>
              <p className="text-xs text-ink-600 font-medium">
                Milestone completion status
              </p>
            </div>
            <Link
              to="/projects"
              className="text-xs font-semibold text-ink hover:bg-ink hover:text-bone inline-flex items-center gap-1 px-3 py-1.5 rounded-[6px] bg-stone-50 border border-stone-400 transition-colors"
            >
              <span>Manage</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2]" />
            </Link>
          </div>

          <div className="divide-y divide-stone-300 flex-1 bg-stone-50">
            {projectMetrics.map((pm, idx) => (
              <div
                key={pm.projectId || pm._id || pm.id || idx}
                className="p-4 space-y-2 hover:bg-stone-100 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-3 h-3 rounded-[3px] shrink-0"
                      style={{ backgroundColor: pm.color || '#0F4C5C' }}
                    />
                    <span className="font-sans font-semibold text-sm text-ink truncate">
                      {pm.name}
                    </span>
                    {pm.overdueTasks > 0 && (
                      <Badge variant="vermilion" size="sm">
                        {pm.overdueTasks} overdue
                      </Badge>
                    )}
                  </div>
                  <span className="font-mono font-semibold text-ink tabular-nums shrink-0">
                    {pm.completionPercentage}% ({pm.completedTasks}/{pm.totalTasks})
                  </span>
                </div>

                <div className="w-full h-2 bg-stone-200 border border-stone-300 rounded-[4px] overflow-hidden">
                  <div
                    className="h-full bg-petrol transition-[width] duration-300"
                    style={{ width: `${pm.completionPercentage}%` }}
                  />
                </div>
              </div>
            ))}

            {projectMetrics.length === 0 && (
              <div className="p-8 text-center text-xs font-medium text-ink-500">
                No active projects created yet.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Asymmetric Row 2 (5 / 7) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Team Workload */}
        <div className="lg:col-span-5 bg-stone-100 border border-stone-400 rounded-[12px] overflow-hidden flex flex-col shadow-xs">
          <div className="px-6 py-4 border-b border-stone-300 bg-stone-200/70 flex items-center justify-between">
            <div>
              <h2 className="text-base font-display font-bold text-ink">
                Team Workload
              </h2>
              <p className="text-xs text-ink-600 font-medium">
                Active queue vs completed deliverables
              </p>
            </div>
            <Link
              to="/members"
              className="text-xs font-semibold text-ink hover:bg-ink hover:text-bone inline-flex items-center gap-1 px-3 py-1.5 rounded-[6px] bg-stone-50 border border-stone-400 transition-colors"
            >
              <span>Roster</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2]" />
            </Link>
          </div>

          <div className="p-4 space-y-2.5 flex-1">
            {teamWorkload.map((tw, idx) => (
              <div
                key={tw.userId || tw._id || tw.email || idx}
                className="p-3 bg-stone-50 border border-stone-300 rounded-[8px] flex items-center justify-between gap-3 hover:border-ink-500 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Avatar name={tw.name} size="sm" />
                  <div className="min-w-0">
                    <h4 className="text-xs font-sans font-semibold text-ink truncate">
                      {tw.name}
                    </h4>
                    <p className="text-[11px] text-ink-500 truncate">
                      {tw.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <Badge variant="stone" size="sm" title="Active pending tasks">
                    {tw.activeCount ?? tw.active ?? 0} active
                  </Badge>
                  <Badge variant="petrol" size="sm" title="Completed tasks">
                    {tw.completedCount ?? tw.completed ?? 0} done
                  </Badge>
                </div>
              </div>
            ))}

            {teamWorkload.length === 0 && (
              <div className="p-6 text-center text-xs font-medium text-ink-500">
                No team task assignments recorded yet.
              </div>
            )}
          </div>
        </div>

        {/* Urgent & High Priority Queue */}
        <div className="lg:col-span-7 bg-stone-50 border border-stone-400 rounded-[12px] overflow-hidden shadow-xs">
          <div className="px-6 py-4 bg-ink text-bone flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <BrandEmblem size={32} variant="light" />
              <div>
                <h2 className="text-base font-display font-bold text-bone">
                  Urgent &amp; High Priority Queue
                </h2>
                <p className="text-xs text-stone-300">
                  Cards requiring prompt attention across projects
                </p>
              </div>
            </div>

            <Link
              to="/board"
              className="text-xs font-semibold text-bone bg-vermilion hover:bg-vermilion-700 px-3.5 py-1.5 rounded-[6px] inline-flex items-center gap-1 transition-colors"
            >
              <span>Open Board</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2]" />
            </Link>
          </div>

          <div className="divide-y divide-stone-300">
            {urgentTasks.map((t) => (
              <div
                key={t._id || t.id}
                className="p-4 px-6 flex items-center justify-between gap-4 hover:bg-stone-100 transition-colors"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <Badge
                      variant={t.priority === 'urgent' ? 'vermilion' : 'ochre'}
                      size="sm"
                      className="capitalize"
                    >
                      {t.priority}
                    </Badge>
                    <span className="text-sm font-sans font-semibold text-ink truncate">
                      {t.title}
                    </span>
                  </div>
                  <p className="text-xs text-ink-600 line-clamp-1">
                    {t.description || 'No description provided'}
                  </p>
                </div>

                <div className="shrink-0">
                  <Badge variant="stone" size="sm" className="capitalize">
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

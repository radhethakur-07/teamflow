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
    <div className="space-y-8 text-left">
      {/* Top Control Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-paper-200">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl md:text-3xl font-heading font-bold text-ink">
              Good to see you, {firstName}
            </h1>
            <Badge variant="signal" size="md">
              {workspace?.name || 'Workspace'}
            </Badge>
          </div>
          <p className="text-sm text-ink-500">
            Real-time database aggregations and sprint progress across your workspace.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Clean Timeframe Switcher */}
          <div className="inline-flex items-center gap-0.5 p-1 bg-paper-100 border border-paper-200 rounded-xl">
            {['7d', '30d', '90d', 'all'].map((tf) => (
              <button
                key={tf}
                type="button"
                onClick={() => setTimeframe(tf)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  timeframe === tf
                    ? 'bg-white text-ink font-semibold shadow-xs'
                    : 'text-ink-600 hover:text-ink'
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
            variant="primary"
            size="sm"
            leftIcon={Plus}
            onClick={onOpenNewTask}
          >
            New Task
          </Button>
        </div>
      </div>

      {/* Explicit Analytics Error Banner */}
      {analyticsError && (
        <div className="p-4 bg-crimson-50 border border-crimson-200 rounded-xl flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs font-medium text-crimson-700">
            <AlertCircle className="w-4 h-4 shrink-0 stroke-[2]" />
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
          color="signal"
          icon={FolderKanban}
        />
        <StatWidget
          title="Completion Rate"
          value={`${completionRate}%`}
          change={`${taskBreakdown.done || 0} of ${taskBreakdown.total || 0} completed`}
          trend={completionRate >= 50 ? 'up' : 'neutral'}
          color="forest"
          icon={CheckCircle2}
        />
        <StatWidget
          title="Overdue Tasks"
          value={overdueSummary.count}
          change={
            overdueSummary.count === 0 ? 'All tasks on schedule' : 'Needs immediate attention'
          }
          trend={overdueSummary.count === 0 ? 'up' : 'down'}
          color={overdueSummary.count > 0 ? 'crimson' : 'ochre'}
          icon={AlertCircle}
        />
        <StatWidget
          title="Activity Velocity"
          value={activityVelocity}
          change="Audited team events"
          trend="up"
          color="cobalt"
          icon={Flame}
        />
      </div>

      {/* Workflow Stage Distribution */}
      <div className="bg-white border border-paper-200 rounded-2xl shadow-xs overflow-hidden">
        <div className="px-5 py-4 border-b border-paper-200 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-signal stroke-[2]" />
            <h2 className="text-sm font-heading font-bold text-ink">
              Workflow Stage Distribution ({taskBreakdown.total} tasks)
            </h2>
          </div>
          <span className="text-xs font-mono text-ink-500 uppercase">
            Window: {timeframe}
          </span>
        </div>

        <div className="p-5 space-y-4">
          {/* Segmented Progress Bar */}
          <div className="w-full h-3 bg-paper-100 rounded-full overflow-hidden flex gap-0.5">
            {taskBreakdown.total > 0 ? (
              <>
                {taskBreakdown.done > 0 && (
                  <div
                    style={{
                      width: `${(taskBreakdown.done / taskBreakdown.total) * 100}%`,
                    }}
                    className="bg-forest-500 transition-all duration-300 first:rounded-l-full last:rounded-r-full"
                    title={`Completed: ${taskBreakdown.done}`}
                  />
                )}
                {taskBreakdown.review > 0 && (
                  <div
                    style={{
                      width: `${(taskBreakdown.review / taskBreakdown.total) * 100}%`,
                    }}
                    className="bg-cobalt-500 transition-all duration-300 first:rounded-l-full last:rounded-r-full"
                    title={`In Review: ${taskBreakdown.review}`}
                  />
                )}
                {taskBreakdown.inprogress > 0 && (
                  <div
                    style={{
                      width: `${(taskBreakdown.inprogress / taskBreakdown.total) * 100}%`,
                    }}
                    className="bg-ochre-400 transition-all duration-300 first:rounded-l-full last:rounded-r-full"
                    title={`In Progress: ${taskBreakdown.inprogress}`}
                  />
                )}
                {taskBreakdown.todo > 0 && (
                  <div
                    style={{
                      width: `${(taskBreakdown.todo / taskBreakdown.total) * 100}%`,
                    }}
                    className="bg-signal transition-all duration-300 first:rounded-l-full last:rounded-r-full"
                    title={`To Do: ${taskBreakdown.todo}`}
                  />
                )}
              </>
            ) : (
              <div className="w-full flex items-center justify-center text-[11px] text-ink-400" />
            )}
          </div>

          {/* 4-Column Stage Summary */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 bg-paper-50/70 border border-paper-200 rounded-xl flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-signal shrink-0" />
                <span className="font-medium text-ink-700">To Do</span>
              </div>
              <span className="font-mono font-semibold text-ink tabular-nums">
                {taskBreakdown.todo}
              </span>
            </div>
            <div className="p-3 bg-paper-50/70 border border-paper-200 rounded-xl flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-ochre-400 shrink-0" />
                <span className="font-medium text-ink-700">In Progress</span>
              </div>
              <span className="font-mono font-semibold text-ink tabular-nums">
                {taskBreakdown.inprogress}
              </span>
            </div>
            <div className="p-3 bg-paper-50/70 border border-paper-200 rounded-xl flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cobalt-500 shrink-0" />
                <span className="font-medium text-ink-700">In Review</span>
              </div>
              <span className="font-mono font-semibold text-ink tabular-nums">
                {taskBreakdown.review}
              </span>
            </div>
            <div className="p-3 bg-paper-50/70 border border-paper-200 rounded-xl flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-forest-500 shrink-0" />
                <span className="font-medium text-ink-700">Completed</span>
              </div>
              <span className="font-mono font-semibold text-ink tabular-nums">
                {taskBreakdown.done}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Two Column Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Project Completion Progress */}
        <div className="bg-white border border-paper-200 rounded-2xl shadow-xs overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-paper-200 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-heading font-bold text-ink">
                Project Progress
              </h2>
              <p className="text-xs text-ink-500">
                Completion percentage and overdue indicators
              </p>
            </div>
            <Link
              to="/projects"
              className="text-xs font-medium text-signal hover:text-signal-600 inline-flex items-center gap-1 transition-colors"
            >
              <span>Manage</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2]" />
            </Link>
          </div>

          <div className="divide-y divide-paper-200 flex-1">
            {projectMetrics.map((pm, idx) => (
              <div
                key={pm.projectId || pm._id || pm.id || idx}
                className="p-4 space-y-2 hover:bg-paper-50/60 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: pm.color || '#CA4D2B' }}
                    />
                    <span className="font-heading font-semibold text-ink truncate">
                      {pm.name}
                    </span>
                    {pm.overdueTasks > 0 && (
                      <Badge variant="crimson" size="sm">
                        {pm.overdueTasks} overdue
                      </Badge>
                    )}
                  </div>
                  <span className="font-mono font-semibold text-ink tabular-nums shrink-0">
                    {pm.completionPercentage}% ({pm.completedTasks}/{pm.totalTasks})
                  </span>
                </div>

                <div className="w-full h-2 bg-paper-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-forest-500 rounded-full transition-all duration-300"
                    style={{ width: `${pm.completionPercentage}%` }}
                  />
                </div>
              </div>
            ))}

            {projectMetrics.length === 0 && (
              <div className="p-8 text-center text-xs text-ink-500">
                No active projects indexed yet.
              </div>
            )}
          </div>
        </div>

        {/* Team Workload */}
        <div className="bg-white border border-paper-200 rounded-2xl shadow-xs overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-paper-200 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-heading font-bold text-ink">
                Team Workload &amp; Capacity
              </h2>
              <p className="text-xs text-ink-500">
                Active queue versus completed deliverables
              </p>
            </div>
            <Link
              to="/members"
              className="text-xs font-medium text-signal hover:text-signal-600 inline-flex items-center gap-1 transition-colors"
            >
              <span>Roster</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2]" />
            </Link>
          </div>

          <div className="divide-y divide-paper-200 flex-1">
            {teamWorkload.map((tw, idx) => (
              <div
                key={tw.userId || tw._id || tw.email || idx}
                className="p-4 flex items-center justify-between gap-3 hover:bg-paper-50/60 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Avatar name={tw.name} size="sm" />
                  <div className="min-w-0">
                    <h4 className="text-xs font-heading font-semibold text-ink truncate">
                      {tw.name}
                    </h4>
                    <p className="text-[11px] text-ink-500 truncate">
                      {tw.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant="ink" size="sm" title="Active pending tasks">
                    {tw.activeCount ?? tw.active ?? 0} active
                  </Badge>
                  <Badge variant="forest" size="sm" title="Completed tasks">
                    {tw.completedCount ?? tw.completed ?? 0} done
                  </Badge>
                </div>
              </div>
            ))}

            {teamWorkload.length === 0 && (
              <div className="p-8 text-center text-xs text-ink-500">
                No team task assignments recorded yet.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Urgent & High Priority Queue */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-heading font-bold text-ink">
              Urgent &amp; High Priority Tasks
            </h2>
            <p className="text-xs text-ink-500">
              Tickets requiring prompt review across workspace projects
            </p>
          </div>

          <Link
            to="/board"
            className="text-xs font-medium text-signal hover:text-signal-600 inline-flex items-center gap-1 transition-colors"
          >
            <span>Open Kanban Board</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[2]" />
          </Link>
        </div>

        <div className="bg-white border border-paper-200 rounded-2xl shadow-xs divide-y divide-paper-200 overflow-hidden">
          {urgentTasks.map((t) => (
            <div
              key={t._id || t.id}
              className="p-4 flex items-center justify-between gap-4 hover:bg-paper-50/60 transition-colors"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <Badge
                    variant={t.priority === 'urgent' ? 'crimson' : 'ochre'}
                    size="sm"
                    className="capitalize"
                  >
                    {t.priority}
                  </Badge>
                  <span className="text-sm font-heading font-semibold text-ink truncate">
                    {t.title}
                  </span>
                </div>
                <p className="text-xs text-ink-500 line-clamp-1">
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
            <div className="py-10 text-center text-ink-500 text-xs">
              You&apos;re clear &mdash; no urgent or high-priority tasks pending.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;

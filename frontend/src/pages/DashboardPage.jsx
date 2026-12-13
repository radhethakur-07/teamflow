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
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b-2 border-ink">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl md:text-3xl font-display uppercase text-ink tracking-tight">
              Operations: {firstName}
            </h1>
            <Badge variant="signal" size="md">
              {workspace?.name || 'Workspace'}
            </Badge>
          </div>
          <p className="text-xs font-mono font-medium text-ink-600">
            LIVE DATABASE AGGREGATIONS & WORKSPACE THROUGHPUT
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Tactile Clay Timeframe Tray */}
          <div className="inline-flex items-center gap-1 p-1 bg-paper-100 border-2 border-ink rounded-2xl shadow-clay-well">
            {['7d', '30d', '90d', 'all'].map((tf) => (
              <button
                key={tf}
                type="button"
                onClick={() => setTimeframe(tf)}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-mono font-bold uppercase transition-all ${
                  timeframe === tf
                    ? 'bg-ochre-400 text-ink border-2 border-ink shadow-clay-xs'
                    : 'bg-transparent text-ink-600 border-2 border-transparent hover:bg-white hover:text-ink'
                }`}
              >
                {tf === '7d' ? '7D' : tf === '30d' ? '30D' : tf === '90d' ? '90D' : 'ALL'}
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
        <div className="p-4 bg-crimson-50 border-2 border-ink rounded-2xl shadow-clay-sm flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs font-bold text-crimson-700">
            <AlertCircle className="w-4 h-4 shrink-0 stroke-[2.5]" />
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
          change={`${projects.length} TOTAL PROJECTS`}
          trend="up"
          color="signal"
          icon={FolderKanban}
        />
        <StatWidget
          title="Completion Rate"
          value={`${completionRate}%`}
          change={`${taskBreakdown.done || 0} OF ${taskBreakdown.total || 0} DONE`}
          trend={completionRate >= 50 ? 'up' : 'neutral'}
          color="forest"
          icon={CheckCircle2}
        />
        <StatWidget
          title="Overdue Tasks"
          value={overdueSummary.count}
          change={
            overdueSummary.count === 0 ? 'ON SCHEDULE' : 'IMMEDIATE ACTION NEEDED'
          }
          trend={overdueSummary.count === 0 ? 'up' : 'down'}
          color={overdueSummary.count > 0 ? 'crimson' : 'ochre'}
          icon={AlertCircle}
        />
        <StatWidget
          title="Activity Velocity"
          value={activityVelocity}
          change="AUDITED TEAM EVENTS"
          trend="up"
          color="cobalt"
          icon={Flame}
        />
      </div>

      {/* Workflow Distribution Ledger */}
      <div className="bg-white border-2 border-ink rounded-3xl shadow-clay-md overflow-hidden">
        <div className="px-5 py-3.5 border-b-2 border-ink bg-ochre-100 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-signal stroke-[2.5]" />
            <h2 className="text-xs font-heading font-extrabold uppercase tracking-wider text-ink">
              Workflow Stage Distribution ({taskBreakdown.total} Tasks)
            </h2>
          </div>
          <span className="text-[11px] font-mono font-bold text-ink bg-white border border-ink rounded-lg px-2 py-0.5 uppercase">
            WINDOW: {timeframe.toUpperCase()}
          </span>
        </div>

        <div className="p-5 space-y-4">
          {/* Sculpted Multi-Stage Progress Track */}
          <div className="w-full h-6 bg-paper-100 border-2 border-ink rounded-2xl shadow-clay-well overflow-hidden p-0.5 flex gap-0.5">
            {taskBreakdown.total > 0 ? (
              <>
                {taskBreakdown.done > 0 && (
                  <div
                    style={{
                      width: `${(taskBreakdown.done / taskBreakdown.total) * 100}%`,
                    }}
                    className="bg-forest-500 rounded-lg border border-ink transition-all duration-300"
                    title={`Completed: ${taskBreakdown.done}`}
                  />
                )}
                {taskBreakdown.review > 0 && (
                  <div
                    style={{
                      width: `${(taskBreakdown.review / taskBreakdown.total) * 100}%`,
                    }}
                    className="bg-cobalt-500 rounded-lg border border-ink transition-all duration-300"
                    title={`In Review: ${taskBreakdown.review}`}
                  />
                )}
                {taskBreakdown.inprogress > 0 && (
                  <div
                    style={{
                      width: `${(taskBreakdown.inprogress / taskBreakdown.total) * 100}%`,
                    }}
                    className="bg-ochre-400 rounded-lg border border-ink transition-all duration-300"
                    title={`In Progress: ${taskBreakdown.inprogress}`}
                  />
                )}
                {taskBreakdown.todo > 0 && (
                  <div
                    style={{
                      width: `${(taskBreakdown.todo / taskBreakdown.total) * 100}%`,
                    }}
                    className="bg-signal rounded-lg border border-ink transition-all duration-300"
                    title={`To Do: ${taskBreakdown.todo}`}
                  />
                )}
              </>
            ) : (
              <div className="w-full flex items-center justify-center text-[10px] font-mono font-bold uppercase text-ink-500">
                No tasks recorded in window
              </div>
            )}
          </div>

          {/* 4-Card Tactile Legend */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
            <div className="p-3 bg-peach-100 border-2 border-ink rounded-2xl shadow-clay-xs flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-sm bg-signal border border-ink shrink-0" />
                <span className="font-bold text-ink">TO DO</span>
              </div>
              <span className="font-extrabold text-ink tabular-nums">
                {taskBreakdown.todo}
              </span>
            </div>
            <div className="p-3 bg-ochre-100 border-2 border-ink rounded-2xl shadow-clay-xs flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-sm bg-ochre-400 border border-ink shrink-0" />
                <span className="font-bold text-ink">IN PROG</span>
              </div>
              <span className="font-extrabold text-ink tabular-nums">
                {taskBreakdown.inprogress}
              </span>
            </div>
            <div className="p-3 bg-cobalt-100 border-2 border-ink rounded-2xl shadow-clay-xs flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-sm bg-cobalt-500 border border-ink shrink-0" />
                <span className="font-bold text-ink">REVIEW</span>
              </div>
              <span className="font-extrabold text-ink tabular-nums">
                {taskBreakdown.review}
              </span>
            </div>
            <div className="p-3 bg-forest-100 border-2 border-ink rounded-2xl shadow-clay-xs flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-sm bg-forest-500 border border-ink shrink-0" />
                <span className="font-bold text-ink">DONE</span>
              </div>
              <span className="font-extrabold text-ink tabular-nums">
                {taskBreakdown.done}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Two Column Tactile Ledgers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Project Completion Ledger */}
        <div className="bg-white border-2 border-ink rounded-3xl shadow-clay-md overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 border-b-2 border-ink bg-forest-100 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-heading font-extrabold uppercase text-ink tracking-tight">
                Project Progress Ledger
              </h2>
              <p className="text-[11px] font-mono text-ink-600">
                Completion percentage & overdue tracking
              </p>
            </div>
            <Link
              to="/projects"
              className="text-xs font-mono font-bold uppercase text-ink hover:bg-ochre-400 inline-flex items-center gap-1 border-2 border-ink rounded-xl bg-white px-3 py-1 shadow-clay-xs transition-colors"
            >
              <span>Manage</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </Link>
          </div>

          <div className="divide-y-2 divide-ink flex-1">
            {projectMetrics.map((pm, idx) => (
              <div
                key={pm.projectId || pm._id || pm.id || idx}
                className="p-4 space-y-2 bg-white hover:bg-ochre-50/60 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-3 h-3 rounded-sm border border-ink shrink-0"
                      style={{ backgroundColor: pm.color || '#FF521B' }}
                    />
                    <span className="font-heading font-extrabold text-ink truncate">
                      {pm.name}
                    </span>
                    {pm.overdueTasks > 0 && (
                      <Badge variant="crimson" size="sm">
                        {pm.overdueTasks} overdue
                      </Badge>
                    )}
                  </div>
                  <span className="font-mono font-bold text-ink tabular-nums shrink-0">
                    {pm.completionPercentage}% ({pm.completedTasks}/{pm.totalTasks})
                  </span>
                </div>

                <div className="w-full h-3 bg-paper-100 border-2 border-ink rounded-xl shadow-clay-well overflow-hidden p-0.5">
                  <div
                    className="h-full bg-forest-500 rounded-md border border-ink transition-all duration-300"
                    style={{ width: `${pm.completionPercentage}%` }}
                  />
                </div>
              </div>
            ))}

            {projectMetrics.length === 0 && (
              <div className="p-8 text-center font-mono text-xs text-ink-500">
                No active projects indexed yet.
              </div>
            )}
          </div>
        </div>

        {/* Team Workload Ledger */}
        <div className="bg-white border-2 border-ink rounded-3xl shadow-clay-md overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 border-b-2 border-ink bg-cobalt-100 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-heading font-extrabold uppercase text-ink tracking-tight">
                Team Workload & Capacity
              </h2>
              <p className="text-[11px] font-mono text-ink-600">
                Active queue versus closed tickets
              </p>
            </div>
            <Link
              to="/members"
              className="text-xs font-mono font-bold uppercase text-ink hover:bg-ochre-400 inline-flex items-center gap-1 border-2 border-ink rounded-xl bg-white px-3 py-1 shadow-clay-xs transition-colors"
            >
              <span>Roster</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </Link>
          </div>

          <div className="divide-y-2 divide-ink flex-1">
            {teamWorkload.map((tw, idx) => (
              <div
                key={tw.userId || tw._id || tw.email || idx}
                className="p-4 flex items-center justify-between gap-3 hover:bg-cobalt-50/40 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Avatar name={tw.name} size="sm" />
                  <div className="min-w-0">
                    <h4 className="text-xs font-heading font-extrabold text-ink truncate">
                      {tw.name}
                    </h4>
                    <p className="text-[11px] font-mono text-ink-500 truncate">
                      {tw.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant="ink" size="sm" title="Active pending tasks">
                    {tw.activeCount ?? tw.active ?? 0} Active
                  </Badge>
                  <Badge variant="forest" size="sm" title="Completed tasks">
                    {tw.completedCount ?? tw.completed ?? 0} Done
                  </Badge>
                </div>
              </div>
            ))}

            {teamWorkload.length === 0 && (
              <div className="p-8 text-center font-mono text-xs text-ink-500">
                No team task assignments recorded yet.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* High Priority & Urgent Tasks Table */}
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b-2 border-ink pb-2">
          <div>
            <h2 className="text-lg font-display uppercase text-ink tracking-tight">
              Urgent & High Priority Queue
            </h2>
            <p className="text-xs font-mono text-ink-600">
              Tickets requiring immediate review across workspace boards
            </p>
          </div>

          <Link
            to="/board"
            className="text-xs font-mono font-bold uppercase text-ink hover:bg-ochre-400 inline-flex items-center gap-1 border-2 border-ink rounded-xl bg-white px-3 py-1.5 shadow-clay-xs transition-colors"
          >
            <span>Open Kanban Board</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </Link>
        </div>

        <div className="bg-white border-2 border-ink rounded-3xl shadow-clay-md divide-y-2 divide-ink overflow-hidden">
          {urgentTasks.map((t) => (
            <div
              key={t._id || t.id}
              className="p-4 flex items-center justify-between gap-4 hover:bg-peach-50 transition-colors"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <Badge
                    variant={t.priority === 'urgent' ? 'crimson' : 'ochre'}
                    size="sm"
                  >
                    {t.priority}
                  </Badge>
                  <span className="text-sm font-heading font-bold text-ink truncate">
                    {t.title}
                  </span>
                </div>
                <p className="text-xs text-ink-600 line-clamp-1 font-medium">
                  {t.description || 'No description provided'}
                </p>
              </div>

              <div className="shrink-0">
                <Badge variant="ink" size="sm">
                  {t.column}
                </Badge>
              </div>
            </div>
          ))}

          {urgentTasks.length === 0 && (
            <div className="py-10 text-center text-ink-500 font-mono text-xs">
              Queue clear — no urgent or high-priority tasks pending.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;

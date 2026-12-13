import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Columns,
  FolderKanban,
} from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import Button from '../components/common/Button.jsx';
import Badge from '../components/common/Badge.jsx';
import Modal from '../components/common/Modal.jsx';

export const CalendarPage = () => {
  const { tasks, projects } = useApp();
  const [selectedTask, setSelectedTask] = useState(null);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState('month'); // 'month' | 'week'

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const daysInMonthCount = new Date(year, month + 1, 0).getDate();
  const firstDayIndex = new Date(year, month, 1).getDay();
  const daysInMonth = Array.from({ length: daysInMonthCount }, (_, i) => i + 1);
  const paddingDays = Array.from({ length: firstDayIndex }, (_, i) => i);

  const getWeekDates = (date) => {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day;
    const startOfWeek = new Date(d.setDate(diff));

    const week = [];
    for (let i = 0; i < 7; i++) {
      const nextDay = new Date(startOfWeek);
      nextDay.setDate(startOfWeek.getDate() + i);
      week.push(nextDay);
    }
    return week;
  };

  const activeWeekDates = getWeekDates(currentDate);

  const handlePrev = () => {
    if (viewMode === 'month') {
      setCurrentDate(new Date(year, month - 1, 1));
    } else {
      const prevWeek = new Date(currentDate);
      prevWeek.setDate(prevWeek.getDate() - 7);
      setCurrentDate(prevWeek);
    }
  };

  const handleNext = () => {
    if (viewMode === 'month') {
      setCurrentDate(new Date(year, month + 1, 1));
    } else {
      const nextWeek = new Date(currentDate);
      nextWeek.setDate(nextWeek.getDate() + 7);
      setCurrentDate(nextWeek);
    }
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  const getTasksForDate = (targetDate) => {
    const tYear = targetDate.getFullYear();
    const tMonth = targetDate.getMonth();
    const tDay = targetDate.getDate();

    return tasks.filter((t) => {
      if (!t.dueDate) return false;
      const d = new Date(t.dueDate);
      return (
        d.getFullYear() === tYear &&
        d.getMonth() === tMonth &&
        d.getDate() === tDay
      );
    });
  };

  const getProjectsForDate = (targetDate) => {
    const tYear = targetDate.getFullYear();
    const tMonth = targetDate.getMonth();
    const tDay = targetDate.getDate();

    return projects.filter((p) => {
      if (!p.targetDate && !p.dueDate) return false;
      const d = new Date(p.targetDate || p.dueDate);
      return (
        d.getFullYear() === tYear &&
        d.getMonth() === tMonth &&
        d.getDate() === tDay
      );
    });
  };

  const getHeaderLabel = () => {
    if (viewMode === 'month') {
      return `${monthNames[month]} ${year}`;
    }
    const start = activeWeekDates[0];
    const end = activeWeekDates[6];
    if (start.getMonth() === end.getMonth()) {
      return `${monthNames[start.getMonth()]} ${start.getDate()} - ${end.getDate()}, ${start.getFullYear()}`;
    }
    return `${monthNames[start.getMonth()].slice(0, 3)} ${start.getDate()} - ${monthNames[
      end.getMonth()
    ].slice(0, 3)} ${end.getDate()}, ${end.getFullYear()}`;
  };

  return (
    <div className="space-y-6 text-left">
      {/* Peach-Blush Editorial Calendar Header */}
      <div className="bg-peach-cream-grad border-2 border-forest-900 rounded-3xl p-6 sm:p-7 shadow-postal-sm flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-forest-900 tracking-tight">
            Delivery{' '}
            <span className="font-editorial italic font-normal text-sakura-800 text-[1.12em]">
              Calendar
            </span>
          </h1>
          <p className="text-sm text-forest-900/80 font-medium mt-1">
            Track task due dates, sprint schedules, and project milestones.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* View Mode Toggle */}
          <div className="inline-flex items-center gap-1 p-1 bg-cream-50 border border-forest-900/25 rounded-xl">
            <button
              type="button"
              onClick={() => setViewMode('month')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                viewMode === 'month'
                  ? 'bg-forest-900 text-cream shadow-xs'
                  : 'text-forest-900/70 hover:text-forest-900'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5 stroke-[2]" />
              <span>Month</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('week')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                viewMode === 'week'
                  ? 'bg-forest-900 text-cream shadow-xs'
                  : 'text-forest-900/70 hover:text-forest-900'
              }`}
            >
              <Columns className="w-3.5 h-3.5 stroke-[2]" />
              <span>Week</span>
            </button>
          </div>

          {/* Navigation Controls */}
          <div className="inline-flex items-center bg-cream-50 border border-forest-900/25 rounded-xl shadow-xs overflow-hidden">
            <button
              type="button"
              onClick={handlePrev}
              className="p-2 text-ink-600 hover:text-forest-900 hover:bg-ivory border-r border-paper-200 transition-colors"
              aria-label="Previous period"
            >
              <ChevronLeft className="w-4 h-4 stroke-[2]" />
            </button>
            <span className="text-xs font-heading font-semibold text-ink px-4 whitespace-nowrap tabular-nums">
              {getHeaderLabel()}
            </span>
            <button
              type="button"
              onClick={handleNext}
              className="p-2 text-ink-600 hover:text-forest-900 hover:bg-ivory border-l border-paper-200 transition-colors"
              aria-label="Next period"
            >
              <ChevronRight className="w-4 h-4 stroke-[2]" />
            </button>
          </div>

          <Button variant="secondary" size="sm" onClick={handleToday}>
            Today
          </Button>
        </div>
      </div>

      {/* MONTH VIEW */}
      {viewMode === 'month' && (
        <div className="bg-cream-50 border-2 border-forest-900 rounded-3xl shadow-postal overflow-hidden">
          <div className="overflow-x-auto">
            <div className="min-w-[700px]">
              {/* Days of Week Row */}
              <div className="grid grid-cols-7 border-b-2 border-forest-900 bg-forest-900 text-center py-3 text-xs font-display font-bold text-sakura-200 divide-x divide-forest-800">
                {weekDays.map((d) => (
                  <div key={d}>{d}</div>
                ))}
              </div>

              {/* Date Matrix */}
              <div className="grid grid-cols-7 auto-rows-fr text-xs">
                {paddingDays.map((p) => (
                  <div
                    key={`pad-${p}`}
                    className="min-h-[115px] p-2 bg-cream-200/70 border-b border-r border-cream-300"
                  />
                ))}

                {daysInMonth.map((day) => {
                  const dateObj = new Date(year, month, day);
                  const dayTasks = getTasksForDate(dateObj);
                  const dayProjects = getProjectsForDate(dateObj);
                  const isToday =
                    new Date().getDate() === day &&
                    new Date().getMonth() === month &&
                    new Date().getFullYear() === year;

                  return (
                    <div
                      key={day}
                      className={`min-h-[115px] p-2 space-y-1.5 border-b border-r border-cream-300 transition-colors hover:bg-peach-50/75 ${
                        isToday ? 'bg-sakura-peach-grad/55 ring-2 ring-inset ring-forest-900/25' : 'bg-cream-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-mono font-bold tabular-nums ${
                            isToday
                              ? 'bg-forest-900 text-sakura-200 shadow-xs'
                              : 'text-forest-900'
                          }`}
                        >
                          {day}
                        </span>

                        {dayTasks.length + dayProjects.length > 0 && (
                          <span className="text-[11px] font-mono font-bold tabular-nums bg-sakura-200 text-forest-900 rounded-full px-1.5 py-0.5">
                            {dayTasks.length + dayProjects.length}
                          </span>
                        )}
                      </div>

                      <div className="space-y-1 overflow-y-auto max-h-20">
                        {dayProjects.map((p) => (
                          <div
                            key={`proj-${p._id || p.id}`}
                            className="w-full text-left px-2 py-1 rounded-md text-[11px] font-bold truncate flex items-center gap-1 bg-forest-900 text-sakura-200"
                            title={`Project Deadline: ${p.name}`}
                          >
                            <FolderKanban className="w-3 h-3 shrink-0 stroke-[2]" />
                            <span className="truncate">{p.name}</span>
                          </div>
                        ))}

                        {dayTasks.map((t) => (
                          <button
                            key={t._id || t.id}
                            type="button"
                            onClick={() => setSelectedTask(t)}
                            className="w-full text-left px-2 py-1 rounded-md text-[11px] font-semibold truncate block bg-peach-100 hover:bg-sakura-200 text-forest-900 transition-colors"
                          >
                            <span className="truncate">{t.title}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* WEEKLY TIMELINE VIEW */}
      {viewMode === 'week' && (
        <div className="bg-cream-50 border-2 border-forest-900 rounded-3xl shadow-postal overflow-hidden">
          <div className="overflow-x-auto">
            <div className="grid grid-cols-7 divide-x divide-cream-300 min-h-[500px] min-w-[780px]">
              {activeWeekDates.map((dayDate, idx) => {
                const dayTasks = getTasksForDate(dayDate);
                const dayProjects = getProjectsForDate(dayDate);
                const isToday =
                  new Date().getDate() === dayDate.getDate() &&
                  new Date().getMonth() === dayDate.getMonth() &&
                  new Date().getFullYear() === dayDate.getFullYear();

                return (
                  <div
                    key={idx}
                    className={`flex flex-col ${isToday ? 'bg-sakura-50/70' : 'bg-cream-50'}`}
                  >
                    {/* Day Header */}
                    <div
                      className={`p-3 text-center border-b-2 border-forest-900 ${
                        isToday ? 'bg-sakura-200 text-forest-900' : 'bg-forest-900 text-cream'
                      }`}
                    >
                      <span className="text-[11px] font-bold uppercase tracking-wide block">
                        {weekDays[dayDate.getDay()]}
                      </span>
                      <span className="inline-block mt-0.5 text-lg font-mono font-bold tabular-nums">
                        {dayDate.getDate()}
                      </span>
                    </div>

                    {/* Day Timeline Column */}
                    <div className="p-2.5 space-y-2 flex-1 overflow-y-auto">
                      {dayProjects.map((p) => (
                        <div
                          key={`week-proj-${p._id || p.id}`}
                          className="p-2.5 bg-forest-50 border border-forest-200 rounded-xl text-forest-900 space-y-1"
                        >
                          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase">
                            <FolderKanban className="w-3 h-3 stroke-[2]" />
                            <span>Milestone</span>
                          </div>
                          <div className="font-heading font-semibold text-xs truncate text-ink">
                            {p.name}
                          </div>
                        </div>
                      ))}

                      {dayTasks.map((t) => (
                        <div
                          key={`week-task-${t._id || t.id}`}
                          onClick={() => setSelectedTask(t)}
                          className="p-2.5 bg-cream-50 hover:bg-peach-100 border border-forest-900/20 rounded-xl cursor-pointer transition-colors space-y-1.5 shadow-xs group"
                        >
                          <div className="flex items-center justify-between gap-1">
                            <Badge
                              variant={
                                t.priority === 'urgent'
                                  ? 'crimson'
                                  : t.priority === 'high'
                                  ? 'sakura'
                                  : 'ink'
                              }
                              size="sm"
                              className="capitalize"
                            >
                              {t.priority}
                            </Badge>
                            <span className="text-[11px] capitalize text-ink-400">
                              {t.column}
                            </span>
                          </div>

                          <h4 className="text-xs font-heading font-semibold text-ink group-hover:text-forest-700 transition-colors line-clamp-2">
                            {t.title}
                          </h4>
                        </div>
                      ))}

                      {dayTasks.length === 0 && dayProjects.length === 0 && (
                        <div className="h-full flex items-center justify-center text-center p-3">
                          <span className="text-xs text-ink-400">&mdash;</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Task Inspection Modal */}
      {selectedTask && (
        <Modal
          isOpen={Boolean(selectedTask)}
          onClose={() => setSelectedTask(null)}
          title={selectedTask.title}
          description={`Due: ${new Date(selectedTask.dueDate).toLocaleDateString()}`}
          maxWidth="sm"
        >
          <div className="space-y-4 text-left">
            <div className="flex items-center gap-2">
              <Badge
                variant={selectedTask.priority === 'urgent' ? 'crimson' : 'sakura'}
                size="sm"
                className="capitalize"
              >
                Priority: {selectedTask.priority}
              </Badge>
              <Badge variant="ink" size="sm" className="capitalize">
                Status: {selectedTask.column}
              </Badge>
            </div>

            <p className="text-xs text-ink-700 leading-relaxed bg-cream-200/70 p-3.5 border border-cream-300 rounded-xl">
              {selectedTask.description || 'No description provided.'}
            </p>

            <div className="flex justify-end pt-2 border-t border-paper-200">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setSelectedTask(null)}
              >
                Close
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default CalendarPage;

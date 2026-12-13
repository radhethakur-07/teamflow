import React, { useState, useEffect } from 'react';
import { Calendar, Plus, Search, Clock, Check } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import taskService from '../services/taskService.js';
import Tabs from '../components/common/Tabs.jsx';
import Input from '../components/common/Input.jsx';
import Button from '../components/common/Button.jsx';
import Badge from '../components/common/Badge.jsx';

export const MyTasksPage = () => {
  const { workspace, tasks, addTask, moveTask, currentUser, activeProject, projects } = useApp();
  const toast = useToast();

  const [activeTab, setActiveTab] = useState('all');
  const [search, setSearch] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [myTasksList, setMyTasksList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const wsId = workspace?._id || workspace?.id;
  const currentUserId = currentUser?._id || currentUser?.id;

  useEffect(() => {
    const fetchMyTasks = async () => {
      if (!wsId) return;
      setIsLoading(true);
      try {
        const data = await taskService.getMyTasks(wsId);
        setMyTasksList(data || []);
      } catch (err) {
        const fallback = tasks.filter((t) => {
          const assignees = t.assigneeIds || [];
          return assignees.some((a) => (a._id || a.id || a) === currentUserId);
        });
        setMyTasksList(fallback);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMyTasks();
  }, [wsId, currentUserId, tasks]);

  const filteredTasks = myTasksList.filter((t) => {
    const matchesSearch = (t.title || '').toLowerCase().includes(search.toLowerCase());
    const isDone = t.column === 'done' || t.column === 'completed';
    const isInProgress = t.column === 'inprogress' || t.column === 'in_progress';
    const isTodo = t.column === 'todo';

    if (activeTab === 'completed') return matchesSearch && isDone;
    if (activeTab === 'inprogress') return matchesSearch && isInProgress;
    if (activeTab === 'todo') return matchesSearch && isTodo;
    return matchesSearch;
  });

  const handleToggleTaskStatus = async (task) => {
    const taskId = task._id || task.id;
    const isDone = task.column === 'done' || task.column === 'completed';
    const nextCol = isDone ? 'todo' : 'done';

    await moveTask(taskId, nextCol);
    setMyTasksList((prev) =>
      prev.map((t) => ((t._id || t.id) === taskId ? { ...t, column: nextCol } : t))
    );

    if (!isDone) {
      toast.success(`Completed "${task.title}".`);
    }
  };

  const handleCreatePersonalTask = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const targetProject = activeProject?._id || projects[0]?._id || projects[0]?.id;
    if (!targetProject) {
      toast.error('Please create a project first before adding tasks.');
      return;
    }

    try {
      const newTask = await addTask({
        title: newTitle.trim(),
        priority: 'medium',
        column: 'todo',
        projectId: targetProject,
        assigneeIds: currentUserId ? [currentUserId] : undefined,
      });

      if (newTask) {
        setMyTasksList((prev) => [newTask, ...prev]);
      }
      setNewTitle('');
    } catch (err) {
      // Handled in context
    }
  };

  const upcomingDeadlines = myTasksList
    .filter((t) => t.dueDate && t.column !== 'done' && t.column !== 'completed')
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 4);

  return (
    <div className="space-y-6 text-left max-w-6xl mx-auto">
      {/* Lush Peach-Blush Editorial Page Banner */}
      <div className="bg-peach-cream-grad border-2 border-forest-900 rounded-3xl p-6 sm:p-7 shadow-postal-sm flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-forest-900 tracking-tight">
            My{' '}
            <span className="font-editorial italic font-normal text-sakura-800 text-[1.12em]">
              Tasks
            </span>
          </h1>
          <p className="text-sm text-forest-900/80 font-medium mt-1">
            Direct assignments and upcoming deadlines across your workspace projects.
          </p>
        </div>

        <Badge variant="forest" size="md">
          {myTasksList.length} tracked deliverables
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Main Task List (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          {/* Quick Create Task Form */}
          <form
            onSubmit={handleCreatePersonalTask}
            className="flex items-center gap-2 p-2.5 bg-cream-50 border-2 border-forest-900 focus-within:border-forest-700 rounded-2xl shadow-postal-sm transition-colors"
          >
            <input
              type="text"
              placeholder="Quick-add task and press Enter..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="flex-1 bg-transparent px-3 py-1.5 text-sm text-ink placeholder:text-ink-400 focus:outline-none"
            />
            <Button
              type="submit"
              variant="primary"
              size="sm"
              leftIcon={Plus}
              disabled={!newTitle.trim()}
            >
              Add
            </Button>
          </form>

          {/* Filter Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <Tabs
              activeTab={activeTab}
              onChange={setActiveTab}
              tabs={[
                { id: 'all', label: `All (${myTasksList.length})` },
                { id: 'todo', label: 'To Do' },
                { id: 'inprogress', label: 'Active' },
                { id: 'completed', label: 'Done' },
              ]}
            />

            <div className="w-full sm:w-48">
              <Input
                leftIcon={Search}
                placeholder="Filter queue..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Task Items */}
          <div className="bg-cream-50 border-2 border-forest-900 rounded-3xl shadow-postal-sm overflow-hidden divide-y divide-cream-300">
            {isLoading && myTasksList.length === 0 ? (
              <div className="py-12 text-center text-xs font-medium text-ink-500">
                Loading your assignments...
              </div>
            ) : (
              filteredTasks.map((task) => {
                const taskId = task._id || task.id;
                const isDone = task.column === 'done' || task.column === 'completed';

                return (
                  <div
                    key={taskId}
                    className="p-4 px-5 flex items-center justify-between hover:bg-peach-50/75 transition-colors gap-3"
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => handleToggleTaskStatus(task)}
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors shrink-0 ${
                          isDone
                            ? 'bg-forest-900 border-forest-900 text-sakura-200'
                            : 'bg-cream-50 border-forest-900/40 hover:border-forest-900'
                        }`}
                        aria-label="Toggle task status"
                      >
                        {isDone && <Check className="w-3 h-3 stroke-[3]" />}
                      </button>

                      <div className="space-y-0.5 overflow-hidden">
                        <p
                          className={`text-sm font-medium truncate ${
                            isDone ? 'line-through text-ink-400' : 'text-ink'
                          }`}
                        >
                          {task.title}
                        </p>
                        <div className="flex items-center gap-3 text-xs text-ink-500">
                          {task.projectId?.name && (
                            <span className="font-medium text-ink-600">
                              {task.projectId.name}
                            </span>
                          )}
                          {task.dueDate && (
                            <span className="flex items-center gap-1 tabular-nums">
                              <Clock className="w-3 h-3 stroke-[2]" />
                              {new Date(task.dueDate).toLocaleDateString()}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="shrink-0">
                      <Badge
                        variant={
                          task.priority === 'urgent'
                            ? 'crimson'
                            : task.priority === 'high'
                            ? 'sakura'
                            : 'ochre'
                        }
                        size="sm"
                        className="capitalize"
                      >
                        {task.priority || 'medium'}
                      </Badge>
                    </div>
                  </div>
                );
              })
            )}

            {!isLoading && filteredTasks.length === 0 && (
              <div className="py-12 text-center text-ink-500 text-xs">
                No tasks in this view.
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Widget: Upcoming Deadlines — Deep Forest Canopy Card */}
        <div className="space-y-4">
          <div className="bg-forest-emerald-grad pattern-seigaiha-dark text-cream border-2 border-forest-950 rounded-3xl shadow-elevated overflow-hidden">
            <div className="px-5 py-4 border-b border-sakura-200/20 flex items-center gap-2.5">
              <Calendar className="w-4 h-4 text-sakura-200 stroke-[2.2]" />
              <h3 className="font-display font-bold text-base text-cream">
                Upcoming Deadlines
              </h3>
            </div>

            <div className="p-3.5 space-y-2.5">
              {upcomingDeadlines.map((t) => (
                <div
                  key={t._id || t.id}
                  className="p-3.5 space-y-1.5 text-xs bg-cream-50 border border-forest-950/20 hover:bg-sakura-50 rounded-2xl transition-colors text-forest-900"
                >
                  <p className="font-display font-bold text-sm text-forest-900 line-clamp-1">
                    {t.title}
                  </p>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-crimson-600 font-bold font-mono tabular-nums">
                      Due {new Date(t.dueDate).toLocaleDateString()}
                    </span>
                    <Badge variant="sakura" size="sm" className="capitalize">
                      {t.priority}
                    </Badge>
                  </div>
                </div>
              ))}

              {upcomingDeadlines.length === 0 && (
                <p className="text-xs text-peach-100/80 py-8 text-center">
                  No upcoming deadlines queued.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyTasksPage;

import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Plus,
  Search,
  Kanban,
  CheckSquare,
  Send,
  MessageSquare,
  Trash2,
  Paperclip,
  Upload,
  FileText,
  ExternalLink,
} from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { useSocket } from '../context/SocketContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import taskService from '../services/taskService.js';
import attachmentService from '../services/attachmentService.js';
import TaskCard from '../components/domain/TaskCard.jsx';
import Drawer from '../components/common/Drawer.jsx';
import Button from '../components/common/Button.jsx';
import Input from '../components/common/Input.jsx';
import Badge from '../components/common/Badge.jsx';
import { Checkbox } from '../components/common/Checkbox.jsx';
import NewTaskModal from '../components/domain/NewTaskModal.jsx';

export const KanbanBoardPage = () => {
  const [searchParams] = useSearchParams();
  const toast = useToast();
  const fileInputRef = useRef(null);

  const {
    projects,
    activeProject,
    setActiveProject,
    tasks,
    moveTask,
    deleteTask,
    addChecklistItem,
    toggleChecklistItem,
    workspace,
  } = useApp();

  const { joinRoom, leaveRoom, socket } = useSocket();

  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [selectedTask, setSelectedTask] = useState(null);
  const [isNewTaskModalOpen, setIsNewTaskModalOpen] = useState(false);
  const [newChecklistText, setNewChecklistText] = useState('');
  const [commentText, setCommentText] = useState('');
  const [taskComments, setTaskComments] = useState([]);
  const [isLoadingComments, setIsLoadingComments] = useState(false);
  const [isPostingComment, setIsPostingComment] = useState(false);

  // Attachment state
  const [attachments, setAttachments] = useState([]);
  const [isLoadingAttachments, setIsLoadingAttachments] = useState(false);
  const [isUploadingAttachment, setIsUploadingAttachment] = useState(false);

  // Sync active project from query param
  useEffect(() => {
    const queryProjId = searchParams.get('project');
    if (queryProjId && projects.length > 0) {
      const match = projects.find((p) => (p._id || p.id) === queryProjId);
      if (match) setActiveProject(match);
    }
  }, [searchParams, projects, setActiveProject]);

  // Join project real-time socket room
  useEffect(() => {
    const projId = activeProject?._id || activeProject?.id;
    if (projId) {
      joinRoom(`project:${projId}`);
      return () => {
        leaveRoom(`project:${projId}`);
      };
    }
  }, [activeProject, joinRoom, leaveRoom]);

  // Real-time task comments listener
  useEffect(() => {
    if (!socket || !selectedTask) return;

    const handleNewComment = ({ taskId, comment }) => {
      const selectedId = selectedTask._id || selectedTask.id;
      if (taskId === selectedId) {
        setTaskComments((prev) => {
          if (prev.some((c) => (c._id || c.id) === (comment._id || comment.id))) return prev;
          return [...prev, comment];
        });
      }
    };

    socket.on('comment:created', handleNewComment);
    return () => {
      socket.off('comment:created', handleNewComment);
    };
  }, [socket, selectedTask]);

  // Load comments & attachments when selected task opens
  useEffect(() => {
    if (!selectedTask) {
      setTaskComments([]);
      setAttachments([]);
      return;
    }

    const tId = selectedTask._id || selectedTask.id;
    const wsId = workspace?._id || workspace?.id;

    const loadComments = async () => {
      setIsLoadingComments(true);
      try {
        const comments = await taskService.getComments(tId, wsId);
        setTaskComments(comments || []);
      } catch (err) {
        console.error('Failed to load task comments', err);
      } finally {
        setIsLoadingComments(false);
      }
    };

    const loadAttachments = async () => {
      setIsLoadingAttachments(true);
      try {
        const data = await attachmentService.getTaskAttachments(tId);
        setAttachments(data || []);
      } catch (err) {
        console.error('Failed to load task attachments', err);
      } finally {
        setIsLoadingAttachments(false);
      }
    };

    loadComments();
    loadAttachments();
  }, [selectedTask, workspace]);

  const columns = [
    {
      id: 'todo',
      key: 'todo',
      title: 'To Do',
      dotColor: 'bg-sakura-500',
      laneClass: 'bg-sakura-50/90 border-sakura-300',
      headerClass: 'bg-sakura-100/90 border-sakura-300 text-forest-900',
      countClass: 'bg-forest-900 text-sakura-200',
    },
    {
      id: 'inprogress',
      key: 'inprogress',
      title: 'In Progress',
      dotColor: 'bg-peach-500',
      laneClass: 'bg-peach-50/95 border-peach-300',
      headerClass: 'bg-peach-100/95 border-peach-300 text-forest-900',
      countClass: 'bg-forest-900 text-peach-100',
    },
    {
      id: 'review',
      key: 'review',
      title: 'In Review',
      dotColor: 'bg-forest-700',
      laneClass: 'bg-forest-50/95 border-forest-300',
      headerClass: 'bg-forest-100/90 border-forest-300 text-forest-900',
      countClass: 'bg-forest-700 text-cream',
    },
    {
      id: 'done',
      key: 'done',
      title: 'Completed',
      dotColor: 'bg-sakura-200',
      laneClass: 'bg-forest-100/80 border-forest-400/70',
      headerClass: 'bg-forest-900 border-forest-950 text-cream',
      countClass: 'bg-sakura-200 text-forest-900',
    },
  ];

  const currentProjectId = activeProject?._id || activeProject?.id;

  const currentProjectTasks = tasks.filter((t) => {
    const pId = t.projectId?._id || t.projectId;
    const matchesProject = !currentProjectId || pId === currentProjectId;
    const matchesSearch =
      (t.title || '').toLowerCase().includes(search.toLowerCase()) ||
      (t.description || '').toLowerCase().includes(search.toLowerCase());
    const matchesPriority = priorityFilter === 'all' || t.priority === priorityFilter;
    return matchesProject && matchesSearch && matchesPriority;
  });

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim() || !selectedTask) return;

    const tId = selectedTask._id || selectedTask.id;
    const wsId = workspace?._id || workspace?.id;
    setIsPostingComment(true);

    try {
      const newComment = await taskService.addComment(tId, commentText.trim(), wsId);
      setTaskComments((prev) => [...prev, newComment]);
      setCommentText('');
    } catch (err) {
      console.error('Failed to post comment', err);
      toast.error('Failed to post comment.');
    } finally {
      setIsPostingComment(false);
    }
  };

  const handleAddChecklist = async (e) => {
    e.preventDefault();
    if (!newChecklistText.trim() || !selectedTask) return;

    const tId = selectedTask._id || selectedTask.id;
    try {
      const newItem = await addChecklistItem(tId, newChecklistText.trim());
      setSelectedTask((prev) => ({
        ...prev,
        checklist: [...(prev.checklist || []), newItem],
      }));
      setNewChecklistText('');
    } catch (err) {
      console.error('Failed to add checklist item', err);
      toast.error('Failed to add subtask.');
    }
  };

  const handleToggleChecklist = async (itemId) => {
    if (!selectedTask) return;
    const tId = selectedTask._id || selectedTask.id;
    const updated = await toggleChecklistItem(tId, itemId);
    setSelectedTask((prev) => ({
      ...prev,
      checklist: (prev.checklist || []).map((c) =>
        (c._id || c.id) === itemId ? { ...c, completed: updated.completed } : c
      ),
    }));
  };

  const handleDeleteSelectedTask = async () => {
    if (!selectedTask) return;
    const tId = selectedTask._id || selectedTask.id;
    await deleteTask(tId);
    setSelectedTask(null);
    toast.success('Task removed.');
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !selectedTask) return;

    if (file.size > 10 * 1024 * 1024) {
      toast.error('File exceeds maximum upload limit of 10MB.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    const tId = selectedTask._id || selectedTask.id;
    setIsUploadingAttachment(true);

    try {
      const newAttachment = await attachmentService.uploadFileToTask(tId, file);
      setAttachments((prev) => [newAttachment, ...prev]);
      toast.success(`Attached "${file.name}".`);
    } catch (err) {
      console.error('Attachment upload failed:', err);
      toast.error(err.message || 'File upload failed.');
    } finally {
      setIsUploadingAttachment(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleDeleteAttachment = async (attachmentId) => {
    if (!selectedTask) return;
    const tId = selectedTask._id || selectedTask.id;

    try {
      await attachmentService.deleteAttachment(tId, attachmentId);
      setAttachments((prev) => prev.filter((a) => (a._id || a.id) !== attachmentId));
      toast.success('Attachment deleted.');
    } catch (err) {
      console.error('Delete attachment failed:', err);
      toast.error(err.message || 'Failed to delete attachment.');
    }
  };

  const formatFileSize = (bytes) => {
    if (!bytes || bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-6 text-left">
      {/* Top Canopy Board Toolbar */}
      <div className="bg-forest-emerald-grad pattern-seigaiha-dark text-cream border-2 border-forest-950 rounded-3xl p-5 sm:p-6 shadow-elevated flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 bg-sakura-200 text-forest-900 border border-cream rounded-2xl flex items-center justify-center flex-shrink-0 shadow-soft">
            <Kanban className="w-5 h-5 stroke-[2.2]" />
          </div>

          <div className="space-y-1">
            <select
              aria-label="Select project board"
              value={currentProjectId || ''}
              onChange={(e) => {
                const found = projects.find((p) => (p._id || p.id) === e.target.value);
                if (found) setActiveProject(found);
              }}
              className="font-display font-bold text-lg sm:text-xl text-forest-900 bg-cream-50 hover:bg-sakura-100 border border-forest-900 rounded-xl px-3 py-1.5 focus:outline-none cursor-pointer transition-colors"
            >
              {projects.map((p) => {
                const pId = p._id || p.id;
                return (
                  <option key={pId} value={pId} className="bg-cream-50 text-charcoal font-sans text-sm">
                    {p.name} Board
                  </option>
                );
              })}
              {projects.length === 0 && (
                <option value="" className="bg-cream-50 text-charcoal font-sans text-sm">
                  No Active Projects
                </option>
              )}
            </select>
            <p className="text-xs text-peach-100/90 font-medium">
              Drag cards between stages or use the task menu for real-time Socket sync
            </p>
          </div>
        </div>

        {/* Filter & Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="w-48 sm:w-56">
            <Input
              leftIcon={Search}
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            aria-label="Filter tasks by priority"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="text-xs font-bold bg-cream-50 border border-forest-900 rounded-xl py-2.5 px-3 text-forest-900 focus:outline-none focus:ring-2 focus:ring-sakura-200 shadow-xs cursor-pointer transition-colors"
          >
            <option value="all">All Priorities</option>
            <option value="urgent">Urgent</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>

          <Button
            variant="sakura"
            size="sm"
            leftIcon={Plus}
            onClick={() => setIsNewTaskModalOpen(true)}
          >
            Add Task
          </Button>
        </div>
      </div>

      {/* Kanban Board Columns Container — Colorful Stage Lanes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-start pb-4">
        {columns.map((column) => {
          const colTasks = currentProjectTasks.filter((t) => {
            const c = t.column || 'todo';
            if (column.key === 'todo') return c === 'todo';
            if (column.key === 'inprogress') return c === 'inprogress' || c === 'in_progress';
            if (column.key === 'review') return c === 'review' || c === 'in_review';
            if (column.key === 'done') return c === 'done' || c === 'completed';
            return c === column.key;
          });

          return (
            <div
              key={column.id}
              onDragOver={(e) => {
                e.preventDefault();
                e.dataTransfer.dropEffect = 'move';
              }}
              onDrop={(e) => {
                e.preventDefault();
                const taskId = e.dataTransfer.getData('text/plain');
                if (taskId) {
                  moveTask(taskId, column.key);
                }
              }}
              className={`border-2 rounded-3xl min-h-[540px] flex flex-col justify-between overflow-hidden shadow-soft ${column.laneClass}`}
            >
              <div>
                {/* Stage Header */}
                <div className={`flex items-center justify-between px-4 py-3.5 border-b ${column.headerClass}`}>
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${column.dotColor}`} />
                    <h3 className="font-display font-bold text-sm">
                      {column.title}
                    </h3>
                  </div>
                  <span className={`text-[11px] font-mono font-bold tabular-nums px-2.5 py-0.5 rounded-full ${column.countClass}`}>
                    {colTasks.length}
                  </span>
                </div>

                {/* Task Cards Column Droppable Area */}
                <div className="p-3 space-y-2.5 min-h-[140px]">
                  {colTasks.map((task) => (
                    <TaskCard
                      key={task._id || task.id}
                      task={task}
                      columns={columns}
                      onClick={() => setSelectedTask(task)}
                      onMove={(taskId, col) => moveTask(taskId, col)}
                    />
                  ))}

                  {colTasks.length === 0 && (
                    <div className="py-12 border-2 border-dashed border-forest-900/20 rounded-2xl bg-cream-50/70 text-center flex flex-col items-center justify-center gap-1 text-forest-900/60">
                      <span className="text-xs font-bold">
                        No tasks here
                      </span>
                      <span className="text-[11px]">
                        Drop cards into {column.title}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Quick-Add Button */}
              <div className="p-2.5 border-t border-forest-900/10 bg-cream-50/75">
                <button
                  type="button"
                  onClick={() => setIsNewTaskModalOpen(true)}
                  className="w-full py-2 px-3 rounded-xl text-xs font-bold text-forest-900 hover:bg-sakura-200/70 transition-colors flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5 stroke-[2]" />
                  <span>Add card</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Task Detail Drawer */}
      <Drawer
        isOpen={Boolean(selectedTask)}
        onClose={() => setSelectedTask(null)}
        title={selectedTask?.title || 'Task Details'}
        subtitle={`Stage: ${selectedTask?.column || 'todo'}`}
        width="lg"
      >
        {selectedTask && (
          <div className="space-y-6 text-left">
            {/* Action Bar */}
            <div className="flex items-center justify-between pb-4 border-b border-paper-200">
              <Badge
                variant={selectedTask.priority === 'urgent' ? 'crimson' : 'sakura'}
                size="md"
                className="capitalize"
              >
                {selectedTask.priority} priority
              </Badge>

              <Button
                variant="danger"
                size="sm"
                leftIcon={Trash2}
                onClick={handleDeleteSelectedTask}
              >
                Delete Task
              </Button>
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <label className="text-xs font-heading font-semibold text-ink-800 block">
                Description
              </label>
              <p className="text-xs text-ink-700 bg-cream-200/70 p-3.5 border border-cream-300 rounded-xl leading-relaxed whitespace-pre-wrap">
                {selectedTask.description || 'No description provided.'}
              </p>
            </div>

            {/* Subtasks / Checklist */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckSquare className="w-4 h-4 text-forest-700 stroke-[2]" />
                  <h4 className="text-xs font-heading font-semibold text-ink">
                    Checklist
                  </h4>
                </div>
                <span className="text-xs font-mono font-medium tabular-nums text-ink-500">
                  {(selectedTask.checklist || []).filter((c) => c.completed).length} /{' '}
                  {(selectedTask.checklist || []).length}
                </span>
              </div>

              <div className="space-y-2">
                {(selectedTask.checklist || []).map((item) => {
                  const itemId = item._id || item.id;
                  return (
                    <div
                      key={itemId}
                      className="flex items-center justify-between p-2.5 bg-cream-200/70 border border-cream-300 rounded-xl text-xs"
                    >
                      <Checkbox
                        label={item.title || item.text}
                        checked={item.completed}
                        onChange={() => handleToggleChecklist(itemId)}
                      />
                    </div>
                  );
                })}
              </div>

              <form onSubmit={handleAddChecklist} className="flex gap-2 pt-1">
                <Input
                  placeholder="Add a checklist item..."
                  value={newChecklistText}
                  onChange={(e) => setNewChecklistText(e.target.value)}
                />
                <Button type="submit" variant="secondary" size="sm">
                  Add
                </Button>
              </form>
            </div>

            {/* Attachments Section */}
            <div className="space-y-3 pt-4 border-t border-paper-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Paperclip className="w-4 h-4 text-ink-600 stroke-[2]" />
                  <h4 className="text-xs font-heading font-semibold text-ink">
                    Attachments ({attachments.length})
                  </h4>
                </div>

                <div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="task-file-upload"
                  />
                  <Button
                    variant="secondary"
                    size="sm"
                    leftIcon={Upload}
                    onClick={() => fileInputRef.current?.click()}
                    isLoading={isUploadingAttachment}
                  >
                    Upload File
                  </Button>
                </div>
              </div>

              {/* Attachments List */}
              <div className="space-y-2">
                {attachments.map((att) => {
                  const isImg =
                    att.mimeType?.startsWith('image/') ||
                    /\.(png|jpe?g|webp|gif)$/i.test(att.fileName);
                  const attId = att._id || att.id;

                  return (
                    <div
                      key={attId}
                      className="flex items-center justify-between p-2.5 bg-cream-200/70 border border-cream-300 rounded-xl hover:bg-peach-50 transition-colors text-xs"
                    >
                      <div className="flex items-center gap-3 overflow-hidden">
                        {isImg ? (
                          <img
                            src={att.fileUrl}
                            alt={att.fileName}
                            className="w-10 h-10 object-cover rounded-lg border border-paper-200 flex-shrink-0"
                          />
                        ) : (
                          <div className="w-10 h-10 bg-cream-50 border border-cream-300 rounded-lg text-forest-900 flex items-center justify-center flex-shrink-0">
                            <FileText className="w-4 h-4 stroke-[2]" />
                          </div>
                        )}

                        <div className="overflow-hidden">
                          <a
                            href={att.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-ink hover:text-forest-700 truncate block transition-colors"
                            title={att.fileName}
                          >
                            {att.fileName}
                          </a>
                          <span className="text-[11px] font-mono text-ink-400">
                            {formatFileSize(att.fileSize)} &bull;{' '}
                            {new Date(att.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 flex-shrink-0 ml-2">
                        <a
                          href={att.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${att.fileName}`}
                          className="p-1.5 text-ink-500 hover:text-forest-900 rounded-lg border border-cream-300 bg-cream-50 hover:bg-peach-100 transition-colors"
                          title="Open or download attachment"
                        >
                          <ExternalLink className="w-3.5 h-3.5 stroke-[2]" />
                        </a>
                        <button
                          type="button"
                          onClick={() => handleDeleteAttachment(attId)}
                          aria-label={`Delete ${att.fileName}`}
                          className="p-1.5 text-ink-500 hover:text-crimson-600 rounded-lg border border-cream-300 bg-cream-50 hover:bg-crimson-50 transition-colors"
                          title="Delete attachment"
                        >
                          <Trash2 className="w-3.5 h-3.5 stroke-[2]" />
                        </button>
                      </div>
                    </div>
                  );
                })}

                {attachments.length === 0 && !isLoadingAttachments && (
                  <p className="text-xs text-ink-400 py-1">
                    No files attached yet (max 10MB via Cloudinary).
                  </p>
                )}
              </div>
            </div>

            {/* Discussion Feed */}
            <div className="space-y-3 pt-4 border-t border-paper-200">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-forest-700 stroke-[2]" />
                <h4 className="text-xs font-heading font-semibold text-ink">
                  Comments ({taskComments.length})
                </h4>
              </div>

              <div className="space-y-2.5 max-h-60 overflow-y-auto">
                {taskComments.map((c) => (
                  <div
                    key={c._id || c.id}
                    className="p-3 bg-cream-200/70 border border-cream-300 rounded-xl space-y-1 text-xs"
                  >
                    <div className="flex items-center justify-between text-ink-500 text-[11px]">
                      <span className="font-semibold text-ink">
                        {c.authorId?.name || 'Collaborator'}
                      </span>
                      <span className="font-mono">
                        {new Date(c.createdAt).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                    <p className="text-ink-700 leading-relaxed">{c.content}</p>
                  </div>
                ))}

                {taskComments.length === 0 && !isLoadingComments && (
                  <p className="text-xs text-ink-400 py-1">
                    No comments posted yet.
                  </p>
                )}
              </div>

              <form onSubmit={handleAddComment} className="flex gap-2">
                <Input
                  placeholder="Write a comment..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                />
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  rightIcon={Send}
                  isLoading={isPostingComment}
                >
                  Send
                </Button>
              </form>
            </div>
          </div>
        )}
      </Drawer>

      {/* New Task Modal */}
      <NewTaskModal
        isOpen={isNewTaskModalOpen}
        onClose={() => setIsNewTaskModalOpen(false)}
      />
    </div>
  );
};

export default KanbanBoardPage;

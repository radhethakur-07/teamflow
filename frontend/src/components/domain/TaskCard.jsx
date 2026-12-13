import React from 'react';
import { Calendar, CheckSquare, MessageSquare, MoreHorizontal } from 'lucide-react';
import Badge from '../common/Badge.jsx';
import AvatarGroup from '../common/AvatarGroup.jsx';
import Dropdown, { DropdownItem } from '../common/Dropdown.jsx';

export const TaskCard = ({
  task,
  onClick,
  onMove,
  columns = [],
}) => {
  const priorityConfigs = {
    urgent: { label: 'Urgent', variant: 'crimson', topBar: 'bg-crimson-600' },
    high: { label: 'High', variant: 'sakura', topBar: 'bg-sakura-400' },
    medium: { label: 'Medium', variant: 'peach', topBar: 'bg-peach-300' },
    low: { label: 'Low', variant: 'sage', topBar: 'bg-forest-400' },
  };

  const taskId = task._id || task.id;
  const priority = priorityConfigs[task.priority] || priorityConfigs.medium;
  const completedChecklist = task.checklist ? task.checklist.filter((c) => c.completed).length : 0;
  const totalChecklist = task.checklist ? task.checklist.length : 0;
  const assignees = (task.assignees || task.assigneeIds || []).filter(
    (a) => a && typeof a === 'object'
  );

  return (
    <div
      draggable
      onDragStart={(e) => {
        if (taskId) {
          e.dataTransfer.setData('text/plain', taskId);
          e.dataTransfer.effectAllowed = 'move';
        }
      }}
      onClick={onClick}
      className="group relative bg-cream-50 border border-forest-900/20 hover:border-forest-900 rounded-2xl shadow-xs hover:shadow-postal-sm hover:-translate-y-0.5 transition-[transform,box-shadow,border-color] duration-150 ease-botanical cursor-pointer text-left overflow-hidden"
    >
      {/* Colored Priority Top Bar */}
      <div className={`h-1.5 w-full ${priority.topBar}`} aria-hidden="true" />

      <div className="p-3.5 space-y-2.5">
        {/* Card Header: Priority & Move Menu */}
        <div className="flex items-center justify-between gap-2">
          <Badge variant={priority.variant} size="sm">
            {priority.label}
          </Badge>

          {columns.length > 0 && (
            <div onClick={(e) => e.stopPropagation()}>
              <Dropdown
                align="right"
                trigger={
                  <button
                    type="button"
                    className="p-1.5 rounded-lg text-ink-500 hover:text-forest-900 hover:bg-cream-200 transition-colors focus-visible:outline-none"
                    aria-label="Task actions"
                  >
                    <MoreHorizontal className="w-4 h-4 stroke-[2]" aria-hidden="true" />
                  </button>
                }
              >
                <div className="px-2.5 py-1.5 text-[11px] font-sans font-semibold text-ink-500 border-b border-cream-300 mb-1">
                  Move Stage
                </div>
                {columns.map((col) => (
                  <DropdownItem
                    key={col.id}
                    onClick={() => onMove && onMove(taskId, col.key || col.id)}
                  >
                    {col.title}
                  </DropdownItem>
                ))}
              </Dropdown>
            </div>
          )}
        </div>

        {/* Task Title */}
        <h4 className="text-sm font-sans font-bold text-forest-900 group-hover:text-forest-700 transition-colors line-clamp-2 leading-snug">
          {task.title}
        </h4>

        {/* Tag Labels */}
        {task.tags && task.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {task.tags.map((tag, i) => (
              <span
                key={i}
                className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-sakura-50 text-sakura-700 border border-sakura-200"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Footer: Due date, checklist, comments & Assignees */}
        <div className="pt-2.5 border-t border-cream-300/80 flex items-center justify-between gap-2 text-xs text-ink-600">
          <div className="flex items-center gap-3 tabular-nums">
            {task.dueDate && (
              <span className="flex items-center gap-1 text-[11px] font-mono font-semibold text-forest-900">
                <Calendar className="w-3.5 h-3.5 stroke-[1.8]" aria-hidden="true" />
                <span>{String(task.dueDate).slice(5, 10)}</span>
              </span>
            )}

            {totalChecklist > 0 && (
              <span className="flex items-center gap-1 text-[11px] font-semibold text-forest-700">
                <CheckSquare className="w-3.5 h-3.5 stroke-[1.8]" aria-hidden="true" />
                <span>
                  {completedChecklist}/{totalChecklist}
                </span>
              </span>
            )}

            {task.commentsCount > 0 && (
              <span className="flex items-center gap-1 text-[11px] font-semibold text-sakura-700">
                <MessageSquare className="w-3.5 h-3.5 stroke-[1.8]" aria-hidden="true" />
                <span>{task.commentsCount}</span>
              </span>
            )}
          </div>

          {assignees.length > 0 && (
            <AvatarGroup
              users={assignees.map((a) => ({
                id: a._id || a.id,
                name: a.name || a.email || 'User',
                avatar: a.avatarUrl || a.avatar,
              }))}
              max={2}
              size="xs"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;

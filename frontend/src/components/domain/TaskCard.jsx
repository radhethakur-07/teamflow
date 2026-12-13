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
    urgent: { label: 'Urgent', variant: 'crimson' },
    high: { label: 'High', variant: 'signal' },
    medium: { label: 'Medium', variant: 'ochre' },
    low: { label: 'Low', variant: 'ink' },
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
      className="group relative bg-white border border-paper-200 rounded-xl p-3.5 shadow-xs hover:shadow-soft hover:border-paper-300 transition-all duration-150 cursor-pointer text-left space-y-2.5"
    >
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
                  className="p-1 rounded-md text-ink-400 hover:text-ink hover:bg-paper-100 transition-colors focus-visible:outline-none"
                  aria-label="Task actions"
                >
                  <MoreHorizontal className="w-4 h-4 stroke-[2]" />
                </button>
              }
            >
              <div className="px-2.5 py-1 text-[11px] font-heading font-semibold text-ink-500 border-b border-paper-200 mb-1">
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
      <h4 className="text-sm font-heading font-semibold text-ink group-hover:text-signal transition-colors line-clamp-2 leading-snug">
        {task.title}
      </h4>

      {/* Tag Labels */}
      {task.tags && task.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {task.tags.map((tag, i) => (
            <span
              key={i}
              className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-paper-100 text-ink-600"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Footer: Due date, checklist, comments & Assignees */}
      <div className="pt-2.5 border-t border-paper-200 flex items-center justify-between gap-2 text-xs text-ink-500">
        <div className="flex items-center gap-3 tabular-nums">
          {task.dueDate && (
            <span className="flex items-center gap-1 text-[11px] font-medium">
              <Calendar className="w-3.5 h-3.5 stroke-[1.85]" />
              <span>{String(task.dueDate).slice(5, 10)}</span>
            </span>
          )}

          {totalChecklist > 0 && (
            <span className="flex items-center gap-1 text-[11px] font-medium text-forest-600">
              <CheckSquare className="w-3.5 h-3.5 stroke-[1.85]" />
              <span>
                {completedChecklist}/{totalChecklist}
              </span>
            </span>
          )}

          {task.commentsCount > 0 && (
            <span className="flex items-center gap-1 text-[11px] font-medium">
              <MessageSquare className="w-3.5 h-3.5 stroke-[1.85]" />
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
  );
};

export default TaskCard;

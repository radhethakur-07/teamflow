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
    urgent: { label: 'URGENT', variant: 'crimson' },
    high: { label: 'HIGH', variant: 'signal' },
    medium: { label: 'MEDIUM', variant: 'ochre' },
    low: { label: 'LOW', variant: 'ink' },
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
      className="group relative bg-white border-2 border-ink p-3.5 shadow-brutal-xs hover:shadow-brutal-sm hover:-translate-x-[1px] hover:-translate-y-[1px] transition-all duration-100 cursor-pointer text-left space-y-3"
    >
      {/* Card Header: Priority Stamp & Move Menu */}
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
                  className="p-1 border border-transparent hover:border-ink hover:bg-paper-100 text-ink transition-colors focus-visible:outline-none"
                  aria-label="Task actions"
                >
                  <MoreHorizontal className="w-4 h-4 stroke-[2.25]" />
                </button>
              }
            >
              <div className="px-2.5 py-1 text-[10px] font-mono uppercase font-bold text-ink-500 border-b border-ink/20 mb-1">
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
      <h4 className="text-sm font-heading font-bold text-ink group-hover:text-signal transition-colors line-clamp-2 leading-snug">
        {task.title}
      </h4>

      {/* Rectangular Tag Labels (shown only if task carries tags) */}
      {task.tags && task.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {task.tags.map((tag, i) => (
            <span
              key={i}
              className="text-[10px] font-mono font-bold px-1.5 py-0.5 bg-paper-100 text-ink border border-ink"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Footer: Due date, checklist, comments & Assignees */}
      <div className="pt-2.5 border-t-2 border-ink flex items-center justify-between gap-2 text-xs font-mono text-ink">
        <div className="flex items-center gap-3 tabular-nums">
          {task.dueDate && (
            <span className="flex items-center gap-1 text-[11px] font-bold text-ink">
              <Calendar className="w-3.5 h-3.5 stroke-[2.25]" />
              <span>{String(task.dueDate).slice(5, 10)}</span>
            </span>
          )}

          {totalChecklist > 0 && (
            <span className="flex items-center gap-1 text-[11px] font-bold text-forest-700">
              <CheckSquare className="w-3.5 h-3.5 stroke-[2.25]" />
              <span>
                {completedChecklist}/{totalChecklist}
              </span>
            </span>
          )}

          {task.commentsCount > 0 && (
            <span className="flex items-center gap-1 text-[11px] font-bold text-ink">
              <MessageSquare className="w-3.5 h-3.5 stroke-[2.25]" />
              <span>{task.commentsCount}</span>
            </span>
          )}
        </div>

        {assignees.length > 0 && (
          <AvatarGroup users={assignees} max={2} size="xs" />
        )}
      </div>
    </div>
  );
};

export default TaskCard;

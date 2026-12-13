import React from 'react';
import { Calendar, CheckSquare, MessageSquare, MoreHorizontal } from 'lucide-react';
import AvatarGroup from '../common/AvatarGroup.jsx';
import Dropdown, { DropdownItem } from '../common/Dropdown.jsx';

export const TaskCard = ({
  task,
  onClick,
  onMove,
  columns = [],
}) => {
  const priorityConfigs = {
    urgent: { label: 'Urgent', swatch: 'bg-vermilion', text: 'text-vermilion' },
    high: { label: 'High', swatch: 'bg-ochre-500', text: 'text-ochre-700' },
    medium: { label: 'Medium', swatch: 'bg-petrol', text: 'text-petrol' },
    low: { label: 'Low', swatch: 'bg-ink-500', text: 'text-ink-600' },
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
      className="group relative bg-stone-50 border border-stone-300 hover:border-ink-600 rounded-[10px] p-3.5 hover:-translate-y-0.5 transition-[transform,border-color] duration-150 ease-studio cursor-pointer text-left space-y-2.5 shadow-xs"
    >
      {/* Top Priority Swatch & Move Menu */}
      <div className="flex items-center justify-between gap-2">
        <span className={`inline-flex items-center gap-1.5 text-[10.5px] font-mono font-semibold uppercase tracking-[0.08em] ${priority.text}`}>
          <span className={`w-2 h-2 rounded-[2px] ${priority.swatch}`} aria-hidden="true" />
          <span>{priority.label}</span>
        </span>

        {columns.length > 0 && (
          <div onClick={(e) => e.stopPropagation()}>
            <Dropdown
              align="right"
              trigger={
                <button
                  type="button"
                  className="p-1 rounded-[6px] text-ink-500 hover:text-ink hover:bg-stone-200 transition-colors focus-visible:outline-none"
                  aria-label="Task actions"
                >
                  <MoreHorizontal className="w-4 h-4 stroke-[2]" aria-hidden="true" />
                </button>
              }
            >
              <div className="px-2.5 py-1.5 text-[11px] font-mono font-medium uppercase tracking-[0.08em] text-ink-500 border-b border-stone-300 mb-1">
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
      <h4 className="text-sm font-sans font-semibold text-ink group-hover:text-petrol transition-colors line-clamp-2 leading-snug">
        {task.title}
      </h4>

      {/* Bare Inline Tag Labels (No Pills) */}
      {task.tags && task.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 text-[11px] font-mono font-medium text-petrol">
          {task.tags.map((tag, i) => (
            <span key={i}>#{tag}</span>
          ))}
        </div>
      )}

      {/* Footer Meta */}
      <div className="pt-2 border-t border-stone-300/80 flex items-center justify-between gap-2 text-xs text-ink-600">
        <div className="flex items-center gap-3 tabular-nums font-mono">
          {task.dueDate && (
            <span className="flex items-center gap-1 text-[11px] font-medium text-ink-700">
              <Calendar className="w-3.5 h-3.5 stroke-[1.8]" aria-hidden="true" />
              <span>{String(task.dueDate).slice(5, 10)}</span>
            </span>
          )}

          {totalChecklist > 0 && (
            <span className="flex items-center gap-1 text-[11px] font-medium text-petrol">
              <CheckSquare className="w-3.5 h-3.5 stroke-[1.8]" aria-hidden="true" />
              <span>
                {completedChecklist}/{totalChecklist}
              </span>
            </span>
          )}

          {task.commentsCount > 0 && (
            <span className="flex items-center gap-1 text-[11px] font-medium text-vermilion">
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
  );
};

export default TaskCard;

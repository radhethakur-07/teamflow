import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';
import Badge from '../common/Badge.jsx';
import AvatarGroup from '../common/AvatarGroup.jsx';

export const ProjectCard = ({ project }) => {
  const pId = project._id || project.id;
  const progressPercent =
    project.taskCount > 0
      ? Math.round(((project.completedCount || 0) / project.taskCount) * 100)
      : 0;

  const members = (project.memberIds || project.members || []).map((m) => ({
    name: m.name || 'Member',
    avatar: m.avatarUrl || m.avatar,
  }));

  const statusVariant =
    project.status === 'completed'
      ? 'forest'
      : project.status === 'active'
      ? 'signal'
      : 'ink';

  return (
    <div className="group bg-white border border-paper-200 rounded-xl shadow-xs hover:shadow-soft hover:border-paper-300 transition-all duration-150 flex flex-col justify-between overflow-hidden text-left">
      {/* Cover Image Banner (if provided) */}
      {project.coverImage && (
        <div className="h-32 w-full overflow-hidden bg-paper-100 border-b border-paper-200">
          <img
            src={project.coverImage}
            alt={project.name}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Header Row */}
      <div className="px-5 pt-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="w-2.5 h-2.5 rounded-full flex-shrink-0"
            style={{ backgroundColor: project.color || '#CA4D2B' }}
          />
          <span className="text-[11px] font-mono font-medium text-ink-400 truncate">
            PRJ-{String(pId).slice(-4).toUpperCase()}
          </span>
        </div>

        <Badge variant={statusVariant} size="sm" className="capitalize">
          {project.status || 'active'}
        </Badge>
      </div>

      {/* Main Content */}
      <div className="p-5 pt-3 space-y-4 flex-1 flex flex-col justify-between">
        <div className="space-y-1.5">
          <Link
            to={`/projects/${pId}`}
            className="text-base font-heading font-bold text-ink hover:text-signal transition-colors flex items-start justify-between gap-2 leading-snug"
          >
            <span className="truncate">{project.name}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0 mt-0.5 text-ink-400 group-hover:text-signal transition-colors" />
          </Link>
          <p className="text-xs text-ink-500 line-clamp-2 leading-relaxed">
            {project.description || 'No project brief provided.'}
          </p>
        </div>

        {/* Clean Progress Bar */}
        <div className="space-y-1.5 pt-1">
          <div className="flex items-center justify-between text-xs">
            <span className="text-ink-500 font-medium">Progress</span>
            <span className="font-mono font-semibold text-ink tabular-nums">
              {progressPercent}%
            </span>
          </div>

          <div className="w-full h-2 bg-paper-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-forest-500 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Footer Strip */}
      <div className="px-5 py-3 border-t border-paper-200 bg-paper-50/50 flex items-center justify-between text-xs text-ink-600">
        <div className="flex items-center gap-1.5 font-medium tabular-nums">
          <CheckCircle2 className="w-3.5 h-3.5 text-forest-500 stroke-[2]" />
          <span>
            {project.completedCount || 0}/{project.taskCount || 0} tasks
          </span>
        </div>

        {members.length > 0 ? (
          <AvatarGroup users={members} max={3} size="xs" />
        ) : (
          <span className="text-[11px] text-ink-400">Unassigned</span>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;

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
    <div className="group bg-white border-2 border-ink shadow-brutal-sm hover:shadow-brutal-md hover:-translate-x-[2px] hover:-translate-y-[2px] transition-all duration-150 flex flex-col justify-between overflow-hidden text-left">
      {/* Cover Image Banner (if provided) */}
      {project.coverImage && (
        <div className="h-32 w-full overflow-hidden bg-paper-100 border-b-2 border-ink">
          <img
            src={project.coverImage}
            alt={project.name}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Header Accent Bar */}
      <div className="px-4 py-2.5 border-b-2 border-ink bg-paper-100 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="w-3.5 h-3.5 border-2 border-ink flex-shrink-0"
            style={{ backgroundColor: project.color || '#FF4D00' }}
          />
          <span className="text-[10px] font-mono uppercase font-bold tracking-wider text-ink-600 truncate">
            PRJ-{String(pId).slice(-4).toUpperCase()}
          </span>
        </div>

        <Badge variant={statusVariant} size="sm">
          {project.status || 'active'}
        </Badge>
      </div>

      {/* Main Content */}
      <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          <Link
            to={`/projects/${pId}`}
            className="text-lg font-heading font-extrabold text-ink hover:text-signal transition-colors flex items-start justify-between gap-2 leading-tight"
          >
            <span className="truncate">{project.name}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0 mt-0.5 stroke-[2.5]" />
          </Link>
          <p className="text-xs text-ink-600 line-clamp-2 leading-relaxed font-medium">
            {project.description || 'No project brief provided.'}
          </p>
        </div>

        {/* Hard-edged Brutalist Progress Bar */}
        <div className="space-y-1.5 pt-2">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-ink-600 font-bold uppercase text-[10px]">Completion</span>
            <span className="font-bold text-ink tabular-nums">
              {progressPercent}%
            </span>
          </div>

          <div className="w-full h-3 bg-paper-100 border-2 border-ink overflow-hidden">
            <div
              className="h-full bg-forest-500 border-r-2 border-ink transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Footer Strip */}
      <div className="px-4 py-3 border-t-2 border-ink bg-paper-50 flex items-center justify-between text-xs font-mono text-ink">
        <div className="flex items-center gap-1.5 font-bold tabular-nums">
          <CheckCircle2 className="w-4 h-4 text-forest-500 stroke-[2.25]" />
          <span>
            {project.completedCount || 0}/{project.taskCount || 0} tasks
          </span>
        </div>

        {members.length > 0 ? (
          <AvatarGroup users={members} max={3} size="xs" />
        ) : (
          <span className="text-[10px] uppercase text-ink-500 font-bold">Unassigned</span>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;

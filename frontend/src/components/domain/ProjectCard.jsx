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
      ? 'petrol'
      : project.status === 'active'
      ? 'vermilion'
      : 'stone';

  const accentColor = project.color || '#0F4C5C';

  return (
    <div className="group relative bg-stone-50 border border-stone-300 hover:border-ink-600 rounded-[12px] hover:-translate-y-0.5 transition-[transform,border-color] duration-150 ease-studio flex flex-col justify-between overflow-hidden text-left shadow-xs">
      {/* Top Color Marker Seam */}
      <div
        className="h-2 w-full"
        style={{ backgroundColor: accentColor }}
        aria-hidden="true"
      />

      {project.coverImage && (
        <div className="h-36 w-full overflow-hidden bg-stone-200 border-b border-stone-300">
          <img
            src={project.coverImage}
            alt={project.name}
            className="w-full h-full object-cover transition-transform duration-300 ease-studio group-hover:scale-[1.03]"
          />
        </div>
      )}

      {/* Meta Header */}
      <div className="px-5 pt-4 flex items-center justify-between gap-2">
        <span className="text-[11px] font-mono font-medium text-ink-500 uppercase tracking-[0.1em] truncate">
          PRJ · {String(pId).slice(-4).toUpperCase()}
        </span>
        <Badge variant={statusVariant} size="sm">
          {project.status || 'active'}
        </Badge>
      </div>

      {/* Main Content */}
      <div className="p-5 pt-3 space-y-4 flex-1 flex flex-col justify-between">
        <div className="space-y-1.5">
          <Link
            to={`/projects/${pId}`}
            className="text-lg font-display font-bold text-ink hover:text-petrol transition-colors flex items-start justify-between gap-2 leading-snug"
          >
            <span className="truncate">{project.name}</span>
            <ArrowUpRight
              className="w-4 h-4 shrink-0 mt-1 text-ink-500 group-hover:text-vermilion transition-colors"
              aria-hidden="true"
            />
          </Link>
          <p className="text-xs text-ink-600 line-clamp-2 leading-relaxed">
            {project.description || 'No project brief provided.'}
          </p>
        </div>

        {/* Crisp Progress Track */}
        <div className="space-y-1.5 pt-1">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-ink-500 uppercase tracking-[0.06em]">Progress</span>
            <span className="font-semibold text-ink tabular-nums">
              {progressPercent}%
            </span>
          </div>

          <div className="w-full h-2 bg-stone-200 border border-stone-300 rounded-[4px] overflow-hidden">
            <div
              className="h-full transition-[width] duration-300 ease-studio"
              style={{
                width: `${progressPercent}%`,
                backgroundColor: accentColor,
              }}
            />
          </div>
        </div>
      </div>

      {/* Footer Strip */}
      <div className="px-5 py-3 border-t border-stone-300 bg-stone-100 flex items-center justify-between text-xs text-ink-700">
        <div className="flex items-center gap-1.5 font-mono font-medium tabular-nums">
          <CheckCircle2 className="w-3.5 h-3.5 text-petrol stroke-[2]" aria-hidden="true" />
          <span>
            {project.completedCount || 0}/{project.taskCount || 0} tasks
          </span>
        </div>

        {members.length > 0 ? (
          <AvatarGroup users={members} max={3} size="xs" />
        ) : (
          <span className="text-[11px] font-mono text-ink-500">Unassigned</span>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;

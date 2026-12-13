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
      ? 'sakura'
      : 'ink';

  const accentColor = project.color || '#163D32';

  return (
    <div className="group relative bg-cream-50 border-[1.5px] border-forest-900 rounded-tr-[36px] rounded-bl-[24px] rounded-tl-none rounded-br-none hover:-translate-y-1 transition-transform duration-200 ease-botanical flex flex-col justify-between overflow-hidden text-left shadow-xs">
      {/* Top Color Seam */}
      <div
        className="h-2.5 w-full"
        style={{ backgroundColor: accentColor }}
        aria-hidden="true"
      />

      {project.coverImage && (
        <div className="h-36 w-full overflow-hidden bg-cream-200 border-b border-forest-900">
          <img
            src={project.coverImage}
            alt={project.name}
            className="w-full h-full object-cover transition-transform duration-300 ease-botanical group-hover:scale-[1.03]"
          />
        </div>
      )}

      {/* Header */}
      <div className="px-5 pt-4 flex items-center justify-between gap-2">
        <span className="text-[11px] font-mono font-bold text-forest-900/75 uppercase tracking-wider truncate">
          PRJ &bull; {String(pId).slice(-4).toUpperCase()}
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
            className="text-xl font-display font-bold text-forest-900 hover:text-forest-700 transition-colors flex items-start justify-between gap-2 leading-snug"
          >
            <span className="truncate">{project.name}</span>
            <ArrowUpRight
              className="w-4 h-4 shrink-0 mt-1 text-sakura-700 group-hover:text-forest-900 transition-transform"
              aria-hidden="true"
            />
          </Link>
          <p className="text-xs text-ink-600 line-clamp-2 leading-relaxed">
            {project.description || 'No project brief provided.'}
          </p>
        </div>

        {/* Crisp Architectural Progress Bar */}
        <div className="space-y-1.5 pt-1">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="font-bold text-forest-900/75 uppercase">Completion</span>
            <span className="font-bold text-forest-900 tabular-nums">
              {progressPercent}%
            </span>
          </div>

          <div className="w-full h-2.5 bg-cream-200 border border-forest-900 overflow-hidden">
            <div
              className="h-full transition-[width] duration-300 ease-botanical"
              style={{
                width: `${progressPercent}%`,
                backgroundColor: accentColor,
              }}
            />
          </div>
        </div>
      </div>

      {/* Footer Strip */}
      <div className="px-5 py-3 border-t border-forest-900/20 bg-peach-50/75 flex items-center justify-between text-xs text-forest-900">
        <div className="flex items-center gap-1.5 font-mono font-bold tabular-nums">
          <CheckCircle2 className="w-3.5 h-3.5 text-forest-700 stroke-[2.2]" aria-hidden="true" />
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

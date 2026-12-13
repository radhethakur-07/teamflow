import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';
import Badge from '../common/Badge.jsx';
import AvatarGroup from '../common/AvatarGroup.jsx';
import { SakuraCrest } from '../common/BotanicalMotifs.jsx';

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
    <div className="group relative bg-cream-50 border-2 border-forest-900/20 hover:border-forest-900 rounded-3xl shadow-soft hover:shadow-postal-sm hover:-translate-y-1 transition-[transform,box-shadow,border-color] duration-200 ease-botanical flex flex-col justify-between overflow-hidden text-left">
      {/* Expressive Accent Top Ribbon */}
      <div
        className="h-2 w-full"
        style={{
          background: `linear-gradient(90deg, ${accentColor} 0%, #F2B8C6 65%, #EFC3A4 100%)`,
        }}
        aria-hidden="true"
      />

      {/* Cover Image Banner (if provided) */}
      {project.coverImage && (
        <div className="h-36 w-full overflow-hidden bg-cream-200 border-b border-cream-300">
          <img
            src={project.coverImage}
            alt={project.name}
            className="w-full h-full object-cover transition-transform duration-300 ease-botanical group-hover:scale-[1.03]"
          />
        </div>
      )}

      {/* Header Row with Subtle Blossom Motif */}
      <div className="relative px-5 pt-4 flex items-center justify-between gap-2 bg-peach-cream-grad/35">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="w-3 h-3 rounded-full ring-2 ring-cream-50 flex-shrink-0"
            style={{ backgroundColor: accentColor }}
            aria-hidden="true"
          />
          <span className="text-[11px] font-mono font-bold text-forest-900/75 truncate">
            PRJ-{String(pId).slice(-4).toUpperCase()}
          </span>
        </div>

        <Badge variant={statusVariant} size="sm" className="capitalize">
          {project.status || 'active'}
        </Badge>
      </div>

      {/* Main Content */}
      <div className="relative p-5 pt-3.5 space-y-4 flex-1 flex flex-col justify-between">
        <SakuraCrest
          size={44}
          petalColor="#F2B8C6"
          strokeColor="#6B213B"
          coreColor="#EFC3A4"
          className="absolute bottom-2 right-3 opacity-10 pointer-events-none group-hover:opacity-25 transition-opacity"
        />

        <div className="space-y-1.5 relative z-10">
          <Link
            to={`/projects/${pId}`}
            className="text-lg font-display font-bold text-forest-900 hover:text-forest-700 transition-colors flex items-start justify-between gap-2 leading-snug"
          >
            <span className="truncate">{project.name}</span>
            <ArrowUpRight
              className="w-4 h-4 shrink-0 mt-1 text-sakura-700 group-hover:text-forest-900 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              aria-hidden="true"
            />
          </Link>
          <p className="text-xs text-ink-600 line-clamp-2 leading-relaxed">
            {project.description || 'No project brief provided.'}
          </p>
        </div>

        {/* Expressive Progress Track */}
        <div className="space-y-1.5 pt-1 relative z-10">
          <div className="flex items-center justify-between text-xs">
            <span className="text-forest-900/75 font-semibold">Completion</span>
            <span className="font-mono font-bold text-forest-900 tabular-nums">
              {progressPercent}%
            </span>
          </div>

          <div className="w-full h-2.5 bg-cream-200 border border-cream-300 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-forest-900 via-forest-700 to-sakura-400 rounded-full transition-[width] duration-300 ease-botanical"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Rich Cream-Sage Footer Strip */}
      <div className="px-5 py-3 border-t border-cream-300 bg-cream-200/70 flex items-center justify-between text-xs text-forest-900">
        <div className="flex items-center gap-1.5 font-semibold tabular-nums">
          <CheckCircle2 className="w-3.5 h-3.5 text-forest-700 stroke-[2.2]" aria-hidden="true" />
          <span>
            {project.completedCount || 0}/{project.taskCount || 0} tasks
          </span>
        </div>

        {members.length > 0 ? (
          <AvatarGroup users={members} max={3} size="xs" />
        ) : (
          <span className="text-[11px] font-medium text-ink-500">Unassigned</span>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;

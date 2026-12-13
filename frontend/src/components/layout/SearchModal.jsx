import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { Search, CheckSquare, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import Avatar from '../common/Avatar.jsx';

export const SearchModal = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { projects, tasks, members } = useApp();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredProjects = projects.filter((p) =>
    (p.name || '').toLowerCase().includes(query.toLowerCase())
  );

  const filteredTasks = tasks.filter((t) =>
    (t.title || '').toLowerCase().includes(query.toLowerCase())
  );

  const filteredMembers = members.filter((m) => {
    const name = m.name || m.user?.name || '';
    const email = m.email || m.user?.email || '';
    return (
      name.toLowerCase().includes(query.toLowerCase()) ||
      email.toLowerCase().includes(query.toLowerCase())
    );
  });

  const handleSelect = (url) => {
    navigate(url);
    onClose();
  };

  const searchContent = (
    <div className="fixed inset-0 z-[9999] overflow-y-auto overscroll-contain p-4 sm:p-6 md:p-20">
      <div
        className="fixed inset-0 bg-forest-950/35 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-xl bg-cream bg-washi-grain border-2 border-forest-900 rounded-3xl shadow-modal overflow-hidden">
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-cream-300 bg-peach-cream-grad/75">
          <Search className="w-4 h-4 text-forest-700 stroke-[2]" aria-hidden="true" />
          <input
            type="text"
            autoFocus
            placeholder="Search projects, tasks, or team members…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm text-charcoal placeholder:text-ink-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="text-[11px] font-mono font-bold px-2 py-0.5 bg-sakura-100 border border-sakura-300 rounded-md text-sakura-800 hover:bg-sakura-200 transition-colors"
          >
            Esc
          </button>
        </div>

        {/* Results Body */}
        <div className="max-h-96 overflow-y-auto p-3 space-y-4 text-left">
          {/* Projects */}
          {filteredProjects.length > 0 && (
            <div className="space-y-1">
              <span className="text-[11px] font-sans font-semibold text-ink-500 px-2 block">
                Projects ({filteredProjects.length})
              </span>
              {filteredProjects.map((p) => {
                const pId = p._id || p.id;
                return (
                  <button
                    key={pId}
                    type="button"
                    onClick={() => handleSelect(`/projects/${pId}`)}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-forest-50 cursor-pointer transition-colors group text-left"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: p.color || '#163D32' }}
                        aria-hidden="true"
                      />
                      <span className="text-xs font-medium text-charcoal">
                        {p.name}
                      </span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-forest-700 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          )}

          {/* Tasks */}
          {filteredTasks.length > 0 && (
            <div className="space-y-1">
              <span className="text-[11px] font-sans font-semibold text-ink-500 px-2 block">
                Tasks ({filteredTasks.length})
              </span>
              {filteredTasks.slice(0, 5).map((t) => {
                const tId = t._id || t.id;
                const projectId = t.projectId?._id || t.projectId || t.project?._id || t.project;
                return (
                  <button
                    key={tId}
                    type="button"
                    onClick={() => handleSelect(projectId ? `/board?project=${projectId}` : '/board')}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-forest-50 cursor-pointer transition-colors group text-left"
                  >
                    <div className="flex items-center gap-2.5 truncate max-w-xs sm:max-w-sm">
                      <CheckSquare className="w-3.5 h-3.5 text-forest-700 shrink-0 stroke-[2]" aria-hidden="true" />
                      <span className="text-xs font-medium text-charcoal truncate">
                        {t.title}
                      </span>
                    </div>
                    <span className="text-[11px] font-medium capitalize px-2 py-0.5 rounded-md bg-sakura-50 text-sakura-700 shrink-0">
                      {t.priority}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Team Members */}
          {filteredMembers.length > 0 && (
            <div className="space-y-1">
              <span className="text-[11px] font-sans font-semibold text-ink-500 px-2 block">
                Team Members ({filteredMembers.length})
              </span>
              {filteredMembers.map((m) => {
                const mId = m._id || m.id || m.user?._id;
                const mName = m.name || m.user?.name || 'Member';
                const mEmail = m.email || m.user?.email || '';
                const mAvatar = m.avatar || m.user?.avatarUrl || m.user?.avatar;
                const mRole = m.roleTitle || m.role || 'Member';
                return (
                  <button
                    key={mId}
                    type="button"
                    onClick={() => handleSelect('/members')}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-forest-50 cursor-pointer transition-colors group text-left"
                  >
                    <div className="flex items-center gap-2.5">
                      <Avatar src={mAvatar} name={mName} size="xs" />
                      <div>
                        <p className="text-xs font-medium text-charcoal">{mName}</p>
                        <p className="text-[11px] text-ink-500">{mEmail}</p>
                      </div>
                    </div>
                    <span className="text-[11px] capitalize text-ink-500">
                      {mRole.replace('_', ' ')}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Zero results */}
          {filteredProjects.length === 0 &&
            filteredTasks.length === 0 &&
            filteredMembers.length === 0 && (
              <div className="text-center py-8 text-ink-500 text-xs">
                No matching records for &quot;{query}&quot;.
              </div>
            )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2.5 bg-cream-200/80 border-t border-cream-300 flex items-center justify-between text-[11px] text-forest-900/75">
          <span>Press Ctrl+K anywhere to search</span>
          <span className="font-semibold text-forest-900">TeamFlow Search</span>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined'
    ? createPortal(searchContent, document.body)
    : searchContent;
};

export default SearchModal;

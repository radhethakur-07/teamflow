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
    <div className="fixed inset-0 z-[9999] overflow-y-auto p-4 sm:p-6 md:p-20">
      <div
        className="fixed inset-0 bg-ink/75"
        onClick={onClose}
      />

      <div className="relative mx-auto max-w-xl bg-white border-2 border-ink rounded-3xl shadow-clay-xl overflow-hidden">
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b-2 border-ink bg-ochre-100">
          <Search className="w-5 h-5 text-ink stroke-[2.5]" />
          <input
            type="text"
            autoFocus
            placeholder="Search projects, tasks, or team members..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm font-bold text-ink placeholder:text-ink-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="text-[11px] font-mono font-bold px-2.5 py-1 bg-white border-2 border-ink rounded-xl text-ink hover:bg-signal shadow-clay-xs active:shadow-clay-pressed"
          >
            ESC
          </button>
        </div>

        {/* Results Body */}
        <div className="max-h-96 overflow-y-auto p-4 space-y-5 text-left">
          {/* Projects */}
          {filteredProjects.length > 0 && (
            <div className="space-y-1.5">
              <span className="text-[10px] font-mono uppercase font-bold text-ink-500 tracking-wider block">
                Projects ({filteredProjects.length})
              </span>
              {filteredProjects.map((p) => {
                const pId = p._id || p.id;
                return (
                  <div
                    key={pId}
                    onClick={() => handleSelect(`/projects/${pId}`)}
                    className="flex items-center justify-between px-3 py-2 rounded-xl border-2 border-transparent hover:border-ink hover:bg-ochre-100 cursor-pointer transition-colors group"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-3 h-3 rounded-sm border border-ink"
                        style={{ backgroundColor: p.color || '#FF521B' }}
                      />
                      <span className="text-xs font-heading font-bold text-ink">
                        {p.name}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-ink opacity-0 group-hover:opacity-100 stroke-[2.5]" />
                  </div>
                );
              })}
            </div>
          )}

          {/* Tasks */}
          {filteredTasks.length > 0 && (
            <div className="space-y-1.5">
              <span className="text-[10px] font-mono uppercase font-bold text-ink-500 tracking-wider block">
                Tasks ({filteredTasks.length})
              </span>
              {filteredTasks.slice(0, 5).map((t) => {
                const tId = t._id || t.id;
                const projectId = t.projectId?._id || t.projectId || t.project?._id || t.project;
                return (
                  <div
                    key={tId}
                    onClick={() => handleSelect(projectId ? `/board?project=${projectId}` : '/board')}
                    className="flex items-center justify-between px-3 py-2 rounded-xl border-2 border-transparent hover:border-ink hover:bg-forest-50 cursor-pointer transition-colors group"
                  >
                    <div className="flex items-center gap-2.5 truncate max-w-xs sm:max-w-sm">
                      <CheckSquare className="w-3.5 h-3.5 text-forest-500 shrink-0 stroke-[2.5]" />
                      <span className="text-xs font-bold text-ink truncate">
                        {t.title}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-lg border border-ink bg-paper-100 text-ink shrink-0">
                      {t.priority}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Team Members */}
          {filteredMembers.length > 0 && (
            <div className="space-y-1.5">
              <span className="text-[10px] font-mono uppercase font-bold text-ink-500 tracking-wider block">
                Team Roster ({filteredMembers.length})
              </span>
              {filteredMembers.map((m) => {
                const mId = m._id || m.id || m.user?._id;
                const mName = m.name || m.user?.name || 'Member';
                const mEmail = m.email || m.user?.email || '';
                const mAvatar = m.avatar || m.user?.avatarUrl || m.user?.avatar;
                const mRole = m.roleTitle || m.role || 'Member';
                return (
                  <div
                    key={mId}
                    onClick={() => handleSelect('/members')}
                    className="flex items-center justify-between px-3 py-2 rounded-xl border-2 border-transparent hover:border-ink hover:bg-cobalt-50 cursor-pointer transition-colors group"
                  >
                    <div className="flex items-center gap-2.5">
                      <Avatar src={mAvatar} name={mName} size="xs" />
                      <div>
                        <p className="text-xs font-bold text-ink">{mName}</p>
                        <p className="text-[11px] font-mono text-ink-500">{mEmail}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase text-ink-600">
                      {mRole.replace('_', ' ')}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Zero results */}
          {filteredProjects.length === 0 &&
            filteredTasks.length === 0 &&
            filteredMembers.length === 0 && (
              <div className="text-center py-8 text-ink-500 font-mono text-xs border-2 border-dashed border-ink rounded-2xl p-4">
                No matching records for &quot;{query}&quot;.
              </div>
            )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2.5 bg-paper-100 border-t-2 border-ink flex items-center justify-between text-[11px] font-mono text-ink-600">
          <span>CMD+K / CTRL+K QUICK INDEX</span>
          <span className="font-bold text-ink">TEAMFLOW SEARCH</span>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined'
    ? createPortal(searchContent, document.body)
    : searchContent;
};

export default SearchModal;

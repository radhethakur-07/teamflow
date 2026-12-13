import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderKanban,
  Kanban,
  CheckSquare,
  Users,
  Calendar,
  Bell,
  Settings,
  Activity,
  Plus,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Check,
  MessageSquare,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import { useSocket } from '../../context/SocketContext.jsx';
import Avatar from '../common/Avatar.jsx';
import Modal from '../common/Modal.jsx';
import Input from '../common/Input.jsx';
import Button from '../common/Button.jsx';
import { BrandEmblem } from '../common/BrandEmblem.jsx';
import { cn } from '../../utils/cn.js';

export const Sidebar = ({ isCollapsed, onToggleCollapse, isMobileOpen, onCloseMobile }) => {
  const { workspace, workspaces, switchWorkspace, createWorkspace, projects, currentUser, notifications } = useApp();
  const { unreadCounts } = useSocket();
  const unreadNotifs = notifications.filter((n) => !n.read).length;
  const unreadMsgs = unreadCounts?.totalUnread || 0;

  const [isWorkspaceMenuOpen, setIsWorkspaceMenuOpen] = useState(false);
  const [isCreateWsOpen, setIsCreateWsOpen] = useState(false);
  const [newWsName, setNewWsName] = useState('');
  const [newWsDesc, setNewWsDesc] = useState('');
  const [isCreatingWs, setIsCreatingWs] = useState(false);

  const navLinks = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/projects', label: 'Projects', icon: FolderKanban },
    { to: '/board', label: 'Kanban Board', icon: Kanban },
    { to: '/chat', label: 'Team Chat', icon: MessageSquare, badge: unreadMsgs > 0 ? unreadMsgs : null },
    { to: '/my-tasks', label: 'My Tasks', icon: CheckSquare },
    { to: '/members', label: 'Team Members', icon: Users },
    { to: '/calendar', label: 'Calendar', icon: Calendar },
    { to: '/notifications', label: 'Notifications', icon: Bell, badge: unreadNotifs > 0 ? unreadNotifs : null },
    { to: '/settings/workspace', label: 'Settings', icon: Settings },
  ];

  const handleCreateWorkspace = async (e) => {
    e.preventDefault();
    if (!newWsName.trim()) return;

    setIsCreatingWs(true);
    try {
      await createWorkspace({
        name: newWsName.trim(),
        description: newWsDesc.trim(),
      });
      setNewWsName('');
      setNewWsDesc('');
      setIsCreateWsOpen(false);
      setIsWorkspaceMenuOpen(false);
    } catch {
      // Error surfaced via toast context
    } finally {
      setIsCreatingWs(false);
    }
  };

  const currentWsId = workspace?._id || workspace?.id;

  const sidebarContent = (
    <div className="h-full flex flex-col justify-between bg-stone-100 border-r border-stone-300 text-ink select-none overflow-y-auto">
      <div className="space-y-4">
        {/* Stepped Workspace Identity Header */}
        <div className="p-3.5 border-b border-stone-300 bg-stone-200/70 relative">
          <div className="flex items-center justify-between gap-1.5">
            <button
              type="button"
              onClick={() => setIsWorkspaceMenuOpen(!isWorkspaceMenuOpen)}
              className="flex items-center gap-3 overflow-hidden focus-visible:outline-none hover:bg-stone-200 rounded-[8px] p-1 transition-colors text-left w-full"
              aria-expanded={isWorkspaceMenuOpen}
              aria-label="Switch workspace"
            >
              <BrandEmblem size={40} />
              {!isCollapsed && (
                <div className="overflow-hidden flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <h2 className="font-display text-sm font-bold text-ink truncate leading-tight">
                      {workspace?.name || 'TeamFlow Studio'}
                    </h2>
                    <ChevronDown className="w-3.5 h-3.5 text-ink-500 shrink-0" aria-hidden="true" />
                  </div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-petrol font-medium truncate mt-0.5">
                    {workspace?.plan || 'starter'} plan
                  </p>
                </div>
              )}
            </button>

            <button
              type="button"
              onClick={onToggleCollapse}
              className="hidden md:flex text-ink-500 hover:text-ink hover:bg-stone-300/70 rounded-[6px] p-1.5 transition-colors shrink-0"
              aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {isCollapsed ? (
                <ChevronRight className="w-4 h-4 stroke-[2]" aria-hidden="true" />
              ) : (
                <ChevronLeft className="w-4 h-4 stroke-[2]" aria-hidden="true" />
              )}
            </button>
          </div>

          {isWorkspaceMenuOpen && !isCollapsed && (
            <div className="absolute top-full left-2 right-2 mt-2 bg-stone-50 text-ink border border-stone-400 rounded-[10px] shadow-elevated p-2 z-50 text-left">
              <div className="text-[10.5px] font-mono font-medium uppercase tracking-[0.1em] text-ink-500 px-2.5 py-1 mb-1">
                Workspaces
              </div>
              <div className="max-h-48 overflow-y-auto space-y-0.5">
                {workspaces.map((wsItem) => {
                  const ws = wsItem.workspace || wsItem;
                  const id = ws._id || ws.id;
                  const isCurrent = id === currentWsId;

                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        switchWorkspace(id);
                        setIsWorkspaceMenuOpen(false);
                      }}
                      className={cn(
                        'w-full flex items-center justify-between px-2.5 py-2 rounded-[6px] text-xs font-medium transition-colors text-left',
                        isCurrent
                          ? 'bg-ink text-bone font-semibold'
                          : 'text-ink-700 hover:bg-stone-200'
                      )}
                    >
                      <span className="truncate">{ws.name}</span>
                      {isCurrent && <Check className="w-3.5 h-3.5 stroke-[2.25] text-petrol-200" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-stone-300 mt-1.5 pt-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setIsWorkspaceMenuOpen(false);
                    setIsCreateWsOpen(true);
                  }}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-[6px] text-xs font-semibold text-vermilion hover:bg-vermilion-50 transition-colors text-left"
                >
                  <Plus className="w-3.5 h-3.5 stroke-[2.25]" aria-hidden="true" />
                  <span>New Workspace</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Links */}
        <nav className="px-2.5 space-y-0.5" aria-label="Primary navigation">
          {navLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onCloseMobile}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-2.5 px-3 py-2.5 rounded-[8px] text-xs font-semibold transition-colors duration-150 ease-studio',
                    isActive
                      ? 'bg-ink text-bone shadow-xs'
                      : 'text-ink-700 hover:bg-stone-200 hover:text-ink'
                  )
                }
                title={isCollapsed ? item.label : undefined}
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={cn(
                        'w-4 h-4 flex-shrink-0 stroke-[1.9]',
                        isActive ? 'text-bone' : 'text-ink-600'
                      )}
                      aria-hidden="true"
                    />
                    {!isCollapsed && <span className="truncate">{item.label}</span>}
                    {!isCollapsed && item.badge ? (
                      <span
                        className={cn(
                          'ml-auto text-[10.5px] px-1.5 py-0.5 rounded-[6px] font-mono font-semibold tabular-nums',
                          isActive
                            ? 'bg-vermilion text-bone'
                            : 'bg-vermilion-100 text-vermilion-700 border border-vermilion/25'
                        )}
                      >
                        {item.badge}
                      </span>
                    ) : null}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Pinned Projects Section */}
        {!isCollapsed && (
          <div className="px-3 space-y-2 pt-3 text-left border-t border-stone-300 mx-2">
            <div className="flex items-center justify-between text-[11px] font-mono font-medium uppercase tracking-[0.1em] text-ink-500">
              <span>Projects</span>
              <Link
                to="/projects"
                onClick={onCloseMobile}
                className="text-ink-600 hover:text-vermilion hover:bg-stone-200 rounded-[6px] p-1 transition-colors"
                aria-label="Manage or create projects"
                title="Add Project"
              >
                <Plus className="w-3.5 h-3.5 stroke-[2.2]" aria-hidden="true" />
              </Link>
            </div>

            <div className="space-y-0.5">
              {projects.slice(0, 5).map((p) => {
                const pId = p._id || p.id;
                return (
                  <NavLink
                    key={pId}
                    to={`/projects/${pId}`}
                    onClick={onCloseMobile}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-2.5 px-2.5 py-2 rounded-[6px] text-xs transition-colors truncate',
                        isActive
                          ? 'bg-stone-200 text-ink font-semibold'
                          : 'text-ink-700 hover:text-ink hover:bg-stone-200/70'
                      )
                    }
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-[3px] flex-shrink-0"
                      style={{ backgroundColor: p.color || '#0F4C5C' }}
                      aria-hidden="true"
                    />
                    <span className="truncate">{p.name}</span>
                  </NavLink>
                );
              })}

              {projects.length === 0 && (
                <p className="text-[11px] text-ink-500 px-2 py-1">
                  No projects created yet
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Footer Section */}
      <div className="p-3 border-t border-stone-300 space-y-2 bg-stone-200/70">
        <Link
          to="/status"
          onClick={onCloseMobile}
          className={cn(
            'flex items-center gap-2 px-2.5 py-2 rounded-[6px] hover:bg-stone-300/60 text-xs font-medium text-ink-700 hover:text-ink transition-colors',
            isCollapsed && 'justify-center'
          )}
          title="System Health"
        >
          <Activity className="w-3.5 h-3.5 text-petrol flex-shrink-0 stroke-[2]" aria-hidden="true" />
          {!isCollapsed && <span>System Health</span>}
        </Link>

        <Link
          to="/settings/profile"
          onClick={onCloseMobile}
          className={cn(
            'flex items-center gap-2.5 p-2 bg-stone-50 border border-stone-300 hover:border-ink-500 rounded-[8px] transition-colors',
            isCollapsed && 'justify-center p-1.5'
          )}
        >
          <Avatar
            src={currentUser?.avatarUrl || currentUser?.avatar}
            name={currentUser?.name || 'Member'}
            size="sm"
            status="online"
          />
          {!isCollapsed && (
            <div className="text-left overflow-hidden min-w-0">
              <p className="text-xs font-sans font-semibold text-ink truncate">
                {currentUser?.name || 'Member'}
              </p>
              <p className="text-[11px] text-ink-500 truncate">
                {currentUser?.email}
              </p>
            </div>
          )}
        </Link>
      </div>

      {/* Create Workspace Modal */}
      <Modal
        isOpen={isCreateWsOpen}
        onClose={() => setIsCreateWsOpen(false)}
        title="Create New Workspace"
        description="Set up a dedicated workspace for your team or studio group."
        maxWidth="sm"
      >
        <form onSubmit={handleCreateWorkspace} className="space-y-4 text-left">
          <Input
            label="Workspace Name"
            placeholder="e.g. Core Product Studio…"
            value={newWsName}
            onChange={(e) => setNewWsName(e.target.value)}
            required
            autoFocus
          />

          <Input
            label="Description (Optional)"
            placeholder="e.g. Design, engineering, and sprint tracking…"
            value={newWsDesc}
            onChange={(e) => setNewWsDesc(e.target.value)}
          />

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setIsCreateWsOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              isLoading={isCreatingWs}
            >
              Create Workspace
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );

  return (
    <>
      <aside
        className={cn(
          'hidden md:block h-screen sticky top-0 transition-[width] duration-200 ease-studio z-30 shrink-0',
          isCollapsed ? 'w-16' : 'w-64'
        )}
      >
        {sidebarContent}
      </aside>

      {isMobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-ink/45 backdrop-blur-[2px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative w-64 max-w-xs flex-1 h-full shadow-modal">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;

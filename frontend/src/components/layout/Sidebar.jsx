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
import { BrandMark } from '../common/BotanicalMotifs.jsx';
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
    } catch (err) {
      // Handled in context
    } finally {
      setIsCreatingWs(false);
    }
  };

  const currentWsId = workspace?._id || workspace?.id;

  const sidebarContent = (
    <div className="h-full flex flex-col justify-between bg-forest-emerald-grad pattern-seigaiha-dark border-r-2 border-forest-950 text-cream select-none overflow-y-auto sidebar-scroll">
      {/* Top Section */}
      <div className="space-y-4">
        {/* Workspace Brand / Switcher Header */}
        <div className="p-3.5 border-b border-sakura-200/15 bg-forest-950/35 relative">
          <div className="flex items-center justify-between gap-1.5">
            <button
              type="button"
              onClick={() => setIsWorkspaceMenuOpen(!isWorkspaceMenuOpen)}
              className="flex items-center gap-2.5 overflow-hidden focus-visible:outline-none hover:bg-forest-800/75 rounded-xl p-1.5 transition-colors text-left w-full"
              aria-expanded={isWorkspaceMenuOpen}
              aria-label="Switch workspace"
            >
              <BrandMark size={34} variant="sakura" />
              {!isCollapsed && (
                <div className="overflow-hidden flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <h2 className="font-display text-sm font-bold text-cream truncate leading-tight">
                      {workspace?.name || 'TeamFlow Workspace'}
                    </h2>
                    <ChevronDown className="w-3.5 h-3.5 text-sakura-200 shrink-0" aria-hidden="true" />
                  </div>
                  <p className="font-editorial italic text-sm text-sakura-200 truncate capitalize leading-none mt-0.5">
                    {workspace?.plan || 'starter'} sanctuary
                  </p>
                </div>
              )}
            </button>

            {/* Desktop Collapse Toggle */}
            <button
              type="button"
              onClick={onToggleCollapse}
              className="hidden md:flex text-sakura-200/80 hover:text-cream hover:bg-forest-800 rounded-lg p-1.5 transition-colors shrink-0"
              aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {isCollapsed ? (
                <ChevronRight className="w-4 h-4 stroke-[2]" aria-hidden="true" />
              ) : (
                <ChevronLeft className="w-4 h-4 stroke-[2]" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Workspace Switcher Dropdown */}
          {isWorkspaceMenuOpen && !isCollapsed && (
            <div className="absolute top-full left-2 right-2 mt-2 bg-cream-50 text-charcoal border-2 border-forest-900 rounded-2xl shadow-postal-sm p-2 z-50 text-left">
              <div className="text-[11px] font-sans font-bold text-forest-900/70 px-2.5 py-1 mb-1">
                Switch workspace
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
                        'w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-medium transition-colors text-left',
                        isCurrent
                          ? 'bg-sakura-100 text-forest-900 font-bold border border-sakura-300'
                          : 'text-charcoal hover:bg-cream-200'
                      )}
                    >
                      <span className="truncate">{ws.name}</span>
                      {isCurrent && <Check className="w-3.5 h-3.5 stroke-[2.25] text-forest-900" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-cream-300 mt-1.5 pt-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setIsWorkspaceMenuOpen(false);
                    setIsCreateWsOpen(true);
                  }}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs font-bold text-forest-900 hover:bg-peach-100 transition-colors text-left"
                >
                  <Plus className="w-3.5 h-3.5 stroke-[2.25]" aria-hidden="true" />
                  <span>New Workspace</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Main Nav Links */}
        <nav className="px-2.5 space-y-1" aria-label="Primary navigation">
          {navLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onCloseMobile}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-medium transition-[background-color,color,box-shadow,transform] duration-150 ease-botanical',
                    isActive
                      ? 'bg-sakura-peach-grad text-forest-900 font-bold shadow-soft'
                      : 'text-cream/90 hover:bg-forest-800/80 hover:text-sakura-100'
                  )
                }
                title={isCollapsed ? item.label : undefined}
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={cn(
                        'w-4 h-4 flex-shrink-0 stroke-[1.9]',
                        isActive ? 'text-forest-900' : 'text-sakura-200/85'
                      )}
                      aria-hidden="true"
                    />
                    {!isCollapsed && <span className="truncate">{item.label}</span>}
                    {!isCollapsed && item.badge ? (
                      <span
                        className={cn(
                          'ml-auto text-[11px] px-2 py-0.5 rounded-full font-mono font-bold tabular-nums',
                          isActive
                            ? 'bg-forest-900 text-sakura-200'
                            : 'bg-sakura-200 text-forest-900'
                        )}
                      >
                        {item.badge}
                      </span>
                    ) : !isCollapsed && isActive ? (
                      <span
                        className="ml-auto w-2 h-2 rounded-full bg-forest-900 shrink-0"
                        aria-hidden="true"
                      />
                    ) : null}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Pinned Projects Section */}
        {!isCollapsed && (
          <div className="px-3 space-y-2 pt-3 text-left border-t border-sakura-200/15 mx-2">
            <div className="flex items-center justify-between text-[11px] font-sans font-bold tracking-wide text-sakura-200/90">
              <span>Projects</span>
              <Link
                to="/projects"
                onClick={onCloseMobile}
                className="text-sakura-200 hover:text-cream hover:bg-forest-800 rounded-md p-1 transition-colors"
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
                        'flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs transition-colors truncate',
                        isActive
                          ? 'bg-forest-800/90 text-sakura-200 font-semibold border border-sakura-200/25'
                          : 'text-cream/85 hover:text-cream hover:bg-forest-800/60'
                      )
                    }
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0 ring-1 ring-cream/30"
                      style={{ backgroundColor: p.color || '#F2B8C6' }}
                      aria-hidden="true"
                    />
                    <span className="truncate">{p.name}</span>
                  </NavLink>
                );
              })}

              {projects.length === 0 && (
                <p className="text-[11px] text-forest-200/80 px-2 py-1">
                  No projects yet
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Footer Section */}
      <div className="p-3 border-t border-sakura-200/15 space-y-2 bg-forest-950/35">
        <Link
          to="/status"
          onClick={onCloseMobile}
          className={cn(
            'flex items-center gap-2 px-2.5 py-2 rounded-xl hover:bg-forest-800/80 text-xs font-medium text-cream/90 hover:text-sakura-200 transition-colors',
            isCollapsed && 'justify-center'
          )}
          title="System Status"
        >
          <Activity className="w-3.5 h-3.5 text-sakura-200 flex-shrink-0 stroke-[2]" aria-hidden="true" />
          {!isCollapsed && <span>System Status</span>}
        </Link>

        {/* User Card */}
        <Link
          to="/settings/profile"
          onClick={onCloseMobile}
          className={cn(
            'flex items-center gap-2.5 p-2.5 bg-forest-900/75 border border-sakura-200/25 rounded-2xl hover:border-sakura-200/60 hover:bg-forest-800/90 transition-colors',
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
              <p className="text-xs font-sans font-bold text-cream truncate">
                {currentUser?.name || 'Member'}
              </p>
              <p className="text-[11px] text-peach-200/90 truncate">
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
        description="Set up a dedicated workspace for your team or initiative."
        maxWidth="sm"
      >
        <form onSubmit={handleCreateWorkspace} className="space-y-4 text-left">
          <Input
            label="Workspace Name"
            placeholder="e.g. Botanical Engineering…"
            value={newWsName}
            onChange={(e) => setNewWsName(e.target.value)}
            required
            autoFocus
          />

          <Input
            label="Description (Optional)"
            placeholder="e.g. Core design and platform delivery…"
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
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          'hidden md:block h-screen sticky top-0 transition-[width] duration-200 ease-botanical z-30 shrink-0',
          isCollapsed ? 'w-16' : 'w-64'
        )}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {isMobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-forest-950/45 backdrop-blur-[2px]"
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

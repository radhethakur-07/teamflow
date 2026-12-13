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
    <div className="h-full flex flex-col justify-between bg-paper-100/75 border-r border-paper-200 select-none overflow-y-auto">
      {/* Top Section */}
      <div className="space-y-4">
        {/* Workspace Brand / Switcher Header */}
        <div className="p-3 border-b border-paper-200 bg-white/80 relative">
          <div className="flex items-center justify-between gap-1.5">
            <button
              type="button"
              onClick={() => setIsWorkspaceMenuOpen(!isWorkspaceMenuOpen)}
              className="flex items-center gap-2.5 overflow-hidden focus-visible:outline-none hover:bg-paper-100 rounded-lg p-1.5 transition-colors text-left w-full"
            >
              <div className="w-8 h-8 bg-signal rounded-lg text-white flex items-center justify-center font-heading font-bold text-sm flex-shrink-0 shadow-xs">
                TF
              </div>
              {!isCollapsed && (
                <div className="overflow-hidden flex-1">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xs font-heading font-bold text-ink truncate">
                      {workspace?.name || 'TeamFlow Workspace'}
                    </h2>
                    <ChevronDown className="w-3.5 h-3.5 text-ink-500 shrink-0 ml-1" />
                  </div>
                  <p className="text-[11px] text-ink-500 truncate capitalize">
                    {workspace?.plan || 'starter'} plan
                  </p>
                </div>
              )}
            </button>

            {/* Desktop Collapse Toggle */}
            <button
              type="button"
              onClick={onToggleCollapse}
              className="hidden md:flex text-ink-500 hover:text-ink hover:bg-paper-100 rounded-lg p-1.5 transition-colors shrink-0"
              aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {isCollapsed ? (
                <ChevronRight className="w-4 h-4 stroke-[2]" />
              ) : (
                <ChevronLeft className="w-4 h-4 stroke-[2]" />
              )}
            </button>
          </div>

          {/* Workspace Switcher Dropdown */}
          {isWorkspaceMenuOpen && !isCollapsed && (
            <div className="absolute top-full left-2 right-2 mt-1.5 bg-white border border-paper-200 rounded-xl shadow-elevated p-2 z-50 text-left">
              <div className="text-[11px] font-heading font-semibold text-ink-500 px-2 py-1 mb-1">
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
                        'w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium transition-colors text-left',
                        isCurrent
                          ? 'bg-signal-50 text-signal-700 font-semibold'
                          : 'text-ink hover:bg-paper-100'
                      )}
                    >
                      <span className="truncate">{ws.name}</span>
                      {isCurrent && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-paper-200 mt-1.5 pt-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setIsWorkspaceMenuOpen(false);
                    setIsCreateWsOpen(true);
                  }}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-medium text-signal hover:bg-signal-50 transition-colors text-left"
                >
                  <Plus className="w-3.5 h-3.5 stroke-[2.25]" />
                  <span>New Workspace</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Main Nav Links */}
        <nav className="px-2.5 space-y-0.5">
          {navLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onCloseMobile}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-150',
                    isActive
                      ? 'bg-white text-signal font-semibold shadow-xs border border-paper-200'
                      : 'text-ink-600 border border-transparent hover:bg-white/70 hover:text-ink'
                  )
                }
                title={isCollapsed ? item.label : undefined}
              >
                <Icon className="w-4 h-4 flex-shrink-0 stroke-[1.85]" />
                {!isCollapsed && <span className="truncate">{item.label}</span>}
                {!isCollapsed && item.badge && (
                  <span className="ml-auto text-[11px] px-1.5 py-0.5 rounded-full font-mono font-semibold tabular-nums bg-signal-50 text-signal-700">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Pinned Projects Section */}
        {!isCollapsed && (
          <div className="px-3 space-y-2 pt-3 text-left border-t border-paper-200 mx-2">
            <div className="flex items-center justify-between text-[11px] font-heading font-semibold text-ink-500">
              <span>Projects</span>
              <Link
                to="/projects"
                onClick={onCloseMobile}
                className="text-ink-500 hover:text-signal hover:bg-white rounded p-0.5 transition-colors"
                title="Add Project"
              >
                <Plus className="w-3.5 h-3.5 stroke-[2]" />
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
                        'flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs transition-colors truncate',
                        isActive
                          ? 'bg-white text-ink font-semibold shadow-xs border border-paper-200'
                          : 'text-ink-600 hover:text-ink hover:bg-white/60'
                      )
                    }
                  >
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ backgroundColor: p.color || '#CA4D2B' }}
                    />
                    <span className="truncate">{p.name}</span>
                  </NavLink>
                );
              })}

              {projects.length === 0 && (
                <p className="text-[11px] text-ink-400 px-2 py-1">
                  No projects yet
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Footer Section */}
      <div className="p-3 border-t border-paper-200 space-y-2">
        <Link
          to="/status"
          onClick={onCloseMobile}
          className={cn(
            'flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-white text-xs font-medium text-ink-600 hover:text-ink transition-colors',
            isCollapsed && 'justify-center'
          )}
          title="System Status"
        >
          <Activity className="w-3.5 h-3.5 text-forest-500 flex-shrink-0 stroke-[2]" />
          {!isCollapsed && <span>System Status</span>}
        </Link>

        {/* User Card */}
        <Link
          to="/settings/profile"
          onClick={onCloseMobile}
          className={cn(
            'flex items-center gap-2.5 p-2 bg-white border border-paper-200 rounded-xl shadow-xs hover:border-paper-300 transition-colors',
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
            <div className="text-left overflow-hidden">
              <p className="text-xs font-heading font-semibold text-ink truncate">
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
        description="Set up a workspace for your company or project team."
        maxWidth="sm"
      >
        <form onSubmit={handleCreateWorkspace} className="space-y-4 text-left">
          <Input
            label="Workspace Name"
            placeholder="e.g. Acme Studio"
            value={newWsName}
            onChange={(e) => setNewWsName(e.target.value)}
            required
            autoFocus
          />

          <Input
            label="Description (Optional)"
            placeholder="e.g. Engineering & Product hub"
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
          'hidden md:block h-screen sticky top-0 transition-all duration-150 z-30 shrink-0',
          isCollapsed ? 'w-16' : 'w-64'
        )}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {isMobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-ink/40"
            onClick={onCloseMobile}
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

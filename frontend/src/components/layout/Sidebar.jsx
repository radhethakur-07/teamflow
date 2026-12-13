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
    <div className="h-full flex flex-col justify-between bg-paper-100 border-r-2 border-ink select-none overflow-y-auto">
      {/* Top Section */}
      <div className="space-y-5">
        {/* Workspace Brand / Switcher Header */}
        <div className="p-3 border-b-2 border-ink bg-white relative">
          <div className="flex items-center justify-between gap-1.5">
            <button
              type="button"
              onClick={() => setIsWorkspaceMenuOpen(!isWorkspaceMenuOpen)}
              className="flex items-center gap-2.5 overflow-hidden focus-visible:outline-none hover:bg-ochre-50 rounded-xl p-1.5 transition-colors text-left w-full border-2 border-transparent hover:border-ink"
            >
              <div className="w-8 h-8 bg-signal border-2 border-ink rounded-xl shadow-clay-xs -rotate-2 text-ink flex items-center justify-center font-display text-sm flex-shrink-0">
                TF
              </div>
              {!isCollapsed && (
                <div className="overflow-hidden flex-1">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xs font-heading font-extrabold uppercase text-ink truncate tracking-tight">
                      {workspace?.name || 'TeamFlow Workspace'}
                    </h2>
                    <ChevronDown className="w-3.5 h-3.5 text-ink shrink-0 ml-1 stroke-[2.5]" />
                  </div>
                  <p className="text-[10px] font-mono text-ink-500 truncate uppercase font-bold">
                    {workspace?.plan || 'starter'} plan
                  </p>
                </div>
              )}
            </button>

            {/* Desktop Collapse Toggle */}
            <button
              type="button"
              onClick={onToggleCollapse}
              className="hidden md:flex text-ink bg-white hover:bg-ochre-400 border-2 border-ink rounded-xl shadow-clay-xs p-1 transition-colors shrink-0"
              aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {isCollapsed ? (
                <ChevronRight className="w-4 h-4 stroke-[2.5]" />
              ) : (
                <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
              )}
            </button>
          </div>

          {/* Workspace Switcher Dropdown */}
          {isWorkspaceMenuOpen && !isCollapsed && (
            <div className="absolute top-full left-2 right-2 mt-2 bg-white border-2 border-ink rounded-2xl shadow-clay-md p-2 z-50 text-left">
              <div className="text-[10px] font-mono uppercase font-bold text-ink-500 px-2 py-1 border-b border-ink/20 mb-1">
                Workspaces
              </div>
              <div className="max-h-48 overflow-y-auto space-y-1">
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
                        'w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-bold transition-colors text-left border',
                        isCurrent
                          ? 'bg-ochre-400 text-ink border-ink shadow-clay-xs'
                          : 'text-ink border-transparent hover:bg-paper-100 hover:border-ink'
                      )}
                    >
                      <span className="truncate">{ws.name}</span>
                      {isCurrent && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </button>
                  );
                })}
              </div>

              <div className="border-t-2 border-ink mt-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsWorkspaceMenuOpen(false);
                    setIsCreateWsOpen(true);
                  }}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs font-heading font-bold uppercase text-ink bg-ochre-400 hover:bg-ochre-500 border-2 border-ink shadow-clay-xs transition-colors text-left"
                >
                  <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>New Workspace</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Main Nav Links */}
        <nav className="px-2.5 space-y-1">
          {navLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onCloseMobile}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-heading font-bold uppercase tracking-wide border-2 transition-all duration-100',
                    isActive
                      ? 'bg-signal text-ink border-ink shadow-clay-signal'
                      : 'text-ink-700 border-transparent hover:bg-white hover:text-ink hover:border-ink hover:shadow-clay-xs'
                  )
                }
                title={isCollapsed ? item.label : undefined}
              >
                <Icon className="w-4 h-4 flex-shrink-0 stroke-[2.25]" />
                {!isCollapsed && <span className="truncate">{item.label}</span>}
                {!isCollapsed && item.badge && (
                  <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded-md font-mono font-bold tabular-nums bg-ink text-white border border-ink">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Pinned Projects Section */}
        {!isCollapsed && (
          <div className="px-3 space-y-2 pt-2 text-left border-t-2 border-ink mx-2">
            <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider font-bold text-ink-500 pt-2">
              <span>Projects</span>
              <Link
                to="/projects"
                onClick={onCloseMobile}
                className="text-ink hover:bg-ochre-400 border-2 border-ink rounded-lg bg-white p-0.5 shadow-clay-xs transition-colors"
                title="Add Project"
              >
                <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
              </Link>
            </div>

            <div className="space-y-1">
              {projects.slice(0, 5).map((p) => {
                const pId = p._id || p.id;
                return (
                  <NavLink
                    key={pId}
                    to={`/projects/${pId}`}
                    onClick={onCloseMobile}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-colors truncate border',
                        isActive
                          ? 'bg-white text-ink font-bold border-ink shadow-clay-xs'
                          : 'text-ink-700 border-transparent hover:text-ink hover:bg-white/80 hover:border-ink'
                      )
                    }
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-sm border border-ink flex-shrink-0"
                      style={{ backgroundColor: p.color || '#FF521B' }}
                    />
                    <span className="truncate">{p.name}</span>
                  </NavLink>
                );
              })}

              {projects.length === 0 && (
                <p className="text-[11px] font-mono text-ink-500 px-2 py-1">
                  No projects created
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Footer Section */}
      <div className="p-3 border-t-2 border-ink bg-paper-100 space-y-2.5">
        <Link
          to="/status"
          onClick={onCloseMobile}
          className={cn(
            'flex items-center gap-2 px-2.5 py-1.5 rounded-xl border border-transparent hover:border-ink hover:bg-white text-[11px] font-mono font-bold uppercase text-ink transition-colors',
            isCollapsed && 'justify-center'
          )}
          title="System Diagnostic"
        >
          <Activity className="w-3.5 h-3.5 text-forest-500 flex-shrink-0 stroke-[2.5]" />
          {!isCollapsed && <span>System Status</span>}
        </Link>

        {/* User Card */}
        <Link
          to="/settings/profile"
          onClick={onCloseMobile}
          className={cn(
            'flex items-center gap-2.5 p-2 bg-white border-2 border-ink rounded-2xl shadow-clay-xs hover:bg-ochre-100 transition-colors',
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
              <p className="text-xs font-heading font-extrabold text-ink truncate">
                {currentUser?.name || 'Member'}
              </p>
              <p className="text-[10px] font-mono text-ink-500 truncate">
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
            className="fixed inset-0 bg-ink/75"
            onClick={onCloseMobile}
          />
          <div className="relative w-64 max-w-xs flex-1 h-full rounded-r-3xl overflow-hidden shadow-clay-xl">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;

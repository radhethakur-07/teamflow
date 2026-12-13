import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Settings, Activity, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import Avatar from '../common/Avatar.jsx';
import Badge from '../common/Badge.jsx';
import ConfirmDialog from '../common/ConfirmDialog.jsx';

export const ProfileDropdown = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const toast = useToast();
  const { user, logout, currentWorkspace } = useAuth();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  if (!isOpen && !showLogoutConfirm) return null;

  const displayName = user?.name || 'Workspace Member';
  const displayEmail = user?.email || 'user@teamflow.app';
  const displayRole = currentWorkspace?.name || 'Owner';

  const handleConfirmLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logout();
      toast.success('Signed out successfully.');
      setShowLogoutConfirm(false);
      onClose();
      navigate('/login');
    } catch (err) {
      toast.error('Error signing out. Redirecting to login...');
      navigate('/login');
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-68 bg-white border-2 border-ink rounded-2xl shadow-clay-lg overflow-hidden z-50 text-left">
          {/* Profile Header */}
          <div className="p-4 border-b-2 border-ink bg-ochre-100 flex items-center gap-3">
            <Avatar
              src={user?.avatarUrl}
              name={displayName}
              size="md"
              status="online"
            />
            <div className="overflow-hidden min-w-0">
              <p className="text-xs font-heading font-extrabold uppercase text-ink truncate">
                {displayName}
              </p>
              <p className="text-[11px] font-mono text-ink-600 truncate mb-1">
                {displayEmail}
              </p>
              <Badge variant="signal" size="sm">
                {displayRole}
              </Badge>
            </div>
          </div>

          {/* Links */}
          <div className="p-1.5 space-y-1 text-xs font-heading font-bold uppercase text-ink">
            <Link
              to="/settings/profile"
              onClick={onClose}
              className="flex items-center gap-2.5 px-3 py-2 rounded-xl border border-transparent hover:border-ink hover:bg-ochre-50 transition-colors"
            >
              <User className="w-4 h-4 stroke-[2.25]" />
              <span>Profile Settings</span>
            </Link>

            <Link
              to="/settings/workspace"
              onClick={onClose}
              className="flex items-center gap-2.5 px-3 py-2 rounded-xl border border-transparent hover:border-ink hover:bg-ochre-50 transition-colors"
            >
              <Settings className="w-4 h-4 stroke-[2.25]" />
              <span>Workspace Settings</span>
            </Link>

            <Link
              to="/status"
              onClick={onClose}
              className="flex items-center gap-2.5 px-3 py-2 rounded-xl border border-transparent hover:border-ink hover:bg-forest-50 transition-colors"
            >
              <Activity className="w-4 h-4 text-forest-500 stroke-[2.5]" />
              <span>Infrastructure Status</span>
            </Link>
          </div>

          {/* Logout */}
          <div className="p-1.5 border-t-2 border-ink bg-paper-50">
            <button
              type="button"
              onClick={() => {
                setShowLogoutConfirm(true);
                onClose && onClose();
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-heading font-bold uppercase text-crimson-600 hover:bg-crimson-500 hover:text-white border border-transparent hover:border-ink transition-colors text-left"
            >
              <LogOut className="w-4 h-4 stroke-[2.25]" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}

      {/* Portaled Logout Confirmation Dialog */}
      <ConfirmDialog
        isOpen={showLogoutConfirm}
        onClose={() => setShowLogoutConfirm(false)}
        onConfirm={handleConfirmLogout}
        title="Sign Out of TeamFlow?"
        message="Confirm ending your current session. Re-authentication is required to access private boards."
        confirmText="Sign Out"
        cancelText="Stay Signed In"
        variant="warning"
        isLoading={isLoggingOut}
      />
    </>
  );
};

export default ProfileDropdown;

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
    } catch {
      toast.error('Error signing out. Redirecting to sign in…');
      navigate('/login');
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <>
      {isOpen && (
        <div className="absolute right-0 mt-1.5 w-72 bg-stone-50 border border-stone-400 rounded-[12px] shadow-elevated overflow-hidden z-50 text-left">
          <div className="p-4 border-b border-stone-300 bg-stone-100 flex items-center gap-3">
            <Avatar
              src={user?.avatarUrl}
              name={displayName}
              size="md"
              status="online"
            />
            <div className="overflow-hidden min-w-0">
              <p className="text-sm font-sans font-semibold text-ink truncate">
                {displayName}
              </p>
              <p className="text-xs text-ink-500 truncate mb-1.5">
                {displayEmail}
              </p>
              <Badge variant="petrol" size="sm">
                {displayRole}
              </Badge>
            </div>
          </div>

          <div className="p-1.5 space-y-0.5 text-xs font-medium text-ink-700">
            <Link
              to="/settings/profile"
              onClick={onClose}
              className="flex items-center gap-2.5 px-3 py-2 rounded-[6px] hover:bg-stone-200 hover:text-ink transition-colors"
            >
              <User className="w-4 h-4 stroke-[1.9]" aria-hidden="true" />
              <span>Profile Settings</span>
            </Link>

            <Link
              to="/settings/workspace"
              onClick={onClose}
              className="flex items-center gap-2.5 px-3 py-2 rounded-[6px] hover:bg-stone-200 hover:text-ink transition-colors"
            >
              <Settings className="w-4 h-4 stroke-[1.9]" aria-hidden="true" />
              <span>Workspace Settings</span>
            </Link>

            <Link
              to="/status"
              onClick={onClose}
              className="flex items-center gap-2.5 px-3 py-2 rounded-[6px] hover:bg-stone-200 hover:text-ink transition-colors"
            >
              <Activity className="w-4 h-4 text-petrol stroke-[2]" aria-hidden="true" />
              <span>System Health</span>
            </Link>
          </div>

          <div className="p-1.5 border-t border-stone-300 bg-stone-100">
            <button
              type="button"
              onClick={() => {
                setShowLogoutConfirm(true);
                onClose && onClose();
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-[6px] text-xs font-semibold text-vermilion hover:bg-vermilion-50 transition-colors text-left"
            >
              <LogOut className="w-4 h-4 stroke-[1.85]" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={showLogoutConfirm}
        onClose={() => setShowLogoutConfirm(false)}
        onConfirm={handleConfirmLogout}
        title="Sign out of TeamFlow?"
        message="You will be returned to the sign-in screen. Unsaved edits stay local only."
        confirmText="Sign Out"
        variant="danger"
        isLoading={isLoggingOut}
      />
    </>
  );
};

export default ProfileDropdown;

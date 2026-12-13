import React, { useState, useEffect } from 'react';
import { Lock, Save, BellRing } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import authService from '../services/authService.js';
import Avatar from '../components/common/Avatar.jsx';
import Input from '../components/common/Input.jsx';
import Textarea from '../components/common/Textarea.jsx';
import Button from '../components/common/Button.jsx';
import Card from '../components/common/Card.jsx';
import { Checkbox } from '../components/common/Checkbox.jsx';

export const ProfileSettingsPage = () => {
  const { user } = useAuth();
  const toast = useToast();

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [jobTitle, setJobTitle] = useState(user?.jobTitle || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || '');

  // Notification Preferences
  const [emailTaskAssigned, setEmailTaskAssigned] = useState(
    user?.preferences?.emailTaskAssigned ?? true
  );
  const [emailComments, setEmailComments] = useState(
    user?.preferences?.emailComments ?? true
  );
  const [emailDueSoon, setEmailDueSoon] = useState(
    user?.preferences?.emailDueSoon ?? true
  );
  const [inAppNotifications, setInAppNotifications] = useState(
    user?.preferences?.inAppNotifications ?? true
  );
  const [theme, setTheme] = useState(user?.preferences?.theme || 'brutalist');

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isChangingPass, setIsChangingPass] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setEmail(user.email || '');
      setJobTitle(user.jobTitle || '');
      setBio(user.bio || '');
      setAvatarUrl(user.avatarUrl || '');

      if (user.preferences) {
        setEmailTaskAssigned(user.preferences.emailTaskAssigned ?? true);
        setEmailComments(user.preferences.emailComments ?? true);
        setEmailDueSoon(user.preferences.emailDueSoon ?? true);
        setInAppNotifications(user.preferences.inAppNotifications ?? true);
        setTheme(user.preferences.theme || 'brutalist');
      }
    }
  }, [user]);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await authService.updateMe({
        name: name.trim(),
        jobTitle: jobTitle.trim(),
        bio: bio.trim(),
        avatarUrl: avatarUrl.trim(),
        preferences: {
          emailTaskAssigned,
          emailComments,
          emailDueSoon,
          inAppNotifications,
          theme,
        },
      });
      toast.success('Profile settings and notification channels saved.');
    } catch (err) {
      toast.error(err.message || 'Failed to update profile.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    if (!currentPassword || !newPassword) return;

    if (newPassword.length < 8) {
      toast.error('New password must be at least 8 characters long.');
      return;
    }

    setIsChangingPass(true);
    try {
      await authService.updatePassword({ currentPassword, newPassword });
      toast.success('Password updated successfully.');
      setCurrentPassword('');
      setNewPassword('');
    } catch (err) {
      toast.error(
        err.message || 'Failed to change password. Verify your current password.'
      );
    } finally {
      setIsChangingPass(false);
    }
  };

  return (
    <div className="space-y-6 text-left max-w-3xl mx-auto">
      {/* Header */}
      <div className="pb-5 border-b-2 border-ink">
        <h1 className="text-2xl md:text-3xl font-display uppercase text-ink tracking-tight">
          Profile & Credentials
        </h1>
        <p className="text-xs font-mono font-medium text-ink-600 mt-1">
          IDENTITY METADATA, ALERT PREFERENCES, AND PASSWORD SECURITY
        </p>
      </div>

      <form onSubmit={handleSaveProfile} className="space-y-6">
        {/* Avatar Section */}
        <Card padding="none" elevation="md">
          <div className="px-5 py-3.5 bg-ochre-100 border-b-2 border-ink">
            <h3 className="font-heading font-extrabold uppercase text-xs tracking-wider text-ink">
              Avatar & Visual Identity
            </h3>
          </div>

          <div className="p-5 flex flex-col sm:flex-row sm:items-center gap-5">
            <Avatar src={avatarUrl} name={name || 'User'} size="xl" />
            <div className="space-y-1.5 flex-1 max-w-md">
              <Input
                label="Avatar Image URL (Optional)"
                placeholder="https://images.unsplash.com/..."
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
              />
              <p className="text-[11px] font-mono text-ink-500">
                Supports direct PNG, JPG, or WebP asset URLs.
              </p>
            </div>
          </div>
        </Card>

        {/* General Details */}
        <Card padding="none" elevation="md">
          <div className="px-5 py-3.5 bg-cobalt-100 border-b-2 border-ink">
            <h3 className="font-heading font-extrabold uppercase text-xs tracking-wider text-ink">
              Personal Record
            </h3>
          </div>

          <div className="p-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <Input
                label="Work Email"
                type="email"
                value={email}
                disabled
                helperText="Contact a workspace admin to migrate email."
              />
            </div>

            <Input
              label="Role / Title"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              placeholder="e.g. Senior Systems Architect"
            />

            <Textarea
              label="Engineering Bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Outline current responsibilities or active initiatives..."
              rows={3}
            />
          </div>
        </Card>

        {/* Notification Preferences */}
        <Card padding="none" elevation="md">
          <div className="px-5 py-3.5 bg-forest-100 border-b-2 border-ink flex items-center gap-2">
            <BellRing className="w-4 h-4 text-forest-700 stroke-[2.5]" />
            <h3 className="font-heading font-extrabold uppercase text-xs tracking-wider text-ink">
              Notification Rules
            </h3>
          </div>

          <div className="divide-y-2 divide-ink">
            <div className="p-4 bg-white">
              <Checkbox
                checked={emailTaskAssigned}
                onChange={(checked) => setEmailTaskAssigned(Boolean(checked))}
                label="Task Assignment Alerts"
                description="Send email notification when a teammate assigns a task to me."
              />
            </div>

            <div className="p-4 bg-white">
              <Checkbox
                checked={emailComments}
                onChange={(checked) => setEmailComments(Boolean(checked))}
                label="Discussion & Comment Updates"
                description="Receive alerts when comments are posted on subscribed tickets."
              />
            </div>

            <div className="p-4 bg-white">
              <Checkbox
                checked={emailDueSoon}
                onChange={(checked) => setEmailDueSoon(Boolean(checked))}
                label="24-Hour Deadline Warnings"
                description="Trigger reminder digest before scheduled task dates."
              />
            </div>

            <div className="p-4 bg-white">
              <Checkbox
                checked={inAppNotifications}
                onChange={(checked) => setInAppNotifications(Boolean(checked))}
                label="Real-Time Toast & Socket Alerts"
                description="Display live notifications inside TeamFlow while active."
              />
            </div>
          </div>

          <div className="px-5 py-3.5 border-t-2 border-ink bg-paper-50 flex justify-end">
            <Button
              type="submit"
              variant="primary"
              size="sm"
              leftIcon={Save}
              isLoading={isLoading}
            >
              Save Profile & Preferences
            </Button>
          </div>
        </Card>
      </form>

      {/* Security Credentials Section */}
      <form onSubmit={handleUpdatePassword}>
        <Card padding="none" elevation="md">
          <div className="px-5 py-3.5 bg-peach-100 border-b-2 border-ink flex items-center gap-2">
            <Lock className="w-4 h-4 text-ink stroke-[2.5]" />
            <h3 className="font-heading font-extrabold uppercase text-xs tracking-wider text-ink">
              Password Rotation
            </h3>
          </div>

          <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Current Password"
              type="password"
              placeholder="••••••••••••"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              required
            />

            <Input
              label="New Password"
              type="password"
              placeholder="Minimum 8 characters"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
          </div>

          <div className="px-5 py-3.5 border-t-2 border-ink bg-paper-50 flex justify-end">
            <Button
              type="submit"
              variant="secondary"
              size="sm"
              leftIcon={Lock}
              isLoading={isChangingPass}
              disabled={!currentPassword || !newPassword}
            >
              Update Password
            </Button>
          </div>
        </Card>
      </form>
    </div>
  );
};

export default ProfileSettingsPage;

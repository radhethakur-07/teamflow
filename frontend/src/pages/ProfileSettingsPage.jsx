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
  const [theme, setTheme] = useState(user?.preferences?.theme || 'editorial');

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
        setTheme(user.preferences.theme || 'editorial');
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
      {/* Warm Peach-Blush Header Banner */}
      <div className="bg-peach-cream-grad border-2 border-forest-900 rounded-3xl p-6 sm:p-7 shadow-postal-sm">
        <h1 className="text-3xl md:text-4xl font-display font-bold text-forest-900 tracking-tight">
          Profile{' '}
          <span className="font-editorial italic font-normal text-sakura-800 text-[1.12em]">
            Settings
          </span>
        </h1>
        <p className="text-sm text-forest-900/80 font-medium mt-1">
          Update your identity, notification channels, and account credentials.
        </p>
      </div>

      <form onSubmit={handleSaveProfile} className="space-y-6">
        {/* Avatar Section */}
        <Card padding="none" tone="postal" elevation="postal">
          <div className="px-5 py-3.5 bg-forest-900 text-cream border-b-2 border-forest-950">
            <h3 className="font-display font-bold text-sm text-sakura-200">
              Avatar &amp; Visual Identity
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
              <p className="text-xs text-ink-400">
                Supports direct PNG, JPG, or WebP asset URLs.
              </p>
            </div>
          </div>
        </Card>

        {/* General Details */}
        <Card padding="none" tone="postal" elevation="postal">
          <div className="px-5 py-3.5 bg-peach-cream-grad/75 border-b border-cream-300">
            <h3 className="font-display font-bold text-sm text-forest-900">
              Personal Details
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
                helperText="Contact a workspace admin to change your email."
              />
            </div>

            <Input
              label="Role / Title"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              placeholder="e.g. Senior Systems Architect"
            />

            <Textarea
              label="Bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Outline current responsibilities or active initiatives..."
              rows={3}
            />
          </div>
        </Card>

        {/* Notification Preferences */}
        <Card padding="none" tone="postal" elevation="postal">
          <div className="px-5 py-3.5 bg-sage-moss-grad/75 border-b border-forest-400/50 flex items-center gap-2">
            <BellRing className="w-4 h-4 text-forest-950 stroke-[2.2]" />
            <h3 className="font-display font-bold text-sm text-forest-950">
              Notification Preferences
            </h3>
          </div>

          <div className="divide-y divide-cream-300">
            <div className="p-4 bg-cream-50">
              <Checkbox
                checked={emailTaskAssigned}
                onChange={(checked) => setEmailTaskAssigned(Boolean(checked))}
                label="Task Assignment Alerts"
                description="Send email notification when a teammate assigns a task to me."
              />
            </div>

            <div className="p-4 bg-cream-50">
              <Checkbox
                checked={emailComments}
                onChange={(checked) => setEmailComments(Boolean(checked))}
                label="Discussion & Comment Updates"
                description="Receive alerts when comments are posted on subscribed tickets."
              />
            </div>

            <div className="p-4 bg-cream-50">
              <Checkbox
                checked={emailDueSoon}
                onChange={(checked) => setEmailDueSoon(Boolean(checked))}
                label="24-Hour Deadline Warnings"
                description="Trigger reminder digest before scheduled task dates."
              />
            </div>

            <div className="p-4 bg-cream-50">
              <Checkbox
                checked={inAppNotifications}
                onChange={(checked) => setInAppNotifications(Boolean(checked))}
                label="Real-Time Toast & Socket Alerts"
                description="Display live notifications inside TeamFlow while active."
              />
            </div>
          </div>

          <div className="px-5 py-3.5 border-t border-cream-300 bg-cream-200/75 flex justify-end">
            <Button
              type="submit"
              variant="primary"
              size="sm"
              leftIcon={Save}
              isLoading={isLoading}
            >
              Save Profile &amp; Preferences
            </Button>
          </div>
        </Card>
      </form>

      {/* Security Credentials Section */}
      <form onSubmit={handleUpdatePassword}>
        <Card padding="none" tone="postal" elevation="postal">
          <div className="px-5 py-3.5 bg-sakura-peach-grad/75 border-b border-sakura-300 flex items-center gap-2">
            <Lock className="w-4 h-4 text-forest-900 stroke-[2.2]" />
            <h3 className="font-display font-bold text-sm text-forest-900">
              Change Password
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

          <div className="px-5 py-3.5 border-t border-cream-300 bg-cream-200/75 flex justify-end">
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

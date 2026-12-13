import React, { useState } from 'react';
import {
  UserPlus,
  Search,
  Mail,
  MoreHorizontal,
  Trash2,
  FolderGit2,
  Plus,
  Crown,
} from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import Avatar from '../components/common/Avatar.jsx';
import Badge from '../components/common/Badge.jsx';
import Button from '../components/common/Button.jsx';
import Input from '../components/common/Input.jsx';
import Modal from '../components/common/Modal.jsx';
import Select from '../components/common/Select.jsx';
import Tabs, { TabPanel } from '../components/common/Tabs.jsx';
import Dropdown, { DropdownItem } from '../components/common/Dropdown.jsx';
import EmptyState from '../components/common/EmptyState.jsx';

export const TeamMembersPage = () => {
  const {
    members,
    teams,
    inviteMember,
    updateMemberRole,
    removeMember,
    createTeam,
    deleteTeam,
  } = useApp();

  const [activeTab, setActiveTab] = useState('members');
  const [search, setSearch] = useState('');

  // Invite Modal
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('team_member');
  const [isInviting, setIsInviting] = useState(false);

  // Create Team Modal
  const [isCreateTeamOpen, setIsCreateTeamOpen] = useState(false);
  const [teamName, setTeamName] = useState('');
  const [teamDescription, setTeamDescription] = useState('');
  const [isCreatingTeam, setIsCreatingTeam] = useState(false);

  const filteredMembers = members.filter((m) => {
    const userObj = m.user || m;
    const name = (userObj.name || '').toLowerCase();
    const email = (userObj.email || '').toLowerCase();
    const q = search.toLowerCase();
    return name.includes(q) || email.includes(q);
  });

  const handleSendInvite = async (e) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;

    setIsInviting(true);
    try {
      await inviteMember(inviteEmail.trim(), inviteRole);
      setInviteEmail('');
      setIsInviteModalOpen(false);
    } catch (err) {
      // Handled in context
    } finally {
      setIsInviting(false);
    }
  };

  const handleCreateTeamSubmit = async (e) => {
    e.preventDefault();
    if (!teamName.trim()) return;

    setIsCreatingTeam(true);
    try {
      await createTeam({
        name: teamName.trim(),
        description: teamDescription.trim(),
      });
      setTeamName('');
      setTeamDescription('');
      setIsCreateTeamOpen(false);
    } catch (err) {
      // Handled in context
    } finally {
      setIsCreatingTeam(false);
    }
  };

  const getRoleBadgeVariant = (role) => {
    switch (role) {
      case 'workspace_owner':
        return 'solid';
      case 'admin':
        return 'forest';
      case 'project_manager':
        return 'sakura';
      default:
        return 'ink';
    }
  };

  const formatRoleLabel = (role) => {
    switch (role) {
      case 'workspace_owner':
        return 'Owner';
      case 'admin':
        return 'Admin';
      case 'project_manager':
        return 'Project Mgr';
      default:
        return 'Member';
    }
  };

  return (
    <div className="space-y-6 text-left">
      {/* Page Header Banner */}
      <div className="bg-forest-emerald-grad pattern-seigaiha-dark text-cream rounded-3xl p-6 sm:p-8 border-2 border-forest-950 shadow-elevated flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-cream tracking-tight">
            Team{' '}
            <span className="font-editorial italic font-normal text-sakura-200 text-[1.12em]">
              &amp; Roles
            </span>
          </h1>
          <p className="text-sm text-peach-100/90 mt-1.5 font-medium">
            Manage workspace membership, permissions, and functional squads.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {activeTab === 'members' ? (
            <Button
              variant="sakura"
              size="sm"
              leftIcon={UserPlus}
              onClick={() => setIsInviteModalOpen(true)}
            >
              Invite Member
            </Button>
          ) : (
            <Button
              variant="sakura"
              size="sm"
              leftIcon={Plus}
              onClick={() => setIsCreateTeamOpen(true)}
            >
              Create Team
            </Button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <Tabs
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: 'members', label: `Members (${members.length})` },
          { id: 'teams', label: `Squads (${teams.length})` },
        ]}
      />

      {/* TAB 1: MEMBERS */}
      <TabPanel id="members" activeTab={activeTab}>
        <div className="space-y-4">
          <div className="max-w-md">
            <Input
              leftIcon={Search}
              placeholder="Filter members by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="bg-cream-50 border-2 border-forest-900 rounded-3xl shadow-postal-sm">
            <div className="overflow-x-auto pb-8 sm:pb-0">
              <table className="w-full text-left text-xs text-ink">
                <thead className="bg-peach-cream-grad/80 border-b-2 border-forest-900 font-display font-bold text-xs text-forest-900">
                  <tr>
                    <th className="py-3.5 px-4 sm:px-6 first:rounded-tl-2xl">Member</th>
                    <th className="py-3.5 px-4">Role</th>
                    <th className="py-3.5 px-4 hidden sm:table-cell">
                      Status
                    </th>
                    <th className="py-3.5 px-4 text-right last:rounded-tr-2xl">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-paper-200">
                  {filteredMembers.map((member) => {
                    const userObj = member.user || member;
                    const memberId = member._id || member.id;
                    const isOwner = member.role === 'workspace_owner';

                    return (
                      <tr key={memberId} className="hover:bg-ivory/50 transition-colors">
                        <td className="py-3.5 px-4 sm:px-6">
                          <div className="flex items-center gap-3">
                            <Avatar
                              src={userObj.avatarUrl || userObj.avatar}
                              name={userObj.name || userObj.email}
                              size="md"
                            />
                            <div>
                              <div className="font-heading font-semibold text-ink flex items-center gap-1.5 text-sm">
                                <span>{userObj.name}</span>
                                {isOwner && (
                                  <Crown
                                    className="w-3.5 h-3.5 text-amber-500 inline stroke-[2]"
                                    title="Workspace Owner"
                                  />
                                )}
                              </div>
                              <p className="text-xs text-ink-500">
                                {userObj.email}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="py-3.5 px-4">
                          <Badge variant={getRoleBadgeVariant(member.role)} size="sm">
                            {formatRoleLabel(member.role)}
                          </Badge>
                        </td>

                        <td className="py-3.5 px-4 hidden sm:table-cell">
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium capitalize text-forest-700">
                            <span className="w-2 h-2 rounded-full bg-forest-700" />
                            {member.status || 'active'}
                          </span>
                        </td>

                        <td className="py-3.5 px-4 text-right">
                          {!isOwner && (
                            <Dropdown
                              align="right"
                              trigger={
                                <button
                                  type="button"
                                  className="p-1.5 rounded-lg text-ink-400 hover:text-forest-900 hover:bg-ivory transition-colors"
                                  aria-label="Member actions"
                                >
                                  <MoreHorizontal className="w-4 h-4 stroke-[2]" />
                                </button>
                              }
                            >
                              <div className="px-3 py-1.5 text-[11px] font-heading font-semibold text-ink-500 border-b border-paper-200 mb-1">
                                Assign Role
                              </div>
                              <DropdownItem onClick={() => updateMemberRole(memberId, 'admin')}>
                                Administrator
                              </DropdownItem>
                              <DropdownItem
                                onClick={() => updateMemberRole(memberId, 'project_manager')}
                              >
                                Project Manager
                              </DropdownItem>
                              <DropdownItem
                                onClick={() => updateMemberRole(memberId, 'team_member')}
                              >
                                Team Member
                              </DropdownItem>
                              <div className="border-t border-paper-200 my-1" />
                              <DropdownItem
                                onClick={() => removeMember(memberId)}
                                danger
                              >
                                Remove Member
                              </DropdownItem>
                            </Dropdown>
                          )}
                        </td>
                      </tr>
                    );
                  })}

                  {filteredMembers.length === 0 && (
                    <tr>
                      <td
                        colSpan={4}
                        className="py-12 text-center text-xs text-ink-500"
                      >
                        No members match your filter criteria.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </TabPanel>

      {/* TAB 2: TEAMS */}
      <TabPanel id="teams" activeTab={activeTab}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {teams.map((team) => {
            const teamId = team._id || team.id;
            const memberCount = (team.memberIds || []).length;

            return (
              <div
                key={teamId}
                className="bg-cream-50 border-2 border-forest-900 rounded-3xl shadow-postal-sm hover:-translate-y-1 transition-transform overflow-hidden flex flex-col justify-between"
              >
                <div className="p-5 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 bg-sakura-200 text-forest-900 border border-forest-900/20 rounded-xl flex items-center justify-center shrink-0">
                        <FolderGit2 className="w-4 h-4 stroke-[2]" />
                      </div>
                      <h3 className="font-display font-bold text-base text-forest-900">
                        {team.name}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => deleteTeam(teamId)}
                      aria-label={`Delete ${team.name}`}
                      className="text-ink-400 hover:text-crimson-600 rounded-lg p-1.5 hover:bg-crimson-50 transition-colors"
                      title="Delete team"
                    >
                      <Trash2 className="w-3.5 h-3.5 stroke-[2]" />
                    </button>
                  </div>

                  <p className="text-xs text-ink-500 line-clamp-2 leading-relaxed">
                    {team.description || 'No description provided.'}
                  </p>
                </div>

                <div className="px-5 py-3 border-t border-paper-200 bg-ivory/60 flex items-center justify-between text-xs text-ink-600 font-medium">
                  <span className="tabular-nums">{memberCount} members</span>
                  {team.leadId && (
                    <span>
                      Lead: {team.leadId.name || 'Assigned'}
                    </span>
                  )}
                </div>
              </div>
            );
          })}

          {teams.length === 0 && (
            <div className="col-span-full">
              <EmptyState
                icon={FolderGit2}
                title="No team squads configured"
                description="Group collaborators into functional squads (e.g. Core API, Frontend UI, QA) for structured ownership."
                actionLabel="Create Team"
                onAction={() => setIsCreateTeamOpen(true)}
              />
            </div>
          )}
        </div>
      </TabPanel>

      {/* Invite Member Modal */}
      <Modal
        isOpen={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
        title="Invite New Colleague"
        description="Dispatch a workspace invitation link with initial role permissions."
        maxWidth="sm"
      >
        <form onSubmit={handleSendInvite} className="space-y-4">
          <Input
            label="Colleague Email"
            type="email"
            leftIcon={Mail}
            placeholder="colleague@company.com"
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            required
            autoFocus
          />

          <Select
            label="Workspace Role"
            value={inviteRole}
            onChange={(e) => setInviteRole(e.target.value)}
            options={[
              { value: 'team_member', label: 'Team Member (Default)' },
              { value: 'project_manager', label: 'Project Manager' },
              { value: 'admin', label: 'Administrator' },
            ]}
          />

          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-paper-200">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setIsInviteModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              isLoading={isInviting}
            >
              Send Invitation
            </Button>
          </div>
        </form>
      </Modal>

      {/* Create Team Modal */}
      <Modal
        isOpen={isCreateTeamOpen}
        onClose={() => setIsCreateTeamOpen(false)}
        title="Create Team Squad"
        description="Organize workspace collaborators into dedicated engineering or delivery groups."
        maxWidth="sm"
      >
        <form onSubmit={handleCreateTeamSubmit} className="space-y-4">
          <Input
            label="Squad Name"
            placeholder="e.g. Frontend Engineering"
            value={teamName}
            onChange={(e) => setTeamName(e.target.value)}
            required
            autoFocus
          />

          <Input
            label="Description (Optional)"
            placeholder="e.g. UI architecture and design tokens"
            value={teamDescription}
            onChange={(e) => setTeamDescription(e.target.value)}
          />

          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-paper-200">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setIsCreateTeamOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              isLoading={isCreatingTeam}
            >
              Create Team
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default TeamMembersPage;

import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Kanban, Trash2, Edit, Activity } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import projectService from '../services/projectService.js';
import Breadcrumbs from '../components/common/Breadcrumbs.jsx';
import Badge from '../components/common/Badge.jsx';
import Button from '../components/common/Button.jsx';
import Avatar from '../components/common/Avatar.jsx';
import AvatarGroup from '../components/common/AvatarGroup.jsx';
import Tabs, { TabPanel } from '../components/common/Tabs.jsx';
import Modal from '../components/common/Modal.jsx';
import Input from '../components/common/Input.jsx';
import Textarea from '../components/common/Textarea.jsx';
import Select from '../components/common/Select.jsx';
import ConfirmDialog from '../components/common/ConfirmDialog.jsx';

export const ProjectDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { workspace, projects, tasks, updateProject, deleteProject } = useApp();

  const [project, setProject] = useState(null);
  const [activities, setActivities] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoading, setIsLoading] = useState(true);

  // Edit Modal State
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editName, setEditName] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editCover, setEditCover] = useState('');
  const [editStatus, setEditStatus] = useState('active');
  const [editDueDate, setEditDueDate] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  // Delete Confirm
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const wsId = workspace?._id || workspace?.id;

  useEffect(() => {
    const fetchProjectDetails = async () => {
      setIsLoading(true);
      try {
        const data = await projectService.getProjectById(id, wsId);
        setProject(data);
        setEditName(data.name || '');
        setEditDesc(data.description || '');
        setEditCover(data.coverImage || '');
        setEditStatus(data.status || 'active');
        setEditDueDate(data.dueDate ? data.dueDate.split('T')[0] : '');

        const actData = await projectService.getProjectActivities(id, wsId);
        setActivities(actData || []);
      } catch (err) {
        const fallback = projects.find((p) => (p._id || p.id) === id);
        if (fallback) setProject(fallback);
      } finally {
        setIsLoading(false);
      }
    };

    if (id) fetchProjectDetails();
  }, [id, wsId, projects]);

  const currentProject =
    project || projects.find((p) => (p._id || p.id) === id) || projects[0];
  const pId = currentProject?._id || currentProject?.id || id;
  const projectTasks = tasks.filter((t) => (t.projectId?._id || t.projectId) === pId);

  const progressPercent =
    currentProject?.taskCount > 0
      ? Math.round(((currentProject.completedCount || 0) / currentProject.taskCount) * 100)
      : 0;

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const updated = await updateProject(pId, {
        name: editName.trim(),
        description: editDesc.trim(),
        coverImage: editCover.trim(),
        status: editStatus,
        dueDate: editDueDate || null,
      });
      setProject((prev) => ({ ...prev, ...updated }));
      setIsEditOpen(false);
    } catch (err) {
      // Handled in context
    } finally {
      setIsSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteProject(pId);
      setIsDeleteOpen(false);
      navigate('/projects');
    } catch (err) {
      // Handled in context
    } finally {
      setIsDeleting(false);
    }
  };

  if (!currentProject && isLoading) {
    return (
      <div className="py-20 text-center text-xs text-ink-500">
        Loading project specification...
      </div>
    );
  }

  const memberList = (currentProject?.memberIds || []).map((m) => ({
    name: m.name || 'Member',
    avatar: m.avatarUrl || m.avatar,
  }));

  return (
    <div className="space-y-6 text-left">
      <Breadcrumbs
        items={[
          { label: 'Projects', to: '/projects' },
          { label: currentProject?.name || 'Project Details' },
        ]}
      />

      {/* Project Overview Card — Botanical Framed Poster */}
      <div className="bg-cream-50 border-2 border-forest-900 rounded-3xl shadow-postal overflow-hidden">
        {currentProject?.coverImage && (
          <div className="h-48 w-full bg-cream-200 border-b-2 border-forest-900 overflow-hidden">
            <img
              src={currentProject.coverImage}
              alt={currentProject.name}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="bg-forest-emerald-grad pattern-seigaiha-dark text-cream p-6 sm:p-7 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="w-4 h-4 rounded-full ring-2 ring-cream flex-shrink-0"
                  style={{ backgroundColor: currentProject?.color || '#F2B8C6' }}
                />
                <h1 className="text-3xl md:text-4xl font-display font-bold text-cream tracking-tight">
                  {currentProject?.name}
                </h1>
                <Badge
                  variant={
                    currentProject?.status === 'completed'
                      ? 'peach'
                      : currentProject?.status === 'active'
                      ? 'sakura'
                      : 'ink'
                  }
                  size="sm"
                  className="capitalize"
                >
                  {currentProject?.status || 'active'}
                </Badge>
              </div>

              <p className="text-sm text-peach-100/90 max-w-2xl leading-relaxed font-medium">
                {currentProject?.description || 'No description provided.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                variant="secondary"
                size="sm"
                leftIcon={Edit}
                onClick={() => setIsEditOpen(true)}
              >
                Edit
              </Button>

              <Button
                variant="danger"
                size="sm"
                leftIcon={Trash2}
                onClick={() => setIsDeleteOpen(true)}
              >
                Delete
              </Button>

              <Link to={`/board?project=${pId}`}>
                <Button variant="sakura" size="sm" leftIcon={Kanban}>
                  Open Board
                </Button>
              </Link>
            </div>
          </div>

          {/* 4 Colorful Botanical Bento Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            <div className="p-4 bg-sakura-peach-grad text-forest-900 border border-cream/70 rounded-2xl space-y-1">
              <p className="text-xs font-bold text-forest-900/80">Completion</p>
              <p className="text-3xl font-display font-bold text-forest-900 tabular-nums leading-none">
                {progressPercent}%
              </p>
            </div>

            <div className="p-4 bg-sage-moss-grad text-forest-950 border border-cream/50 rounded-2xl space-y-1">
              <p className="text-xs font-bold text-forest-950/80">Task Ratio</p>
              <p className="text-3xl font-display font-bold text-forest-950 tabular-nums leading-none">
                {currentProject?.completedCount || 0}/{currentProject?.taskCount || 0}
              </p>
            </div>

            <div className="p-4 bg-peach-cream-grad text-forest-900 border border-peach-300 rounded-2xl space-y-1">
              <p className="text-xs font-bold text-peach-700">Target Due</p>
              <p className="text-sm font-mono font-bold text-forest-900 pt-1.5">
                {currentProject?.dueDate
                  ? new Date(currentProject.dueDate).toLocaleDateString()
                  : 'Flexible'}
              </p>
            </div>

            <div className="p-4 bg-forest-950/85 text-cream border border-sakura-200/35 rounded-2xl space-y-1.5">
              <p className="text-xs font-bold text-sakura-200">Assignees</p>
              <div>
                {memberList.length > 0 ? (
                  <AvatarGroup users={memberList} max={4} size="xs" />
                ) : (
                  <span className="text-xs text-cream/70">Unassigned</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: 'overview', label: `Tasks (${projectTasks.length})` },
          { id: 'activities', label: `Audit History (${activities.length})` },
        ]}
      />

      {/* TAB 1: TASKS */}
      <TabPanel id="overview" activeTab={activeTab}>
        <div className="bg-cream-50 border-2 border-forest-900 rounded-3xl shadow-postal-sm overflow-hidden">
          <div className="divide-y divide-cream-300">
            {projectTasks.map((t) => (
              <div
                key={t._id || t.id}
                className="p-4 px-5 flex items-center justify-between gap-4 hover:bg-peach-50/70 transition-colors"
              >
                <div className="space-y-0.5 min-w-0">
                  <h4 className="text-sm font-heading font-semibold text-ink truncate">
                    {t.title}
                  </h4>
                  <p className="text-xs text-ink-500 line-clamp-1">
                    {t.description || 'No description'}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Badge
                    variant={t.priority === 'urgent' ? 'crimson' : 'sakura'}
                    size="sm"
                    className="capitalize"
                  >
                    {t.priority}
                  </Badge>
                  <Badge variant="ink" size="sm" className="capitalize">
                    {t.column}
                  </Badge>
                </div>
              </div>
            ))}

            {projectTasks.length === 0 && (
              <div className="py-12 text-center text-ink-500 text-xs">
                No tasks queued in this project. Open the Kanban board to add tasks.
              </div>
            )}
          </div>
        </div>
      </TabPanel>

      {/* TAB 2: AUDIT ACTIVITY HISTORY */}
      <TabPanel id="activities" activeTab={activeTab}>
        <div className="bg-cream-50 border-2 border-forest-900 rounded-3xl shadow-postal-sm overflow-hidden">
          <div className="px-5 py-3.5 border-b border-cream-300 bg-peach-cream-grad/75 flex items-center gap-2">
            <Activity className="w-4 h-4 text-forest-700 stroke-[2]" />
            <h3 className="font-display font-bold text-sm text-forest-900">
              Project Activity Log
            </h3>
          </div>

          <div className="divide-y divide-cream-300">
            {activities.map((act) => (
              <div
                key={act._id}
                className="flex items-start gap-3 p-4 hover:bg-peach-50/60 text-xs transition-colors"
              >
                <Avatar
                  src={act.actorId?.avatarUrl}
                  name={act.actorId?.name || 'System'}
                  size="sm"
                />
                <div className="space-y-1 flex-1 min-w-0">
                  <p className="text-ink-700">
                    <strong className="font-heading font-semibold text-ink">
                      {act.actorId?.name || 'User'}
                    </strong>{' '}
                    performed{' '}
                    <span className="font-mono bg-forest-50 border border-forest-200 rounded px-1.5 py-0.5 text-forest-900 text-[11px] font-medium">
                      {act.action}
                    </span>
                  </p>
                  <p className="text-[11px] font-mono text-ink-400">
                    {new Date(act.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}

            {activities.length === 0 && (
              <div className="py-10 text-center text-ink-500 text-xs">
                No activity logs recorded for this project yet.
              </div>
            )}
          </div>
        </div>
      </TabPanel>

      {/* Edit Project Modal */}
      <Modal
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        title="Edit Project Details"
        maxWidth="md"
      >
        <form onSubmit={handleSaveEdit} className="space-y-4 text-left">
          <Input
            label="Project Name"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            required
          />

          <Textarea
            label="Description"
            value={editDesc}
            onChange={(e) => setEditDesc(e.target.value)}
            rows={3}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <Input
              label="Cover Image URL"
              value={editCover}
              onChange={(e) => setEditCover(e.target.value)}
            />

            <Input
              label="Target Due Date"
              type="date"
              value={editDueDate}
              onChange={(e) => setEditDueDate(e.target.value)}
            />
          </div>

          <Select
            label="Status"
            value={editStatus}
            onChange={(e) => setEditStatus(e.target.value)}
            options={[
              { value: 'active', label: 'Active' },
              { value: 'completed', label: 'Completed' },
              { value: 'archived', label: 'Archived' },
            ]}
          />

          <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-paper-200">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setIsEditOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              isLoading={isSaving}
            >
              Save Changes
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirm Dialog */}
      <ConfirmDialog
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Project?"
        message={`All tasks and workflow lanes under "${currentProject?.name}" will be permanently deleted.`}
        confirmText="Delete Project"
        variant="danger"
        isLoading={isDeleting}
      />
    </div>
  );
};

export default ProjectDetailsPage;

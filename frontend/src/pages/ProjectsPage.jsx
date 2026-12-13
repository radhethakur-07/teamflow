import React, { useState } from 'react';
import { Plus, Search, FolderKanban, Check } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import ProjectCard from '../components/domain/ProjectCard.jsx';
import Button from '../components/common/Button.jsx';
import Input from '../components/common/Input.jsx';
import Tabs from '../components/common/Tabs.jsx';
import Modal from '../components/common/Modal.jsx';
import Select from '../components/common/Select.jsx';
import Textarea from '../components/common/Textarea.jsx';
import EmptyState from '../components/common/EmptyState.jsx';

export const ProjectsPage = () => {
  const { projects, addProject, teams } = useApp();
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

  // New Project Form State
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [color, setColor] = useState('#0F4C5C');
  const [teamId, setTeamId] = useState('');

  const filteredProjects = projects.filter((p) => {
    const matchesSearch =
      (p.name || '').toLowerCase().includes(search.toLowerCase()) ||
      (p.description || '').toLowerCase().includes(search.toLowerCase());
    if (activeTab === 'active') return matchesSearch && p.status === 'active';
    if (activeTab === 'completed') return matchesSearch && p.status === 'completed';
    if (activeTab === 'archived') return matchesSearch && p.status === 'archived';
    return matchesSearch;
  });

  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsCreating(true);
    try {
      await addProject({
        name: name.trim(),
        description: description.trim(),
        coverImage: coverImage.trim(),
        dueDate: dueDate || null,
        color,
        teamId: teamId || null,
        status: 'active',
      });

      setName('');
      setDescription('');
      setCoverImage('');
      setDueDate('');
      setTeamId('');
      setIsModalOpen(false);
    } catch (err) {
      // Handled in context
    } finally {
      setIsCreating(false);
    }
  };

  const projectColorOptions = [
    { label: 'Petrol Teal', color: '#0F4C5C' },
    { label: 'Crimson Vermilion', color: '#93000B' },
    { label: 'Obsidian Ink', color: '#141210' },
    { label: 'Deep Moss', color: '#2E5B42' },
    { label: 'Warm Ochre', color: '#A46D0E' },
  ];

  return (
    <div className="space-y-6 text-left">
      {/* Stepped Stone Header Slab */}
      <div className="bg-stone-100 border border-stone-400 rounded-[12px] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 shadow-xs">
        <div>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-ink tracking-[-0.03em]">
            Projects Directory
          </h1>
          <p className="text-sm text-ink-600 mt-1.5 font-medium">
            Manage studio initiatives, Kanban pipelines, and delivery milestones.
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          leftIcon={Plus}
          onClick={() => setIsModalOpen(true)}
        >
          New Project
        </Button>
      </div>

      {/* Control Bar: Filter Tabs & Search */}
      <div className="p-3 bg-stone-50 border border-stone-300 rounded-[10px] flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
        <Tabs
          activeTab={activeTab}
          onChange={setActiveTab}
          tabs={[
            { id: 'all', label: `All (${projects.length})` },
            { id: 'active', label: 'Active' },
            { id: 'completed', label: 'Completed' },
            { id: 'archived', label: 'Archived' },
          ]}
        />

        <div className="w-full md:w-72">
          <Input
            leftIcon={Search}
            placeholder="Filter projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredProjects.map((project) => (
          <ProjectCard key={project._id || project.id} project={project} />
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <EmptyState
          icon={FolderKanban}
          title="No projects found"
          description="Create your first workspace project to track tasks, milestones, and deliverables."
          actionLabel="Create Project"
          onAction={() => setIsModalOpen(true)}
        />
      )}

      {/* Create Project Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Project"
        description="Initialize a workspace project with its own Kanban pipeline and deadline."
        maxWidth="md"
      >
        <form onSubmit={handleCreateProject} className="space-y-4">
          <Input
            label="Project Name"
            placeholder="e.g. Core API v2 Migration"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            autoFocus
          />

          <Textarea
            label="Description"
            placeholder="Outline mission scope, targets, and deliverables..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <Input
              label="Cover Image URL (Optional)"
              placeholder="https://images.unsplash.com/..."
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
            />

            <Input
              label="Target Due Date (Optional)"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>

          {teams.length > 0 && (
            <Select
              label="Assign Team (Optional)"
              value={teamId}
              onChange={(e) => setTeamId(e.target.value)}
              options={[
                { value: '', label: 'No specific team' },
                ...teams.map((t) => ({ value: t._id || t.id, label: t.name })),
              ]}
            />
          )}

          {/* Color Marker Selector */}
          <div className="space-y-1.5">
            <label className="block text-xs font-heading font-semibold text-ink-800">
              Project Marker Color
            </label>
            <div className="flex items-center gap-2.5">
              {projectColorOptions.map((opt) => {
                const isSelected = color === opt.color;
                return (
                  <button
                    key={opt.color}
                    type="button"
                    onClick={() => setColor(opt.color)}
                    aria-label={opt.label}
                    className={`w-8 h-8 rounded-[6px] border border-stone-400 flex items-center justify-center transition-[transform,opacity] ${
                      isSelected ? 'ring-2 ring-offset-2 ring-petrol scale-105' : 'opacity-85 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: opt.color }}
                    title={opt.label}
                  >
                    {isSelected && <Check className="w-4 h-4 text-bone stroke-[2.5]" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-stone-300">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              isLoading={isCreating}
            >
              Create Project
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ProjectsPage;

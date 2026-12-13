import React, { useState, useEffect } from 'react';
import { Save, CreditCard } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import Card from '../components/common/Card.jsx';
import Input from '../components/common/Input.jsx';
import Textarea from '../components/common/Textarea.jsx';
import Button from '../components/common/Button.jsx';
import Badge from '../components/common/Badge.jsx';

export const WorkspaceSettingsPage = () => {
  const { workspace, updateWorkspace, members } = useApp();

  const [name, setName] = useState(workspace?.name || '');
  const [description, setDescription] = useState(workspace?.description || '');
  const [slug, setSlug] = useState(workspace?.slug || '');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (workspace) {
      setName(workspace.name || '');
      setDescription(workspace.description || '');
      setSlug(workspace.slug || '');
    }
  }, [workspace]);

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsLoading(true);
    try {
      await updateWorkspace({
        name: name.trim(),
        description: description.trim(),
      });
    } catch (err) {
      // Handled in context
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 text-left max-w-3xl mx-auto">
      {/* Stepped Warm Stone Header */}
      <div className="bg-stone-100 border border-stone-400 rounded-[12px] p-6 sm:p-7 shadow-xs">
        <h1 className="text-3xl md:text-4xl font-display font-bold text-ink tracking-[-0.03em]">
          Workspace Settings
        </h1>
        <p className="text-sm text-ink-600 font-medium mt-1">
          Manage identity and plan allocation for {workspace?.name || 'your workspace'}.
        </p>
      </div>

      <form onSubmit={handleSaveSettings} className="space-y-6">
        <Card padding="none" tone="bone" elevation="sm">
          <div className="px-5 py-3.5 bg-stone-100 border-b border-stone-300 flex items-center justify-between">
            <h3 className="font-display font-bold text-sm text-ink">
              General Settings
            </h3>
            <Badge variant="petrol" size="sm">
              Owner Tier
            </Badge>
          </div>

          <div className="p-5 space-y-4">
            <Input
              label="Workspace Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Product Systems Studio"
              required
            />

            <Input
              label="Route Slug Identifier"
              value={slug}
              disabled
              helperText="Immutable URL slug assigned on creation."
            />

            <Textarea
              label="Workspace Purpose"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your team scope or focus..."
              rows={3}
            />
          </div>

          <div className="px-5 py-3.5 border-t border-stone-300 bg-stone-100 flex justify-end">
            <Button
              type="submit"
              variant="primary"
              size="sm"
              leftIcon={Save}
              isLoading={isLoading}
            >
              Save Workspace Changes
            </Button>
          </div>
        </Card>

        {/* Subscription & Tier — Deep Obsidian Plan Card */}
        <Card padding="none" tone="dark" elevation="md">
          <div className="px-5 py-3.5 border-b border-stone-500/30 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-petrol-200 stroke-[2]" />
              <h3 className="font-display font-bold text-sm text-bone">
                Plan &amp; Allocation
              </h3>
            </div>
            <Badge variant="petrol" size="sm">
              Active
            </Badge>
          </div>

          <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <span className="font-display font-bold capitalize text-xl text-bone">
                  {workspace?.plan || 'Starter'} Tier
                </span>
                <span className="text-xs text-stone-300">
                  &bull; Unlimited boards
                </span>
              </div>
              <p className="text-xs text-stone-300">
                Active seats: <strong className="text-petrol-200 font-mono">{members.length}</strong> members
              </p>
            </div>

            <Button variant="primary" size="sm">
              Manage Billing
            </Button>
          </div>
        </Card>
      </form>
    </div>
  );
};

export default WorkspaceSettingsPage;

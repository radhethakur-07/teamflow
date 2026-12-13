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
      {/* Enchanted Canopy Workspace Header Banner */}
      <div className="bg-forest-emerald-grad pattern-seigaiha-dark text-cream rounded-3xl p-6 sm:p-7 border-2 border-forest-950 shadow-elevated">
        <h1 className="text-3xl md:text-4xl font-display font-bold text-cream tracking-tight">
          Workspace{' '}
          <span className="font-editorial italic font-normal text-sakura-200 text-[1.12em]">
            Settings
          </span>
        </h1>
        <p className="text-sm text-peach-100/90 font-medium mt-1">
          Manage identity and plan allocation for {workspace?.name || 'your workspace'}.
        </p>
      </div>

      <form onSubmit={handleSaveSettings} className="space-y-6">
        {/* General Settings */}
        <Card padding="none" tone="postal" elevation="postal">
          <div className="px-5 py-3.5 bg-peach-cream-grad/75 border-b border-cream-300 flex items-center justify-between">
            <h3 className="font-display font-bold text-sm text-forest-900">
              General Settings
            </h3>
            <Badge variant="sakura" size="sm">
              Owner Tier
            </Badge>
          </div>

          <div className="p-5 space-y-4">
            <Input
              label="Workspace Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Acme Studio"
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
              placeholder="Describe your organization scope or mission..."
              rows={3}
            />
          </div>

          <div className="px-5 py-3.5 border-t border-cream-300 bg-cream-200/75 flex justify-end">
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

        {/* Subscription & Tier — Lush Forest Plan Banner Card */}
        <Card padding="none" tone="forest" elevation="lg">
          <div className="px-5 py-3.5 border-b border-sakura-200/20 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-sakura-200 stroke-[2]" />
              <h3 className="font-display font-bold text-sm text-cream">
                Plan &amp; Allocation
              </h3>
            </div>
            <Badge variant="peach" size="sm">
              Active
            </Badge>
          </div>

          <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <span className="font-display font-bold capitalize text-xl text-sakura-200">
                  {workspace?.plan || 'Starter'} Tier
                </span>
                <span className="text-xs text-peach-100/90">
                  &bull; Unlimited boards
                </span>
              </div>
              <p className="text-xs text-cream/85">
                Active seats: <strong className="text-sakura-200 font-mono">{members.length}</strong> members
              </p>
            </div>

            <Button variant="sakura" size="sm">
              Manage Billing
            </Button>
          </div>
        </Card>
      </form>
    </div>
  );
};

export default WorkspaceSettingsPage;

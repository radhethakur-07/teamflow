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
      {/* Header */}
      <div className="pb-5 border-b-2 border-ink">
        <h1 className="text-2xl md:text-3xl font-display uppercase text-ink tracking-tight">
          Workspace Settings
        </h1>
        <p className="text-xs font-mono font-medium text-ink-600 mt-1">
          ORGANIZATION GOVERNANCE FOR {(workspace?.name || 'WORKSPACE').toUpperCase()}
        </p>
      </div>

      <form onSubmit={handleSaveSettings} className="space-y-6">
        {/* General Settings */}
        <Card padding="none" elevation="md">
          <div className="px-5 py-3.5 bg-ochre-100 border-b-2 border-ink flex items-center justify-between">
            <h3 className="font-heading font-extrabold uppercase text-xs tracking-wider text-ink">
              Workspace Specification
            </h3>
            <Badge variant="signal" size="sm">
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

          <div className="px-5 py-3.5 border-t-2 border-ink bg-paper-50 flex justify-end">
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

        {/* Subscription & Tier */}
        <Card padding="none" elevation="md">
          <div className="px-5 py-3.5 bg-forest-100 border-b-2 border-ink flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-ink stroke-[2.5]" />
              <h3 className="font-heading font-extrabold uppercase text-xs tracking-wider text-ink">
                Plan & Allocation
              </h3>
            </div>
            <Badge variant="forest" size="sm">
              Active
            </Badge>
          </div>

          <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <span className="font-display uppercase text-base text-ink">
                  {workspace?.plan || 'Starter'} Tier
                </span>
                <span className="text-[11px] font-mono text-ink-600 font-bold">
                  // UNLIMITED BOARDS
                </span>
              </div>
              <p className="text-xs font-mono text-ink-600">
                Active seats: <strong className="text-ink">{members.length}</strong> members
              </p>
            </div>

            <Button variant="secondary" size="sm">
              Manage Billing
            </Button>
          </div>
        </Card>
      </form>
    </div>
  );
};

export default WorkspaceSettingsPage;

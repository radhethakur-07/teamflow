import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Plus, X, CheckCircle2, Users, Layers, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import Button from '../components/common/Button.jsx';
import Input from '../components/common/Input.jsx';
import { BrandEmblem } from '../components/common/BrandEmblem.jsx';

export const OnboardingPage = () => {
  const { createWorkspace, inviteMember } = useApp();
  const toast = useToast();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [workspaceName, setWorkspaceName] = useState('');
  const [domain, setDomain] = useState('');
  const [teamSize, setTeamSize] = useState('2–10 people');
  const [newEmail, setNewEmail] = useState('');
  const [inviteEmails, setInviteEmails] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleCreateWorkspace = async (e) => {
    e.preventDefault();
    if (!workspaceName.trim()) {
      toast.error('Enter a name for your workspace.');
      return;
    }

    setLoading(true);
    try {
      await createWorkspace({
        name: workspaceName.trim(),
        description: `${teamSize}${domain.trim() ? ` · ${domain.trim()}` : ''}`,
      });
      setStep(2);
    } catch {
      // Handled in AppContext
    } finally {
      setLoading(false);
    }
  };

  const handleAddInvite = () => {
    const trimmed = newEmail.trim().toLowerCase();
    if (!trimmed || !trimmed.includes('@')) {
      toast.error('Enter a valid email address.');
      return;
    }
    if (inviteEmails.includes(trimmed)) {
      toast.info('That email is already listed.');
      return;
    }
    setInviteEmails((prev) => [...prev, trimmed]);
    setNewEmail('');
  };

  const handleDispatchInvites = async () => {
    if (inviteEmails.length === 0) {
      setStep(3);
      return;
    }

    setLoading(true);
    try {
      await Promise.allSettled(
        inviteEmails.map((em) => inviteMember(em, 'Member'))
      );
      setStep(3);
    } finally {
      setLoading(false);
    }
  };

  const handleLaunch = () => {
    navigate('/dashboard', { replace: true });
  };

  return (
    <div className="min-h-screen bg-bone text-ink flex flex-col justify-between p-4 sm:p-8 lg:p-12">
      <header className="max-w-5xl w-full mx-auto flex items-center justify-between border-b border-stone-400 pb-4">
        <div className="flex items-center gap-3">
          <BrandEmblem size={40} />
          <span className="font-display font-bold text-xl text-ink">
            TeamFlow Setup
          </span>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-petrol font-medium">
          Step 0{step} of 03
        </span>
      </header>

      <main className="max-w-5xl w-full mx-auto my-8 grid grid-cols-1 lg:grid-cols-12 border border-stone-400 rounded-[12px] bg-stone-50 shadow-soft overflow-hidden">
        <aside className="lg:col-span-5 bg-ink text-bone p-7 sm:p-9 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-stone-400">
          <div className="space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-petrol-200 block">
              Workspace Setup
            </span>
            <h2 className="font-display font-bold text-3xl text-bone tracking-[-0.03em] leading-tight">
              Configure your team base in three quick steps.
            </h2>
          </div>

          <div className="my-8 space-y-2.5">
            {[
              { num: 1, title: 'Name your studio', Icon: Layers },
              { num: 2, title: 'Invite collaborators', Icon: Users },
              { num: 3, title: 'Open dashboard', Icon: Sparkles },
            ].map(({ num, title, Icon }) => {
              const active = step === num;
              const complete = step > num;
              return (
                <div
                  key={num}
                  className={`flex items-center gap-3 px-4 py-3 rounded-[8px] border transition-colors ${
                    active
                      ? 'bg-vermilion border-vermilion text-bone font-semibold'
                      : complete
                      ? 'bg-ink-800 border-stone-500/40 text-bone'
                      : 'border-stone-500/25 text-stone-400'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-medium">{title}</span>
                  {complete && <CheckCircle2 className="w-4 h-4 ml-auto text-petrol-200" />}
                </div>
              );
            })}
          </div>

          <p className="text-xs text-stone-400 font-mono">
            Settings can be adjusted later inside Workspace Settings.
          </p>
        </aside>

        <section className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
          {step === 1 && (
            <form onSubmit={handleCreateWorkspace} className="space-y-6">
              <div>
                <h1 className="font-display font-bold text-3xl text-ink tracking-[-0.03em]">
                  Name your studio workspace
                </h1>
                <p className="text-sm text-ink-600 mt-1">
                  Projects, Kanban boards, shared calendars, and team rooms stay organized inside one workspace.
                </p>
              </div>

              <Input
                label="Workspace Name"
                value={workspaceName}
                onChange={(e) => setWorkspaceName(e.target.value)}
                placeholder="e.g. Product Systems Group"
                required
              />

              <Input
                label="Team Focus (Optional)"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                placeholder="e.g. Web platform & release QA"
              />

              <div className="space-y-2">
                <label className="block text-xs font-semibold text-ink-700">
                  Team Size
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {['Just me', '2–10 people', '11–50 people', '50+ people'].map((size) => {
                    const selected = teamSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setTeamSize(size)}
                        className={`py-2.5 px-3 rounded-[8px] text-xs font-semibold border text-left transition-colors ${
                          selected
                            ? 'bg-ink border-ink text-bone'
                            : 'bg-stone-100 border-stone-300 text-ink hover:bg-stone-200'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                isLoading={loading}
                endIcon={<ArrowRight className="w-4 h-4" />}
              >
                Save Workspace &amp; Continue
              </Button>
            </form>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display font-bold text-3xl text-ink tracking-[-0.03em]">
                  Invite collaborators
                </h1>
                <p className="text-sm text-ink-600 mt-1">
                  Send invites now, or skip ahead and add contributors from Team Members anytime.
                </p>
              </div>

              <div className="flex gap-2 items-end">
                <div className="flex-1">
                  <Input
                    label="Teammate Email"
                    type="email"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddInvite();
                      }
                    }}
                    placeholder="colleague@studio.com"
                  />
                </div>
                <Button
                  type="button"
                  variant="petrol"
                  size="md"
                  onClick={handleAddInvite}
                  startIcon={<Plus className="w-4 h-4" />}
                >
                  Add
                </Button>
              </div>

              {inviteEmails.length > 0 && (
                <div className="border border-stone-300 rounded-[8px] divide-y divide-stone-300 bg-stone-100">
                  {inviteEmails.map((em) => (
                    <div key={em} className="px-4 py-2.5 flex items-center justify-between text-xs font-medium text-ink">
                      <span>{em}</span>
                      <button
                        type="button"
                        onClick={() => setInviteEmails((prev) => prev.filter((item) => item !== em))}
                        className="text-ink-500 hover:text-vermilion p-1"
                        aria-label={`Remove ${em}`}
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setStep(1)}
                  startIcon={<ArrowLeft className="w-4 h-4" />}
                >
                  Back
                </Button>
                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => setStep(3)}
                  >
                    Skip for now
                  </Button>
                  <Button
                    type="button"
                    variant="primary"
                    isLoading={loading}
                    onClick={handleDispatchInvites}
                    endIcon={<ArrowRight className="w-4 h-4" />}
                  >
                    {inviteEmails.length > 0 ? 'Send Invites' : 'Continue'}
                  </Button>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="bg-petrol-100 border border-petrol/25 rounded-[12px] p-7 space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-petrol font-medium block">
                  Ready to Go
                </span>
                <h1 className="font-display font-bold text-3xl text-ink">
                  {workspaceName || 'Your Workspace'} is ready.
                </h1>
                <p className="text-sm text-ink-700">
                  Boards, team rooms, calendars, and member settings are configured.
                </p>
              </div>

              <Button
                type="button"
                variant="primary"
                size="lg"
                fullWidth
                onClick={handleLaunch}
                endIcon={<ArrowRight className="w-4 h-4" />}
              >
                Open Dashboard
              </Button>
            </div>
          )}
        </section>
      </main>

      <footer className="max-w-5xl w-full mx-auto text-xs text-ink-500 flex justify-between pt-2">
        <span>TeamFlow Studio</span>
        <span>You can update workspace settings anytime.</span>
      </footer>
    </div>
  );
};

export default OnboardingPage;

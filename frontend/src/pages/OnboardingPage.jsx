import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Plus, X, CheckCircle2, Users, Layers, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import Button from '../components/common/Button.jsx';
import Input from '../components/common/Input.jsx';
import { BrandMark, SakuraCrest, BotanicalCanopyScene } from '../components/common/BotanicalMotifs.jsx';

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
      toast.error('Please enter a name for your workspace.');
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
      // Handled by context toast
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
      toast.info('That email is already listed below.');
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
    <div className="min-h-screen mat-washi text-charcoal flex flex-col justify-between p-4 sm:p-8 lg:p-12">
      {/* Top Architectural Header */}
      <header className="max-w-5xl w-full mx-auto flex items-center justify-between border-b-2 border-forest-900 pb-4">
        <div className="flex items-center gap-3">
          <BrandMark size={34} variant="forest" />
          <span className="font-display font-bold text-xl text-forest-900">
            TeamFlow Setup
          </span>
        </div>
        <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-forest-700 font-bold">
          <span>Step 0{step} of 03</span>
        </div>
      </header>

      {/* Main Split Card */}
      <main className="max-w-5xl w-full mx-auto my-8 grid grid-cols-1 lg:grid-cols-12 border-2 border-forest-900 bg-cream-50">
        {/* Left Botanical Contrast Slab */}
        <aside className="lg:col-span-5 mat-forest-lacquer text-cream p-7 sm:p-9 flex flex-col justify-between border-b-2 lg:border-b-0 lg:border-r-2 border-forest-900">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <SakuraCrest size={18} />
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-sakura-200 font-bold">
                Workspace Calibration
              </span>
            </div>
            <h2 className="font-display font-bold text-3xl text-cream leading-tight">
              Set the foundation <em className="font-editorial italic font-normal text-sakura-200">once</em>.
            </h2>
          </div>

          {/* Flat Ruled Progress Checklist — Zero Pills */}
          <div className="my-8 space-y-3">
            {[
              { num: 1, title: 'Name your studio', Icon: Layers },
              { num: 2, title: 'Invite teammates', Icon: Users },
              { num: 3, title: 'Enter dashboard', Icon: Sparkles },
            ].map(({ num, title, Icon }) => {
              const active = step === num;
              const complete = step > num;
              return (
                <div
                  key={num}
                  className={`flex items-center gap-3 px-4 py-3 border transition-colors ${
                    active
                      ? 'mat-sakura-petal border-forest-950 text-forest-900 font-bold'
                      : complete
                      ? 'bg-forest-950/50 border-cream/25 text-cream'
                      : 'border-cream/15 text-cream/70'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="text-xs uppercase tracking-[0.06em]">{title}</span>
                  {complete && <CheckCircle2 className="w-4 h-4 ml-auto text-sakura-300" />}
                </div>
              );
            })}
          </div>

          <div className="shape-arch border border-cream/25 bg-forest-950/60 overflow-hidden h-36">
            <BotanicalCanopyScene className="w-full h-full object-cover" />
          </div>
        </aside>

        {/* Right Interactive Setup Step */}
        <section className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
          {step === 1 && (
            <form onSubmit={handleCreateWorkspace} className="space-y-6">
              <div>
                <h1 className="font-display font-bold text-3xl text-forest-900">
                  Name your studio workspace
                </h1>
                <p className="text-sm text-ink-600 mt-1">
                  All projects, boards, schedules, and chat channels live cleanly inside this studio.
                </p>
              </div>

              <Input
                label="Workspace Name"
                value={workspaceName}
                onChange={(e) => setWorkspaceName(e.target.value)}
                placeholder="e.g. Autumn Editorial Studio"
                required
              />

              <Input
                label="Studio Website or Focus (Optional)"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                placeholder="e.g. Brand design & print"
              />

              <div className="space-y-2">
                <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-forest-900">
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
                        className={`py-2.5 px-3 text-xs font-bold border-[1.5px] text-left transition-colors ${
                          selected
                            ? 'bg-forest-900 border-forest-900 text-cream'
                            : 'bg-cream-50 border-forest-900/25 text-forest-900 hover:bg-sakura-100'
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
                variant="forest"
                size="lg"
                fullWidth
                isLoading={loading}
                endIcon={<ArrowRight className="w-4 h-4" />}
              >
                Save Studio &amp; Continue
              </Button>
            </form>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display font-bold text-3xl text-forest-900">
                  Bring your collaborators
                </h1>
                <p className="text-sm text-ink-600 mt-1">
                  Send invitations now, or jump straight into your workspace and invite people later.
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
                  variant="sakura"
                  size="md"
                  onClick={handleAddInvite}
                  startIcon={<Plus className="w-4 h-4" />}
                >
                  Add
                </Button>
              </div>

              {inviteEmails.length > 0 && (
                <div className="border-[1.5px] border-forest-900/25 divide-y divide-forest-900/15 bg-cream-100">
                  {inviteEmails.map((em) => (
                    <div key={em} className="px-4 py-2.5 flex items-center justify-between text-xs font-medium text-forest-900">
                      <span>{em}</span>
                      <button
                        type="button"
                        onClick={() => setInviteEmails((prev) => prev.filter((item) => item !== em))}
                        className="text-ink-500 hover:text-crimson p-1"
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
                    variant="outline"
                    onClick={() => setStep(3)}
                  >
                    Skip for now
                  </Button>
                  <Button
                    type="button"
                    variant="forest"
                    isLoading={loading}
                    onClick={handleDispatchInvites}
                    endIcon={<ArrowRight className="w-4 h-4" />}
                  >
                    {inviteEmails.length > 0 ? 'Send Invitations' : 'Continue'}
                  </Button>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="mat-peach-plaster border-2 border-forest-900 shape-leaf p-7 space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-forest-900 font-bold">
                  Ready to Begin
                </span>
                <h1 className="font-display font-bold text-3xl text-forest-900">
                  {workspaceName || 'Your Workspace'} is live.
                </h1>
                <p className="text-sm text-ink-800">
                  Your boards, schedules, member roster, and chat rooms are configured and waiting.
                </p>
              </div>

              <Button
                type="button"
                variant="forest"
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
        <span>You can change workspace settings anytime.</span>
      </footer>
    </div>
  );
};

export default OnboardingPage;

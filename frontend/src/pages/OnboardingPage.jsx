import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Plus, Trash2 } from 'lucide-react';
import { useToast } from '../context/ToastContext.jsx';
import Input from '../components/common/Input.jsx';
import Button from '../components/common/Button.jsx';
import Select from '../components/common/Select.jsx';

export const OnboardingPage = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const [step, setStep] = useState(1);
  const [workspaceName, setWorkspaceName] = useState('Acme Product Studio');
  const [teamSize, setTeamSize] = useState('5-15');
  const [domain, setDomain] = useState('Product Design & Engineering');
  const [inviteEmails, setInviteEmails] = useState([
    'alex@teamflow.app',
    'maya@teamflow.app',
  ]);
  const [newEmail, setNewEmail] = useState('');

  const handleAddInvite = () => {
    if (newEmail.trim() && !inviteEmails.includes(newEmail.trim())) {
      setInviteEmails([...inviteEmails, newEmail.trim()]);
      setNewEmail('');
    }
  };

  const handleRemoveInvite = (emailToRemove) => {
    setInviteEmails(inviteEmails.filter((e) => e !== emailToRemove));
  };

  const handleFinish = () => {
    toast.success(`Workspace "${workspaceName}" configured.`);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-paper-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-xl space-y-6">
        {/* Tactile Clay Step Pill Strip */}
        <div className="grid grid-cols-3 gap-2.5 p-1.5 bg-paper-100 border-2 border-ink rounded-2xl shadow-clay-well">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`py-2.5 px-3 rounded-xl border-2 border-ink flex items-center justify-center gap-2 font-mono text-xs font-bold uppercase transition-all ${
                s === step
                  ? 'bg-ochre-400 text-ink shadow-clay-xs -translate-y-[1px]'
                  : s < step
                  ? 'bg-forest-500 text-white shadow-clay-xs'
                  : 'bg-white text-ink-500'
              }`}
            >
              {s < step ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : <span>0{s}</span>}
              <span className="hidden sm:inline">
                {s === 1 ? 'Workspace' : s === 2 ? 'Profile' : 'Invites'}
              </span>
            </div>
          ))}
        </div>

        <div className="bg-white border-2 border-ink rounded-3xl shadow-clay-xl overflow-hidden">
          <div className="px-6 py-5 bg-ochre-100 border-b-2 border-ink text-left">
            <h1 className="text-2xl font-display uppercase text-ink tracking-tight">
              {step === 1 && 'Name your workspace'}
              {step === 2 && 'Configure team structure'}
              {step === 3 && 'Invite collaborators'}
            </h1>
            <p className="text-xs font-mono font-medium text-ink-600 mt-1">
              STEP {step} OF 3 — Editable anytime under Workspace Settings.
            </p>
          </div>

          <div className="p-6 sm:p-8 space-y-6 text-left">
            {/* STEP 1 */}
            {step === 1 && (
              <div className="space-y-4">
                <Input
                  label="Workspace Name"
                  placeholder="e.g. Acme Product Studio"
                  value={workspaceName}
                  onChange={(e) => setWorkspaceName(e.target.value)}
                  autoFocus
                />

                <div className="space-y-1.5">
                  <label className="block text-[11px] font-heading font-bold uppercase tracking-wider text-ink">
                    Workspace Route Slug
                  </label>
                  <div className="flex border-2 border-ink rounded-2xl overflow-hidden bg-paper-50 shadow-clay-well text-xs font-mono">
                    <span className="px-3.5 py-2.5 text-ink-600 bg-paper-100 border-r-2 border-ink font-bold">
                      teamflow.app/
                    </span>
                    <input
                      type="text"
                      readOnly
                      value={workspaceName.toLowerCase().replace(/[^a-z0-9]/g, '-')}
                      className="flex-1 px-3 py-2.5 bg-transparent text-ink font-bold focus:outline-none"
                    />
                  </div>
                </div>

                <Button
                  variant="primary"
                  size="md"
                  className="w-full mt-4"
                  rightIcon={ArrowRight}
                  onClick={() => setStep(2)}
                  disabled={!workspaceName.trim()}
                >
                  Continue to Team Profile
                </Button>
              </div>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <div className="space-y-4">
                <Select
                  label="Primary Discipline"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  options={[
                    { value: 'Product Design & Engineering', label: 'Product Design & Engineering' },
                    { value: 'Creative Agency & Studio', label: 'Creative Agency & Studio' },
                    { value: 'Marketing & Brand Strategy', label: 'Marketing & Brand Strategy' },
                    { value: 'Startup & Venture Team', label: 'Startup & Venture Team' },
                  ]}
                />

                <Select
                  label="Team Headcount"
                  value={teamSize}
                  onChange={(e) => setTeamSize(e.target.value)}
                  options={[
                    { value: '1-5', label: '1 - 5 teammates' },
                    { value: '5-15', label: '5 - 15 teammates' },
                    { value: '15-50', label: '15 - 50 teammates' },
                    { value: '50+', label: '50+ teammates' },
                  ]}
                />

                <div className="flex items-center gap-3 pt-2">
                  <Button variant="secondary" onClick={() => setStep(1)} className="flex-1">
                    Back
                  </Button>
                  <Button
                    variant="primary"
                    onClick={() => setStep(3)}
                    className="flex-1"
                    rightIcon={ArrowRight}
                  >
                    Continue to Invites
                  </Button>
                </div>
              </div>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="block text-[11px] font-heading font-bold uppercase tracking-wider text-ink">
                    Invite Teammates by Email
                  </label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="colleague@company.com"
                      value={newEmail}
                      onChange={(e) => setNewEmail(e.target.value)}
                      onKeyDown={(e) =>
                        e.key === 'Enter' && (e.preventDefault(), handleAddInvite())
                      }
                    />
                    <Button variant="secondary" onClick={handleAddInvite} leftIcon={Plus}>
                      Add
                    </Button>
                  </div>
                </div>

                {/* Pending Invites List */}
                <div className="space-y-2">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-ink-600 block">
                    Pending Queue ({inviteEmails.length})
                  </span>
                  <div className="divide-y-2 divide-ink border-2 border-ink rounded-2xl overflow-hidden bg-paper-50 shadow-clay-well">
                    {inviteEmails.map((email) => (
                      <div
                        key={email}
                        className="p-3 flex items-center justify-between text-xs text-ink"
                      >
                        <span className="font-mono font-bold">{email}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveInvite(email)}
                          className="text-ink hover:text-crimson-600 rounded-lg border border-transparent hover:border-ink p-1 transition-colors"
                          aria-label={`Remove ${email}`}
                        >
                          <Trash2 className="w-4 h-4 stroke-[2.25]" />
                        </button>
                      </div>
                    ))}
                    {inviteEmails.length === 0 && (
                      <div className="p-4 text-center text-xs font-mono text-ink-500">
                        No pending invites added.
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t-2 border-ink">
                  <Button variant="secondary" onClick={() => setStep(2)} className="flex-1">
                    Back
                  </Button>
                  <Button
                    variant="primary"
                    onClick={handleFinish}
                    className="flex-1"
                    rightIcon={ArrowRight}
                  >
                    Launch Workspace
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;

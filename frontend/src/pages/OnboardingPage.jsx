import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Plus, Trash2 } from 'lucide-react';
import { useToast } from '../context/ToastContext.jsx';
import Input from '../components/common/Input.jsx';
import Button from '../components/common/Button.jsx';
import Select from '../components/common/Select.jsx';
import { SakuraCrest, CherryBranchCorner } from '../components/common/BotanicalMotifs.jsx';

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
    <div className="relative overflow-hidden min-h-screen bg-washi-grain flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <CherryBranchCorner className="hidden lg:block absolute top-0 right-0 w-80 opacity-60" />

      <div className="relative sm:mx-auto sm:w-full sm:max-w-xl space-y-6">
        {/* Clean Step Progress Bar */}
        <div className="grid grid-cols-3 gap-2 p-1.5 bg-cream-200 border-2 border-forest-900 rounded-2xl shadow-postal-sm">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`py-2 px-3 rounded-xl flex items-center justify-center gap-2 text-xs font-bold transition-colors ${
                s === step
                  ? 'bg-forest-emerald-grad text-cream shadow-xs'
                  : s < step
                  ? 'bg-sakura-200 text-forest-900'
                  : 'text-forest-900/60'
              }`}
            >
              {s < step ? (
                <Check className="w-3.5 h-3.5 stroke-[2.5] text-forest-900" aria-hidden="true" />
              ) : (
                <span className="font-mono text-[11px]">{s}</span>
              )}
              <span className="hidden sm:inline">
                {s === 1 ? 'Workspace' : s === 2 ? 'Profile' : 'Invites'}
              </span>
            </div>
          ))}
        </div>

        <div className="bg-cream-50 border-2 border-forest-900 rounded-3xl shadow-postal overflow-hidden">
          <div className="h-2 w-full bg-gradient-to-r from-forest-900 via-sakura-200 to-peach-200" />
          <div className="px-6 py-5 bg-peach-cream-grad/75 border-b border-cream-300 text-left flex items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-display font-bold text-forest-900">
                {step === 1 && 'Name your workspace'}
                {step === 2 && 'Configure team structure'}
                {step === 3 && 'Invite collaborators'}
              </h1>
              <p className="text-xs text-forest-900/75 font-medium mt-1">
                Step {step} of 3 — Editable anytime in Workspace Settings.
              </p>
            </div>
            <SakuraCrest className="w-7 h-7 shrink-0" />
          </div>

          <div className="p-6 sm:p-8 space-y-6 text-left">
            {/* STEP 1 */}
            {step === 1 && (
              <div className="space-y-4">
                <Input
                  label="Workspace Name"
                  placeholder="e.g. Acme Product Studio…"
                  value={workspaceName}
                  onChange={(e) => setWorkspaceName(e.target.value)}
                  autoFocus
                />

                <div className="space-y-1.5">
                  <label className="block text-xs font-sans font-semibold text-charcoal-800">
                    Workspace Route Slug
                  </label>
                  <div className="flex border-2 border-forest-900/20 rounded-xl overflow-hidden bg-cream-50 text-xs font-mono">
                    <span className="px-3.5 py-2.5 text-forest-900 bg-cream-200 border-r border-cream-300 font-bold">
                      teamflow.app/
                    </span>
                    <input
                      type="text"
                      readOnly
                      value={workspaceName.toLowerCase().replace(/[^a-z0-9]/g, '-')}
                      className="flex-1 px-3 py-2.5 bg-transparent text-forest-900 font-medium focus:outline-none"
                    />
                  </div>
                </div>

                <Button
                  variant="primary"
                  size="md"
                  className="w-full mt-2"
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
                <div className="space-y-1.5">
                  <label className="block text-xs font-sans font-semibold text-charcoal-800">
                    Invite Teammates by Email
                  </label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="colleague@company.com…"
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
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-ink-500 block">
                    Pending Queue ({inviteEmails.length})
                  </span>
                  <div className="divide-y divide-cream-300 border border-cream-300 rounded-2xl overflow-hidden bg-peach-cream-grad/45">
                    {inviteEmails.map((email) => (
                      <div
                        key={email}
                        className="p-3 flex items-center justify-between text-xs text-charcoal"
                      >
                        <span className="font-mono">{email}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveInvite(email)}
                          className="text-ink-400 hover:text-crimson-600 rounded-lg p-1 transition-colors"
                          aria-label={`Remove ${email}`}
                        >
                          <Trash2 className="w-3.5 h-3.5 stroke-[2]" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <Button variant="secondary" onClick={() => setStep(2)} className="flex-1">
                    Back
                  </Button>
                  <Button
                    variant="primary"
                    onClick={handleFinish}
                    className="flex-1"
                    rightIcon={ArrowRight}
                  >
                    Enter TeamFlow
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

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
        {/* Clean Step Progress Bar */}
        <div className="grid grid-cols-3 gap-2 p-1.5 bg-paper-100 border border-paper-200 rounded-xl">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`py-2 px-3 rounded-lg flex items-center justify-center gap-2 text-xs font-medium transition-all ${
                s === step
                  ? 'bg-white text-ink font-semibold shadow-xs'
                  : s < step
                  ? 'bg-forest-50 text-forest-700'
                  : 'text-ink-500'
              }`}
            >
              {s < step ? (
                <Check className="w-3.5 h-3.5 stroke-[2.5] text-forest-600" />
              ) : (
                <span className="font-mono text-[11px]">{s}</span>
              )}
              <span className="hidden sm:inline">
                {s === 1 ? 'Workspace' : s === 2 ? 'Profile' : 'Invites'}
              </span>
            </div>
          ))}
        </div>

        <div className="bg-white border border-paper-200 rounded-2xl shadow-soft overflow-hidden">
          <div className="px-6 py-5 bg-paper-50/70 border-b border-paper-200 text-left">
            <h1 className="text-xl font-heading font-bold text-ink">
              {step === 1 && 'Name your workspace'}
              {step === 2 && 'Configure team structure'}
              {step === 3 && 'Invite collaborators'}
            </h1>
            <p className="text-xs text-ink-500 mt-1">
              Step {step} of 3 &mdash; Editable anytime in Workspace Settings.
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
                  <label className="block text-xs font-heading font-semibold text-ink-800">
                    Workspace Route Slug
                  </label>
                  <div className="flex border border-paper-200 rounded-lg overflow-hidden bg-paper-50 text-xs font-mono">
                    <span className="px-3.5 py-2.5 text-ink-500 bg-paper-100 border-r border-paper-200 font-medium">
                      teamflow.app/
                    </span>
                    <input
                      type="text"
                      readOnly
                      value={workspaceName.toLowerCase().replace(/[^a-z0-9]/g, '-')}
                      className="flex-1 px-3 py-2.5 bg-transparent text-ink font-medium focus:outline-none"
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
                  <label className="block text-xs font-heading font-semibold text-ink-800">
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
                <div className="space-y-1.5">
                  <span className="text-xs font-medium text-ink-500 block">
                    Pending Queue ({inviteEmails.length})
                  </span>
                  <div className="divide-y divide-paper-200 border border-paper-200 rounded-xl overflow-hidden bg-paper-50/50">
                    {inviteEmails.map((email) => (
                      <div
                        key={email}
                        className="p-3 flex items-center justify-between text-xs text-ink"
                      >
                        <span className="font-mono">{email}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveInvite(email)}
                          className="text-ink-400 hover:text-crimson-600 rounded-md p-1 transition-colors"
                          aria-label={`Remove ${email}`}
                        >
                          <Trash2 className="w-3.5 h-3.5 stroke-[2]" />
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

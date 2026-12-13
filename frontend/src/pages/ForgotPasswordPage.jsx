import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Mail,
  ArrowLeft,
  CheckCircle2,
  Lock,
  KeyRound,
  Eye,
  EyeOff,
  AlertCircle,
} from 'lucide-react';
import { useToast } from '../context/ToastContext.jsx';
import authService from '../services/authService.js';
import Input from '../components/common/Input.jsx';
import Button from '../components/common/Button.jsx';

export const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const toast = useToast();

  const [step, setStep] = useState('request'); // 'request' | 'reset' | 'completed'
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState('');

  const handleRequestReset = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsLoading(true);
    setFormError('');

    try {
      await authService.forgotPassword({ email });
      toast.success('Recovery verification code sent to your email.');
      setStep('reset');
    } catch (err) {
      setFormError(err.message || 'Failed to request password reset.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!otp || otp.length !== 6) {
      setFormError('Please enter the 6-digit verification code.');
      return;
    }

    if (!newPassword || newPassword.length < 8) {
      setFormError('New password must be at least 8 characters long.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setFormError('Passwords do not match. Please re-enter.');
      return;
    }

    setIsLoading(true);

    try {
      await authService.resetPassword({
        email,
        otp,
        newPassword,
      });

      toast.success('Password reset complete. You can now sign in.');
      setStep('completed');
    } catch (err) {
      setFormError(err.message || 'Invalid or expired recovery code.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-paper-50 flex flex-col justify-center py-8 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Peach Ceramic Recovery Panel */}
        <div className="hidden lg:flex lg:col-span-5 bg-peach-100 border-2 border-ink rounded-3xl shadow-clay-xl p-7 flex-col justify-between text-left">
          <div className="space-y-5">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <div className="w-11 h-11 bg-signal border-2 border-ink rounded-2xl shadow-clay-sm -rotate-3 group-hover:rotate-0 transition-transform text-ink flex items-center justify-center font-display text-lg">
                TF
              </div>
              <span className="font-display text-2xl uppercase text-ink tracking-tight">
                TeamFlow
              </span>
            </Link>

            <div className="space-y-2.5 pt-2">
              <span className="inline-block font-mono text-[10px] font-bold uppercase px-2.5 py-1 rounded-lg border-2 border-ink bg-white shadow-clay-xs">
                TOKEN ROTATION
              </span>
              <h2 className="text-3xl font-display uppercase text-ink leading-[1.03] tracking-tight">
                Secure key recovery.
              </h2>
              <p className="text-xs font-semibold text-ink-700 leading-relaxed">
                Receive a one-time hashed recovery token via Brevo email and restore access safely without losing active project states.
              </p>
            </div>
          </div>

          <div className="bg-white border-2 border-ink rounded-2xl p-4 shadow-clay-sm -rotate-1 space-y-1">
            <span className="font-mono text-[10px] font-bold uppercase text-signal-700 block">
              SECURITY CHECK
            </span>
            <p className="text-xs font-bold text-ink">
              Single-use 6-digit recovery code expires automatically after window timeout.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
          <div className="flex lg:hidden items-center justify-between">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="w-10 h-10 bg-signal border-2 border-ink rounded-xl shadow-clay-xs -rotate-3 text-ink flex items-center justify-center font-display text-lg">
                TF
              </div>
              <span className="font-display text-2xl uppercase text-ink tracking-tight">
                TeamFlow
              </span>
            </Link>
            <span className="font-mono text-[11px] font-bold uppercase px-2.5 py-1 rounded-xl border-2 border-ink bg-peach-100 shadow-clay-xs">
              AUTH // RECOVERY
            </span>
          </div>

          <div className="bg-white border-2 border-ink rounded-3xl shadow-clay-xl overflow-hidden">
            <div className="px-6 py-5 bg-peach-100 border-b-2 border-ink text-left flex items-center justify-between gap-3">
              <div>
                <h1 className="text-xl font-display uppercase text-ink tracking-tight">
                  {step === 'request'
                    ? 'Reset Password'
                    : step === 'reset'
                    ? 'Verify Recovery Code'
                    : 'Credentials Updated'}
                </h1>
                <p className="text-xs font-medium text-ink-700 mt-1">
                  {step === 'request'
                    ? 'Provide your account email to receive a 6-digit recovery token.'
                    : step === 'reset'
                    ? `Enter the 6-digit code sent to ${email} and set a new password.`
                    : 'Your password has been rotated cleanly.'}
                </p>
              </div>
              <span className="hidden sm:inline-block font-mono text-[10px] font-bold uppercase px-2.5 py-1 rounded-lg border-2 border-ink bg-white shadow-clay-xs shrink-0">
                RECOVERY
              </span>
            </div>

            <div className="p-6 sm:p-8 space-y-5 text-left">
              {formError && (
                <div className="p-3.5 bg-crimson-50 border-2 border-ink rounded-2xl shadow-clay-xs flex items-start gap-2.5 text-xs font-semibold text-crimson-700">
                  <AlertCircle className="w-4 h-4 text-crimson-600 shrink-0 mt-0.5 stroke-[2.5]" />
                  <div className="leading-relaxed">{formError}</div>
                </div>
              )}

            {step === 'request' && (
              <form onSubmit={handleRequestReset} className="space-y-4">
                <Input
                  label="Work Email"
                  type="email"
                  leftIcon={Mail}
                  placeholder="jane@company.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (formError) setFormError('');
                  }}
                  required
                  autoFocus
                />

                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  isLoading={isLoading}
                  className="w-full"
                >
                  Send Recovery Code
                </Button>
              </form>
            )}

            {step === 'reset' && (
              <form onSubmit={handleResetPassword} className="space-y-4">
                <Input
                  label="6-Digit Recovery Code"
                  type="text"
                  placeholder="123456"
                  maxLength={6}
                  leftIcon={KeyRound}
                  value={otp}
                  onChange={(e) => {
                    const cleaned = e.target.value.replace(/\D/g, '').slice(0, 6);
                    setOtp(cleaned);
                    if (formError) setFormError('');
                  }}
                  className="font-mono tracking-[0.25em] text-base font-bold"
                  required
                  autoFocus
                />

                <Input
                  label="New Password"
                  type={showPassword ? 'text' : 'password'}
                  leftIcon={Lock}
                  placeholder="Minimum 8 characters"
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    if (formError) setFormError('');
                  }}
                  rightElement={
                    <button
                      type="button"
                      tabIndex={-1}
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-ink hover:text-signal transition-colors focus:outline-none p-1"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4 stroke-[2.25]" />
                      ) : (
                        <Eye className="w-4 h-4 stroke-[2.25]" />
                      )}
                    </button>
                  }
                  required
                />

                <Input
                  label="Confirm New Password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  leftIcon={Lock}
                  placeholder="Re-enter password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (formError) setFormError('');
                  }}
                  rightElement={
                    <button
                      type="button"
                      tabIndex={-1}
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="text-ink hover:text-signal transition-colors focus:outline-none p-1"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-4 h-4 stroke-[2.25]" />
                      ) : (
                        <Eye className="w-4 h-4 stroke-[2.25]" />
                      )}
                    </button>
                  }
                  required
                />

                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  isLoading={isLoading}
                  className="w-full"
                >
                  Reset Password
                </Button>
              </form>
            )}

            {step === 'completed' && (
              <div className="text-center space-y-4 py-2">
                <div className="w-12 h-12 bg-forest-500 border-2 border-ink rounded-2xl shadow-clay-sm -rotate-3 text-white flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display text-base uppercase text-ink">
                    Password Updated
                  </h4>
                  <p className="text-xs font-medium text-ink-600">
                    Your credentials have been reset. Sign in to resume work.
                  </p>
                </div>
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => navigate('/login')}
                  className="w-full"
                >
                  Sign In to Workspace
                </Button>
              </div>
            )}

            <div className="text-center pt-4 border-t-2 border-ink">
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-ink hover:text-signal transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Back to Sign In</span>
              </Link>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;

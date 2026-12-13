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
    <div className="min-h-screen bg-paper-50 flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Calm Recovery Info Panel */}
        <div className="hidden lg:flex lg:col-span-5 bg-paper-100/80 border border-paper-200 rounded-2xl p-8 flex-col justify-between text-left min-h-[420px]">
          <div className="space-y-6">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-9 h-9 bg-signal rounded-lg text-white flex items-center justify-center font-heading font-bold text-base shadow-xs">
                TF
              </div>
              <span className="font-heading font-bold text-xl text-ink tracking-tight">
                TeamFlow
              </span>
            </Link>

            <div className="space-y-2.5">
              <h2 className="text-2xl font-heading font-bold text-ink leading-snug">
                Secure account recovery
              </h2>
              <p className="text-sm text-ink-600 leading-relaxed">
                We&apos;ll send a single-use 6-digit code via Brevo transactional email so you can rotate your password safely.
              </p>
            </div>
          </div>

          <div className="bg-white border border-paper-200 rounded-xl p-4 shadow-xs">
            <p className="text-xs font-heading font-semibold text-ink">
              Token protection
            </p>
            <p className="text-xs text-ink-500 mt-1 leading-relaxed">
              Recovery codes are stored hashed on the server and expire automatically after use.
            </p>
          </div>
        </div>

        {/* Right Card */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
          <div className="flex lg:hidden items-center justify-between">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-8 h-8 bg-signal rounded-lg text-white flex items-center justify-center font-heading font-bold text-sm">
                TF
              </div>
              <span className="font-heading font-bold text-xl text-ink tracking-tight">
                TeamFlow
              </span>
            </Link>
          </div>

          <div className="bg-white border border-paper-200 rounded-2xl shadow-soft overflow-hidden">
            <div className="px-6 py-5 border-b border-paper-200 bg-paper-50/60 text-left">
              <h1 className="text-xl font-heading font-bold text-ink">
                {step === 'request'
                  ? 'Reset your password'
                  : step === 'reset'
                  ? 'Verify recovery code'
                  : 'Password updated'}
              </h1>
              <p className="text-xs text-ink-500 mt-1">
                {step === 'request'
                  ? 'Enter your account email to receive a 6-digit recovery code.'
                  : step === 'reset'
                  ? `Enter the 6-digit code sent to ${email} and set a new password.`
                  : 'Your password has been updated cleanly.'}
              </p>
            </div>

            <div className="p-6 sm:p-8 space-y-5 text-left">
              {formError && (
                <div className="p-3.5 bg-crimson-50 border border-crimson-200 rounded-xl flex items-start gap-2.5 text-xs font-medium text-crimson-700">
                  <AlertCircle className="w-4 h-4 text-crimson-600 shrink-0 mt-0.5 stroke-[2]" />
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
                    className="font-mono tracking-[0.25em] text-base font-semibold"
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
                        className="text-ink-400 hover:text-ink transition-colors focus:outline-none p-1"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4 stroke-[2]" />
                        ) : (
                          <Eye className="w-4 h-4 stroke-[2]" />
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
                        className="text-ink-400 hover:text-ink transition-colors focus:outline-none p-1"
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="w-4 h-4 stroke-[2]" />
                        ) : (
                          <Eye className="w-4 h-4 stroke-[2]" />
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
                  <div className="w-11 h-11 bg-forest-50 text-forest-600 rounded-xl flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6 stroke-[2]" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-heading font-bold text-base text-ink">
                      Password Updated
                    </h4>
                    <p className="text-xs text-ink-600">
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

              <div className="text-center pt-4 border-t border-paper-200">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-600 hover:text-signal transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5 stroke-[2]" />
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

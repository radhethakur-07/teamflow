import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Mail, Lock, KeyRound, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import Button from '../components/common/Button.jsx';
import Input from '../components/common/Input.jsx';
import { BrandEmblem } from '../components/common/BrandEmblem.jsx';

export const ForgotPasswordPage = () => {
  const { forgotPassword, resetPassword } = useAuth();
  const toast = useToast();

  const [step, setStep] = useState('request');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRequestSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim()) {
      setError('Enter the email address connected to your TeamFlow account.');
      return;
    }

    setLoading(true);
    try {
      await forgotPassword({ email: email.trim() });
      setStep('reset');
      toast.success('If this email is registered, a recovery code has been sent.');
    } catch (err) {
      setError(err?.message || 'Unable to send recovery code.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!otp.trim() || otp.trim().length < 6) {
      setError('Enter the 6-digit recovery code sent to your inbox.');
      return;
    }
    if (newPassword.length < 8) {
      setError('Choose a new password with at least 8 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match. Re-enter both fields cleanly.');
      return;
    }

    setLoading(true);
    try {
      await resetPassword({
        email: email.trim(),
        otp: otp.trim(),
        newPassword,
      });
      setStep('completed');
      toast.success('Password updated successfully.');
    } catch (err) {
      setError(err?.message || 'Invalid recovery code or expired request.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-bone text-ink">
      <aside className="lg:col-span-5 bg-ink text-bone p-6 sm:p-10 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-stone-400">
        <Link to="/" className="flex items-center gap-3">
          <BrandEmblem size={44} variant="light" />
          <span className="font-display font-bold text-2xl tracking-tight text-bone">
            TeamFlow
          </span>
        </Link>

        <div className="my-10 space-y-5">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-petrol-200 block">
            Account Recovery
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-bone tracking-[-0.03em] leading-[1.06]">
            Restore safe workspace access in two verified steps.
          </h2>
          <p className="text-sm text-stone-300 leading-relaxed max-w-sm">
            Single-use codes expire automatically so your workspace credentials stay protected.
          </p>
        </div>

        <p className="border-t border-stone-500/30 pt-5 text-xs text-stone-400 font-mono">
          Need help? Contact your workspace owner.
        </p>
      </aside>

      <main className="lg:col-span-7 flex flex-col justify-center px-6 sm:px-12 lg:px-20 py-12">
        <div className="w-full max-w-md mx-auto space-y-7">
          <div className="flex items-center justify-between border-b border-stone-300 pb-4">
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-petrol hover:text-ink transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Sign In</span>
            </Link>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-500 font-medium">
              {step === 'request'
                ? '01 · Send Code'
                : step === 'reset'
                ? '02 · New Password'
                : '03 · Restored'}
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-ink tracking-[-0.03em]">
              {step === 'request' && 'Reset your password'}
              {step === 'reset' && 'Choose a new password'}
              {step === 'completed' && 'Password updated'}
            </h1>
            <p className="text-sm text-ink-600">
              {step === 'request' &&
                'We will email a single-use 6-digit recovery code so you can choose a new password.'}
              {step === 'reset' &&
                `Enter the 6-digit code sent to ${email} and confirm your new password below.`}
              {step === 'completed' &&
                'Your password has been saved cleanly. You can sign in right away.'}
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="border border-vermilion/40 bg-vermilion-50 rounded-[8px] p-3.5 text-xs font-medium text-vermilion-800"
            >
              {error}
            </div>
          )}

          {step === 'request' && (
            <form onSubmit={handleRequestSubmit} className="space-y-5" noValidate>
              <Input
                label="Account Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@studio.com"
                leadingIcon={<Mail className="w-4 h-4" />}
                required
              />
              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                isLoading={loading}
                endIcon={<ArrowRight className="w-4 h-4" />}
              >
                Send Recovery Code
              </Button>
            </form>
          )}

          {step === 'reset' && (
            <form onSubmit={handleResetSubmit} className="space-y-4" noValidate>
              <Input
                label="6-Digit Recovery Code"
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                placeholder="000000"
                leadingIcon={<KeyRound className="w-4 h-4" />}
                className="font-mono tracking-[0.26em] text-base font-bold"
                required
              />

              <Input
                label="New Password"
                type={showPassword ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Minimum 8 characters"
                leadingIcon={<Lock className="w-4 h-4" />}
                trailingElement={
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="text-ink-500 hover:text-ink p-1"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                }
                required
              />

              <Input
                label="Confirm Password"
                type={showConfirmPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
                leadingIcon={<Lock className="w-4 h-4" />}
                trailingElement={
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    className="text-ink-500 hover:text-ink p-1"
                    aria-label={showConfirmPassword ? 'Hide confirmation password' : 'Show confirmation password'}
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                }
                required
              />

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                isLoading={loading}
                endIcon={<ArrowRight className="w-4 h-4" />}
              >
                Save New Password
              </Button>
            </form>
          )}

          {step === 'completed' && (
            <div className="border border-petrol/30 bg-petrol-100 rounded-[12px] p-6 space-y-5">
              <div className="flex items-center gap-3 text-petrol-900">
                <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                <p className="font-display font-bold text-lg">
                  Ready to return to TeamFlow
                </p>
              </div>
              <Button
                as={Link}
                to="/login"
                variant="primary"
                size="lg"
                fullWidth
                endIcon={<ArrowRight className="w-4 h-4" />}
              >
                Sign In Now
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ForgotPasswordPage;

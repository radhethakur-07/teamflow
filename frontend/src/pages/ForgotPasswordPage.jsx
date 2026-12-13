import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Mail, Lock, KeyRound, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import Button from '../components/common/Button.jsx';
import Input from '../components/common/Input.jsx';
import {
  BrandMark,
  SakuraCrest,
  BotanicalCanopyScene,
} from '../components/common/BotanicalMotifs.jsx';

export const ForgotPasswordPage = () => {
  const { forgotPassword, resetPassword } = useAuth();
  const toast = useToast();

  const [step, setStep] = useState('request'); // 'request' | 'reset' | 'completed'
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
      toast.success('If this email is registered, we have sent a recovery code.');
    } catch (err) {
      setError(err?.message || 'Unable to process recovery request.');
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
      toast.success('Your password has been updated.');
    } catch (err) {
      setError(err?.message || 'Invalid recovery code or expired request.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 mat-washi text-charcoal">
      {/* Left Botanical Recovery Sanctuary */}
      <aside className="lg:col-span-5 mat-forest-lacquer text-cream p-6 sm:p-10 lg:p-12 flex flex-col justify-between border-b-2 lg:border-b-0 lg:border-r-2 border-forest-950 relative overflow-hidden">
        <Link to="/" className="flex items-center gap-3">
          <BrandMark size={36} variant="sakura" />
          <span className="font-display font-bold text-2xl tracking-tight text-cream">
            TeamFlow
          </span>
        </Link>

        <div className="my-10 max-w-sm mx-auto w-full">
          <div className="shape-chamfer border-2 border-cream/30 bg-forest-950/60 overflow-hidden aspect-[4/4]">
            <BotanicalCanopyScene className="w-full h-full object-cover" />
          </div>
          <div className="-mt-8 mx-4 relative z-10 mat-moss-stone border-2 border-forest-950 p-4 text-ink-900">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] font-bold">
              Account Recovery
            </p>
            <p className="font-display font-bold text-lg mt-0.5 leading-snug">
              Regain safe access in just two quick steps.
            </p>
          </div>
        </div>

        <p className="font-editorial italic text-lg text-sakura-200 border-t border-cream/20 pt-5">
          Single-use recovery codes protect your workspace.
        </p>
      </aside>

      {/* Right Form Area */}
      <main className="lg:col-span-7 flex flex-col justify-center px-6 sm:px-12 lg:px-20 py-12">
        <div className="w-full max-w-md mx-auto space-y-7">
          <div className="flex items-center justify-between border-b border-forest-900/20 pb-4">
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-forest-700 hover:text-forest-900 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Sign In</span>
            </Link>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-sakura-700 font-bold">
              {step === 'request'
                ? '01 · Send Code'
                : step === 'reset'
                ? '02 · New Password'
                : '03 · Restored'}
            </span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <SakuraCrest size={18} />
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-forest-700 font-bold">
                Password Recovery
              </span>
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-forest-900 leading-tight">
              {step === 'request' && (
                <>
                  Reset your <em className="font-editorial italic font-normal text-sakura-700">password</em>
                </>
              )}
              {step === 'reset' && (
                <>
                  Choose a <em className="font-editorial italic font-normal text-sakura-700">new password</em>
                </>
              )}
              {step === 'completed' && (
                <>
                  Password <em className="font-editorial italic font-normal text-sakura-700">updated</em>
                </>
              )}
            </h1>
            <p className="text-sm text-ink-600">
              {step === 'request' &&
                'We will send a single-use 6-digit code to your inbox so you can choose a new password.'}
              {step === 'reset' &&
                `Enter the 6-digit code sent to ${email} and confirm your new password below.`}
              {step === 'completed' &&
                'Your password has been changed cleanly. You may sign in with it immediately.'}
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="border-2 border-crimson bg-sakura-100 p-3.5 text-xs font-semibold text-crimson"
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
                variant="forest"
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
                    className="text-ink-500 hover:text-forest-900 p-1"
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
                    className="text-ink-500 hover:text-forest-900 p-1"
                    aria-label={showConfirmPassword ? 'Hide confirmation password' : 'Show confirmation password'}
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                }
                required
              />

              <Button
                type="submit"
                variant="forest"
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
            <div className="border-2 border-forest-900 mat-sakura-petal p-6 space-y-5">
              <div className="flex items-center gap-3 text-forest-900">
                <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                <p className="font-display font-bold text-lg">
                  Ready to return to your studio
                </p>
              </div>
              <Button
                as={Link}
                to="/login"
                variant="forest"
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

import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, Mail, Lock, ArrowLeft, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import Button from '../components/common/Button.jsx';
import Input from '../components/common/Input.jsx';
import { BrandEmblem } from '../components/common/BrandEmblem.jsx';

export const LoginPage = () => {
  const { login, verifyLoginOtp } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const [step, setStep] = useState('credentials');
  const [email, setEmail] = useState('alice@teamflow.app');
  const [password, setPassword] = useState('SecurePassword123!');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [otp, setOtp] = useState('');
  const [resendCooldown, setResendCooldown] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setInterval(() => {
      setResendCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCooldown]);

  const handleCredentialsSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Enter both your email address and password.');
      return;
    }

    setLoading(true);
    try {
      const res = await login({ email: email.trim(), password });
      if (res?.requireOtp) {
        setStep('otp');
        setResendCooldown(60);
        toast.info('We sent a 6-digit verification code to your email.');
        return;
      }
      toast.success('Signed in to TeamFlow.');
      navigate(from, { replace: true });
    } catch (err) {
      setError(err?.message || 'Unable to sign in. Check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!otp.trim() || otp.trim().length < 6) {
      setError('Enter the 6-digit verification code sent to your email.');
      return;
    }

    setLoading(true);
    try {
      await verifyLoginOtp({ email: email.trim(), otp: otp.trim() });
      toast.success('Verification complete.');
      navigate(from, { replace: true });
    } catch (err) {
      setError(err?.message || 'Verification code is invalid or expired.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendCooldown > 0 || loading) return;
    setError('');
    setLoading(true);
    try {
      await login({ email: email.trim(), password });
      setResendCooldown(60);
      toast.success('A new verification code was sent to your inbox.');
    } catch (err) {
      setError(err?.message || 'Could not resend verification code.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-bone text-ink">
      {/* Left Architectural Dark Summary Panel */}
      <aside className="lg:col-span-5 bg-ink text-bone p-6 sm:p-10 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-stone-400">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <BrandEmblem size={44} variant="light" />
            <span className="font-display font-bold text-2xl tracking-tight text-bone">
              TeamFlow
            </span>
          </Link>
        </div>

        <div className="my-10 space-y-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-petrol-200 block">
            Studio Workspace Access
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-bone tracking-[-0.03em] leading-[1.06]">
            Pick up open sprint cards and project conversations right where your team left them.
          </h2>

          <div className="bg-ink-800 border border-stone-500/35 rounded-[10px] p-4 space-y-2.5 text-xs">
            <div className="flex items-center justify-between text-stone-300 font-mono text-[11px]">
              <span>ACTIVE WORKFLOW</span>
              <span className="text-petrol-200">KANBAN · CHAT · CALENDAR</span>
            </div>
            <p className="text-stone-300 leading-relaxed">
              Verified workspace sessions keep isolated project boards, schedules, and file uploads private to invited team members.
            </p>
          </div>
        </div>

        <div className="border-t border-stone-500/30 pt-5 flex items-center justify-between text-xs text-stone-400 font-mono">
          <span>TeamFlow Workspace</span>
          <span>v2.4</span>
        </div>
      </aside>

      {/* Right Sign-In Form */}
      <main className="lg:col-span-7 flex flex-col justify-center px-6 sm:px-12 lg:px-20 py-12">
        <div className="w-full max-w-md mx-auto space-y-7">
          <div className="flex items-center justify-between border-b border-stone-300 pb-4">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-petrol hover:text-ink transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-500 font-medium">
              {step === 'credentials' ? 'Step 01 · Sign In' : 'Step 02 · Confirm Code'}
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-ink tracking-[-0.03em]">
              {step === 'credentials' ? 'Sign in to TeamFlow' : 'Enter verification code'}
            </h1>
            <p className="text-sm text-ink-600">
              {step === 'credentials'
                ? 'Enter your credentials below to open your workspace dashboard.'
                : `Enter the 6-digit confirmation code sent to ${email}.`}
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

          {step === 'credentials' ? (
            <form onSubmit={handleCredentialsSubmit} className="space-y-5" noValidate>
              <Input
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@studio.com"
                leadingIcon={<Mail className="w-4 h-4" />}
                required
                autoComplete="email"
              />

              <div className="space-y-1">
                <Input
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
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
                  autoComplete="current-password"
                />
                <div className="flex items-center justify-between pt-2">
                  <label className="inline-flex items-center gap-2 text-xs font-medium text-ink-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 accent-vermilion rounded-[4px] border-stone-400"
                    />
                    <span>Keep me signed in</span>
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-xs font-semibold text-vermilion hover:text-ink transition-colors"
                  >
                    Forgot password?
                  </Link>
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
                Open Workspace
              </Button>

              <div className="border border-stone-300 bg-stone-100 rounded-[8px] p-3.5 text-xs text-ink-600">
                Sample account credentials are pre-filled so you can test the studio right away or replace them with your own login.
              </div>
            </form>
          ) : (
            <form onSubmit={handleOtpSubmit} className="space-y-5" noValidate>
              <Input
                label="6-Digit Verification Code"
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                placeholder="000000"
                leadingIcon={<ShieldCheck className="w-4 h-4" />}
                className="font-mono tracking-[0.26em] text-base font-bold"
                required
              />

              <div className="flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setStep('credentials');
                    setOtp('');
                    setError('');
                  }}
                  className="font-semibold text-ink-600 hover:text-ink"
                >
                  Change email
                </button>
                <button
                  type="button"
                  disabled={resendCooldown > 0 || loading}
                  onClick={handleResendOtp}
                  className="font-semibold text-petrol hover:text-ink disabled:text-ink-400"
                >
                  {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Send new code'}
                </button>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                isLoading={loading}
                endIcon={<ArrowRight className="w-4 h-4" />}
              >
                Verify &amp; Continue
              </Button>
            </form>
          )}

          <p className="text-xs text-ink-600 border-t border-stone-300 pt-5">
            New to TeamFlow?{' '}
            <Link to="/register" className="font-semibold text-vermilion hover:underline">
              Create your studio account
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default LoginPage;

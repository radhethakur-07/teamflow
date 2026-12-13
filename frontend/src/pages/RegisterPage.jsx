import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Eye, EyeOff, Mail, Lock, User, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import Button from '../components/common/Button.jsx';
import Input from '../components/common/Input.jsx';
import { BrandEmblem } from '../components/common/BrandEmblem.jsx';

export const RegisterPage = () => {
  const { register, verifyEmail, resendVerification } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [step, setStep] = useState('form');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);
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

  const calculateStrength = (val) => {
    let score = 0;
    if (val.length >= 8) score += 1;
    if (/[A-Z]/.test(val)) score += 1;
    if (/[0-9]/.test(val)) score += 1;
    if (/[^A-Za-z0-9]/.test(val)) score += 1;
    return score;
  };

  const strength = calculateStrength(password);
  const strengthLabels = ['Too short', 'Weak', 'Fair', 'Good', 'Strong'];

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !email.trim() || password.length < 8) {
      setError('Enter your full name, valid email, and a password of at least 8 characters.');
      return;
    }
    if (!agreeTerms) {
      setError('Please confirm workspace setup terms before creating your account.');
      return;
    }

    setLoading(true);
    try {
      const res = await register({
        name: name.trim(),
        email: email.trim(),
        password,
      });

      if (res?.user?.isEmailVerified) {
        toast.success('Account created. Let us name your workspace.');
        navigate('/onboarding', { replace: true });
        return;
      }

      setStep('verify');
      setResendCooldown(60);
      toast.info('Check your inbox for a 6-digit verification code.');
    } catch (err) {
      setError(err?.message || 'Unable to create account right now.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifySubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!otp.trim() || otp.trim().length < 6) {
      setError('Enter the 6-digit email verification code.');
      return;
    }

    setLoading(true);
    try {
      await verifyEmail({ email: email.trim(), otp: otp.trim() });
      toast.success('Email confirmed. Welcome to TeamFlow.');
      navigate('/onboarding', { replace: true });
    } catch (err) {
      setError(err?.message || 'Invalid or expired verification code.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (resendCooldown > 0 || loading) return;
    setError('');
    setLoading(true);
    try {
      await resendVerification({ email: email.trim() });
      setResendCooldown(60);
      toast.success('A new verification code was sent to your inbox.');
    } catch (err) {
      setError(err?.message || 'Could not resend code yet.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-bone text-ink">
      {/* Left Architectural Panel */}
      <aside className="lg:col-span-5 bg-ink text-bone p-6 sm:p-10 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-stone-400">
        <Link to="/" className="flex items-center gap-3">
          <BrandEmblem size={44} variant="light" />
          <span className="font-display font-bold text-2xl tracking-tight text-bone">
            TeamFlow
          </span>
        </Link>

        <div className="my-10 space-y-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-petrol-200 block">
            Studio Onboarding
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-bone tracking-[-0.03em] leading-[1.06]">
            Set up your first workspace in under two minutes.
          </h2>
          <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
            <div className="bg-ink-800 border border-stone-500/35 rounded-[10px] p-3.5 space-y-1">
              <span className="font-mono text-[10.5px] text-petrol-200 block">01</span>
              <span className="font-semibold text-bone block">Confirm your email</span>
            </div>
            <div className="bg-ink-800 border border-stone-500/35 rounded-[10px] p-3.5 space-y-1">
              <span className="font-mono text-[10.5px] text-petrol-200 block">02</span>
              <span className="font-semibold text-bone block">Invite teammates</span>
            </div>
          </div>
        </div>

        <p className="border-t border-stone-500/30 pt-5 text-xs text-stone-400 font-mono">
          Kanban boards, chat rooms, and shared schedules included.
        </p>
      </aside>

      {/* Right Form Panel */}
      <main className="lg:col-span-7 flex flex-col justify-center px-6 sm:px-12 lg:px-20 py-12">
        <div className="w-full max-w-md mx-auto space-y-7">
          <div className="flex items-center justify-between border-b border-stone-300 pb-4">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-petrol hover:text-ink transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Home</span>
            </Link>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-500 font-medium">
              {step === 'form' ? 'Step 01 · Create Account' : 'Step 02 · Confirm Email'}
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-ink tracking-[-0.03em]">
              {step === 'form' ? 'Create your account' : 'Verify your email address'}
            </h1>
            <p className="text-sm text-ink-600">
              {step === 'form'
                ? 'Start with your personal profile—you can configure your team workspace next.'
                : `Enter the 6-digit verification code sent to ${email}.`}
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

          {step === 'form' ? (
            <form onSubmit={handleRegisterSubmit} className="space-y-4" noValidate>
              <Input
                label="Full Name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Maya Kulkarni"
                leadingIcon={<User className="w-4 h-4" />}
                required
                autoComplete="name"
              />

              <Input
                label="Work Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="maya@studio.com"
                leadingIcon={<Mail className="w-4 h-4" />}
                required
                autoComplete="email"
              />

              <div className="space-y-2">
                <Input
                  label="Create Password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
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
                  autoComplete="new-password"
                />

                {password && (
                  <div className="space-y-1">
                    <div className="grid grid-cols-4 gap-1.5">
                      {[1, 2, 3, 4].map((idx) => (
                        <div
                          key={idx}
                          className={`h-1.5 rounded-[3px] transition-colors ${
                            strength >= idx
                              ? strength <= 2
                                ? 'bg-vermilion'
                                : strength === 3
                                ? 'bg-ochre-500'
                                : 'bg-petrol'
                              : 'bg-stone-300'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-500">
                      Password strength: {strengthLabels[strength]}
                    </p>
                  </div>
                )}
              </div>

              <label className="flex items-start gap-2.5 text-xs text-ink-700 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="w-4 h-4 mt-0.5 accent-vermilion rounded-[4px] border-stone-400"
                />
                <span>
                  I understand TeamFlow isolates workspace projects and data for invited team members.
                </span>
              </label>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                isLoading={loading}
                endIcon={<ArrowRight className="w-4 h-4" />}
              >
                Create Account
              </Button>
            </form>
          ) : (
            <form onSubmit={handleVerifySubmit} className="space-y-5" noValidate>
              <Input
                label="Email Verification Code"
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
                  onClick={() => setStep('form')}
                  className="font-semibold text-ink-600 hover:text-ink"
                >
                  Edit email details
                </button>
                <button
                  type="button"
                  disabled={resendCooldown > 0 || loading}
                  onClick={handleResend}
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
                Confirm &amp; Continue
              </Button>
            </form>
          )}

          <p className="text-xs text-ink-600 border-t border-stone-300 pt-5">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-vermilion hover:underline">
              Sign in here
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default RegisterPage;

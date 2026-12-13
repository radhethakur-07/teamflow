import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Eye, EyeOff, Mail, Lock, User, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import Button from '../components/common/Button.jsx';
import Input from '../components/common/Input.jsx';
import {
  BrandMark,
  SakuraCrest,
  BotanicalCanopyScene,
  CanopySealStamp,
} from '../components/common/BotanicalMotifs.jsx';

export const RegisterPage = () => {
  const { register, verifyEmail, resendVerification } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [step, setStep] = useState('form'); // 'form' | 'verify'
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
      setError('Please confirm workspace guidelines before creating your account.');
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
        toast.success('Account ready. Let us set up your studio.');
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
      toast.success('Email verified. Welcome to TeamFlow.');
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
      toast.success('A new verification code was emailed to you.');
    } catch (err) {
      setError(err?.message || 'Could not send another code yet.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 mat-washi text-charcoal">
      {/* Left Botanical Sakura-Forest Panel */}
      <aside className="lg:col-span-5 mat-forest-lacquer text-cream p-6 sm:p-10 lg:p-12 flex flex-col justify-between border-b-2 lg:border-b-0 lg:border-r-2 border-forest-950 relative overflow-hidden">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <BrandMark size={36} variant="sakura" />
            <span className="font-display font-bold text-2xl tracking-tight text-cream">
              TeamFlow
            </span>
          </Link>
          <CanopySealStamp size={80} label="NEW STUDIO" className="hidden sm:block text-cream" />
        </div>

        <div className="my-10 max-w-sm mx-auto w-full">
          <div className="shape-leaf border-2 border-cream/30 bg-forest-950/60 overflow-hidden aspect-[4/4.2]">
            <BotanicalCanopyScene className="w-full h-full object-cover" />
          </div>
          <div className="-mt-8 mx-4 relative z-10 mat-sakura-petal border-2 border-forest-950 p-4 text-forest-900">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] font-bold">
              Built For Teams
            </p>
            <p className="font-display font-bold text-lg mt-0.5 leading-snug">
              Start organized in less than two minutes.
            </p>
          </div>
        </div>

        <div className="border-t border-cream/20 pt-5 flex items-center justify-between gap-4 text-xs">
          <span className="font-editorial italic text-lg text-peach-200">
            Projects, schedule, and team chat together
          </span>
          <span className="font-mono uppercase tracking-[0.14em] text-cream/70">
            New Studio
          </span>
        </div>
      </aside>

      {/* Right Form Panel */}
      <main className="lg:col-span-7 flex flex-col justify-center px-6 sm:px-12 lg:px-20 py-12">
        <div className="w-full max-w-md mx-auto space-y-7">
          <div className="flex items-center justify-between border-b border-forest-900/20 pb-4">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-forest-700 hover:text-forest-900 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Home</span>
            </Link>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-sakura-700 font-bold">
              {step === 'form' ? '01 · Create Account' : '02 · Email Confirmation'}
            </span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <SakuraCrest size={18} />
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-forest-700 font-bold">
                Studio Registration
              </span>
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-forest-900 leading-tight">
              {step === 'form' ? (
                <>
                  Open your <em className="font-editorial italic font-normal text-sakura-700">TeamFlow</em> account
                </>
              ) : (
                <>
                  Verify your <em className="font-editorial italic font-normal text-sakura-700">email address</em>
                </>
              )}
            </h1>
            <p className="text-sm text-ink-600">
              {step === 'form'
                ? 'Set up your personal profile first—you can name your studio workspace right after.'
                : `Enter the 6-digit confirmation code sent to ${email}.`}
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
                      className="text-ink-500 hover:text-forest-900 p-1"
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
                          className={`h-1.5 transition-colors ${
                            strength >= idx
                              ? strength <= 2
                                ? 'bg-sakura-500'
                                : strength === 3
                                ? 'bg-peach-500'
                                : 'bg-forest-800'
                              : 'bg-cream-300'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-600">
                      Strength: {strengthLabels[strength]}
                    </p>
                  </div>
                )}
              </div>

              <label className="flex items-start gap-2.5 text-xs text-ink-700 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="w-4 h-4 mt-0.5 accent-forest-900 rounded-none border-forest-900"
                />
                <span>
                  I understand TeamFlow creates an isolated workspace for my studio team.
                </span>
              </label>

              <Button
                type="submit"
                variant="forest"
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
                className="font-mono tracking-[0.28em] text-base font-bold"
                required
              />

              <div className="flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => setStep('form')}
                  className="font-bold text-ink-600 hover:text-forest-900"
                >
                  Edit email details
                </button>
                <button
                  type="button"
                  disabled={resendCooldown > 0 || loading}
                  onClick={handleResend}
                  className="font-bold text-sakura-700 hover:text-forest-900 disabled:text-ink-400"
                >
                  {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Send code again'}
                </button>
              </div>

              <Button
                type="submit"
                variant="forest"
                size="lg"
                fullWidth
                isLoading={loading}
                endIcon={<ArrowRight className="w-4 h-4" />}
              >
                Confirm Email &amp; Continue
              </Button>
            </form>
          )}

          <p className="text-xs text-ink-600 border-t border-forest-900/20 pt-5">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-forest-900 underline decoration-sakura-500 decoration-2 underline-offset-4 hover:text-sakura-700">
              Sign in here
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default RegisterPage;

import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, Mail, Lock, ArrowLeft, ShieldCheck } from 'lucide-react';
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

export const LoginPage = () => {
  const { login, verifyLoginOtp } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const [step, setStep] = useState('credentials'); // 'credentials' | 'otp'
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
      setError('Please enter both your email address and password.');
      return;
    }

    setLoading(true);
    try {
      const res = await login({ email: email.trim(), password });
      if (res?.requireOtp) {
        setStep('otp');
        setResendCooldown(60);
        toast.info('We sent a 6-digit verification code to your inbox.');
        return;
      }
      toast.success('Welcome back to TeamFlow.');
      navigate(from, { replace: true });
    } catch (err) {
      setError(err?.message || 'Unable to sign in. Please verify your credentials.');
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
      toast.success('Verification complete. Welcome back.');
      navigate(from, { replace: true });
    } catch (err) {
      setError(err?.message || 'Verification code invalid or expired.');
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
      toast.success('A fresh sign-in code has been emailed to you.');
    } catch (err) {
      setError(err?.message || 'Could not resend verification code.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 mat-washi text-charcoal">
      {/* Left Botanical Brutalist Sanctuary Slab */}
      <aside className="lg:col-span-5 mat-forest-lacquer text-cream p-6 sm:p-10 lg:p-12 flex flex-col justify-between border-b-2 lg:border-b-0 lg:border-r-2 border-forest-950 relative overflow-hidden">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <BrandMark size={36} variant="sakura" />
            <span className="font-display font-bold text-2xl tracking-tight text-cream">
              TeamFlow
            </span>
          </Link>
          <CanopySealStamp size={80} label="STUDIO 01" className="hidden sm:block text-cream" />
        </div>

        {/* Sculptural Arch Showcase Replacing Raster Image */}
        <div className="my-10 max-w-sm mx-auto w-full">
          <div className="shape-arch border-2 border-cream/30 bg-forest-950/60 overflow-hidden aspect-[4/4.2]">
            <BotanicalCanopyScene className="w-full h-full object-cover" />
          </div>
          <div className="-mt-8 mx-4 relative z-10 mat-peach-plaster border-2 border-forest-950 p-4 text-forest-900">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] font-bold">
              Studio Workspace
            </p>
            <p className="font-display font-bold text-lg mt-0.5 leading-snug">
              Calm focus for modern project teams.
            </p>
          </div>
        </div>

        <div className="border-t border-cream/20 pt-5 flex items-center justify-between gap-4 text-xs">
          <span className="font-editorial italic text-lg text-sakura-200">
            Structured clarity every morning
          </span>
          <span className="font-mono uppercase tracking-[0.14em] text-cream/70">
            Edition 01
          </span>
        </div>
      </aside>

      {/* Right Crisp Editorial Form Panel */}
      <main className="lg:col-span-7 flex flex-col justify-center px-6 sm:px-12 lg:px-20 py-12">
        <div className="w-full max-w-md mx-auto space-y-8">
          <div className="flex items-center justify-between border-b border-forest-900/20 pb-4">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-forest-700 hover:text-forest-900 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Home</span>
            </Link>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-sakura-700 font-bold">
              {step === 'credentials' ? '01 · Sign In' : '02 · Confirm Code'}
            </span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <SakuraCrest size={18} />
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-forest-700 font-bold">
                Member Access
              </span>
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-forest-900 leading-tight">
              {step === 'credentials' ? (
                <>
                  Welcome back <em className="font-editorial italic font-normal text-sakura-700">to your studio</em>
                </>
              ) : (
                <>
                  Check your inbox <em className="font-editorial italic font-normal text-sakura-700">for a code</em>
                </>
              )}
            </h1>
            <p className="text-sm text-ink-600">
              {step === 'credentials'
                ? 'Sign in with your account credentials to pick up active projects and conversations.'
                : `Enter the 6-digit security code we just emailed to ${email}.`}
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
                      className="text-ink-500 hover:text-forest-900 p-1"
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
                      className="w-4 h-4 accent-forest-900 rounded-none border-forest-900"
                    />
                    <span>Keep me signed in</span>
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-xs font-bold text-sakura-700 hover:text-forest-900 transition-colors"
                  >
                    Forgot password?
                  </Link>
                </div>
              </div>

              <Button
                type="submit"
                variant="forest"
                size="lg"
                fullWidth
                isLoading={loading}
                endIcon={<ArrowRight className="w-4 h-4" />}
              >
                Enter Workspace
              </Button>

              <div className="border-l-2 border-peach-500 bg-peach-50 p-3 text-xs text-ink-700">
                Sample demo account credentials are pre-filled so you can test the studio right away or replace them with your own email.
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
                className="font-mono tracking-[0.28em] text-base font-bold"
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
                  className="font-bold text-ink-600 hover:text-forest-900"
                >
                  Change email address
                </button>
                <button
                  type="button"
                  disabled={resendCooldown > 0 || loading}
                  onClick={handleResendOtp}
                  className="font-bold text-sakura-700 hover:text-forest-900 disabled:text-ink-400"
                >
                  {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Send new code'}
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
                Verify &amp; Continue
              </Button>
            </form>
          )}

          <p className="text-xs text-ink-600 border-t border-forest-900/20 pt-5">
            New to TeamFlow?{' '}
            <Link to="/register" className="font-bold text-forest-900 underline decoration-sakura-500 decoration-2 underline-offset-4 hover:text-sakura-700">
              Create your studio account
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default LoginPage;

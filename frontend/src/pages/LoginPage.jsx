import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Lock,
  Mail,
  Eye,
  EyeOff,
  KeyRound,
  AlertCircle,
  RefreshCw,
  ArrowLeft,
} from 'lucide-react';
import { useToast } from '../context/ToastContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import Input from '../components/common/Input.jsx';
import Button from '../components/common/Button.jsx';
import { Checkbox } from '../components/common/Checkbox.jsx';

export const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const { login, verifyLoginOtp } = useAuth();

  const [email, setEmail] = useState('alice@teamflow.app');
  const [password, setPassword] = useState('SecurePassword123!');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState('');
  const [errors, setErrors] = useState({});

  // OTP Step State
  const [step, setStep] = useState('credentials'); // 'credentials' | 'otp'
  const [otp, setOtp] = useState('');
  const [resendCooldown, setResendCooldown] = useState(0);

  const from = location.state?.from?.pathname || '/dashboard';

  useEffect(() => {
    let timer;
    if (resendCooldown > 0) {
      timer = setTimeout(() => setResendCooldown((prev) => prev - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!email.trim()) newErrors.email = 'Work email address is required';
    if (!password) newErrors.password = 'Password is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    setFormError('');
    setErrors({});

    try {
      const res = await login({ email, password });

      if (res?.requireOtp) {
        setStep('otp');
        setResendCooldown(60);
        toast.info('Please enter the 6-digit verification code sent to your email.');
        return;
      }

      toast.success('Welcome back. Loading workspace...');
      navigate(from, { replace: true });
    } catch (err) {
      setFormError(err.message || 'Invalid email or password. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    if (!otp || otp.length !== 6) {
      setFormError('Please enter a valid 6-digit verification code.');
      return;
    }

    setIsLoading(true);
    setFormError('');

    try {
      await verifyLoginOtp({ email, otp });
      toast.success('Identity verified. Entering workspace...');
      navigate(from, { replace: true });
    } catch (err) {
      setFormError(err.message || 'Invalid or expired verification code.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendCooldown > 0) return;
    setIsLoading(true);
    setFormError('');

    try {
      await login({ email, password });
      setResendCooldown(60);
      toast.success('A new verification code has been dispatched to your email.');
    } catch (err) {
      setFormError(err.message || 'Failed to resend code.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-paper-50 flex flex-col justify-center py-8 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Maximalist Clay Showcase Poster */}
        <div className="hidden lg:flex lg:col-span-5 bg-ochre-400 border-2 border-ink rounded-3xl shadow-clay-xl p-7 flex-col justify-between text-left relative overflow-hidden">
          <div className="space-y-5 relative z-10">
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
                LIVE COLLABORATION BUS
              </span>
              <h2 className="text-3xl font-display uppercase text-ink leading-[1.03] tracking-tight">
                Built for high-velocity teams.
              </h2>
              <p className="text-xs font-semibold text-ink-800 leading-relaxed">
                Pick up right where your squad left off across real-time Kanban boards, sprint analytics, and project channels.
              </p>
            </div>
          </div>

          {/* Stacked Clay Preview Cards */}
          <div className="space-y-3 relative z-10 pt-6">
            <div className="bg-white border-2 border-ink rounded-2xl p-3.5 shadow-clay-sm -rotate-1 space-y-1.5">
              <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase">
                <span className="bg-forest-100 border border-ink rounded-md px-1.5 py-0.5 text-forest-700">
                  SOCKET READY
                </span>
                <span className="text-ink-500">99.98%</span>
              </div>
              <p className="text-xs font-heading font-extrabold text-ink">
                Instant Kanban column mutations across connected tabs
              </p>
            </div>

            <div className="bg-peach-100 border-2 border-ink rounded-2xl p-3.5 shadow-clay-sm rotate-1 space-y-1">
              <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase">
                <span className="bg-signal border border-ink rounded-md px-1.5 py-0.5 text-ink">
                  RBAC GUARD
                </span>
                <span className="text-ink">4 TIERS</span>
              </div>
              <p className="text-xs font-bold text-ink">
                Isolated tenant scopes & Brevo OTP verification
              </p>
            </div>
          </div>
        </div>

        {/* Right Form Card */}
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
            <span className="font-mono text-[11px] font-bold uppercase px-2.5 py-1 rounded-xl border-2 border-ink bg-ochre-100 shadow-clay-xs">
              AUTH // GATE
            </span>
          </div>

          <div className="bg-white border-2 border-ink rounded-3xl shadow-clay-xl overflow-hidden">
            {/* Card Header Bar */}
            <div className="px-6 py-5 bg-ochre-100 border-b-2 border-ink text-left flex items-center justify-between gap-3">
              <div>
                <h1 className="text-xl font-display uppercase text-ink tracking-tight">
                  {step === 'credentials'
                    ? 'Sign in to workspace'
                    : 'Two-Factor Verification'}
                </h1>
                <p className="text-xs font-medium text-ink-600 mt-1">
                  {step === 'credentials'
                    ? 'Enter your credentials to open projects, boards, and chat.'
                    : `Enter the 6-digit code dispatched to ${email}.`}
                </p>
              </div>
              <span className="hidden sm:inline-block font-mono text-[10px] font-bold uppercase px-2.5 py-1 rounded-lg border-2 border-ink bg-white shadow-clay-xs shrink-0">
                AUTH // GATE
              </span>
            </div>

            <div className="p-6 sm:p-8 space-y-5 text-left">
              {/* Error Banner */}
              {formError && (
                <div className="p-3.5 bg-crimson-50 border-2 border-ink rounded-2xl shadow-clay-xs flex items-start gap-2.5 text-xs font-semibold text-crimson-700">
                  <AlertCircle className="w-4 h-4 text-crimson-600 shrink-0 mt-0.5 stroke-[2.5]" />
                  <div className="leading-relaxed">{formError}</div>
                </div>
              )}

              {step === 'credentials' ? (
                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <Input
                    label="Work Email"
                    type="email"
                    leftIcon={Mail}
                    placeholder="alice@teamflow.app"
                    value={email}
                    error={errors.email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (formError) setFormError('');
                    }}
                    required
                    autoComplete="email"
                  />

                  <Input
                    label="Password"
                    type={showPassword ? 'text' : 'password'}
                    leftIcon={Lock}
                    placeholder="••••••••••••"
                    value={password}
                    error={errors.password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (formError) setFormError('');
                    }}
                    rightElement={
                      <button
                        type="button"
                        tabIndex={-1}
                        onClick={() => setShowPassword(!showPassword)}
                        className="text-ink hover:text-signal transition-colors focus:outline-none p-1"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4 stroke-[2.25]" />
                        ) : (
                          <Eye className="w-4 h-4 stroke-[2.25]" />
                        )}
                      </button>
                    }
                    required
                    autoComplete="current-password"
                  />

                  <div className="flex items-center justify-between text-xs pt-1">
                    <Checkbox
                      label="Keep me signed in"
                      checked={rememberMe}
                      onChange={setRememberMe}
                    />
                    <Link
                      to="/forgot-password"
                      className="font-mono font-bold uppercase text-[11px] text-ink hover:text-signal underline"
                    >
                      Forgot password?
                    </Link>
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    isLoading={isLoading}
                    className="w-full"
                    rightIcon={ArrowRight}
                  >
                    Sign In to Workspace
                  </Button>
                </form>
              ) : (
                <form onSubmit={handleOtpSubmit} className="space-y-4">
                  <div className="flex items-center gap-3 p-3.5 bg-ochre-50 border-2 border-ink rounded-2xl shadow-clay-xs">
                    <div className="w-10 h-10 bg-ochre-400 border-2 border-ink rounded-xl shadow-clay-xs flex items-center justify-center shrink-0">
                      <KeyRound className="w-5 h-5 text-ink stroke-[2.25]" />
                    </div>
                    <p className="text-xs font-medium text-ink leading-snug">
                      Confirmation code sent to <strong className="font-mono">{email}</strong>.
                    </p>
                  </div>

                  <Input
                    label="6-Digit Verification Code"
                    type="text"
                    placeholder="123456"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => {
                      const cleaned = e.target.value.replace(/\D/g, '').slice(0, 6);
                      setOtp(cleaned);
                      if (formError) setFormError('');
                    }}
                    className="font-mono text-center tracking-[0.35em] text-lg font-bold"
                    required
                    autoFocus
                  />

                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    isLoading={isLoading}
                    disabled={otp.length !== 6}
                    className="w-full"
                  >
                    Verify & Continue
                  </Button>

                  <div className="flex items-center justify-between text-xs pt-2 font-mono font-bold">
                    <button
                      type="button"
                      onClick={() => {
                        setStep('credentials');
                        setFormError('');
                      }}
                      className="inline-flex items-center gap-1 uppercase text-ink hover:text-signal"
                    >
                      <ArrowLeft className="w-3.5 h-3.5 stroke-[2.5]" />
                      <span>Back</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleResendOtp}
                      disabled={resendCooldown > 0 || isLoading}
                      className="inline-flex items-center gap-1 uppercase text-ink hover:text-signal disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <RefreshCw className="w-3 h-3 stroke-[2.5]" />
                      <span>
                        {resendCooldown > 0
                          ? `Resend in ${resendCooldown}s`
                          : 'Resend Code'}
                      </span>
                    </button>
                  </div>
                </form>
              )}

              <div className="text-center text-xs font-medium text-ink-600 pt-4 border-t-2 border-ink">
                No workspace yet?{' '}
                <Link
                  to="/register"
                  className="font-heading font-extrabold uppercase text-ink hover:text-signal underline"
                >
                  Create an account
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

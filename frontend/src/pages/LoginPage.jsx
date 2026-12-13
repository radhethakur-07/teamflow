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
  CheckCircle2,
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
    <div className="min-h-screen bg-paper-50 flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Warm Editorial Overview */}
        <div className="hidden lg:flex lg:col-span-5 bg-paper-100/80 border border-paper-200 rounded-2xl p-8 flex-col justify-between text-left min-h-[470px]">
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
                Built for calm, high-velocity collaboration.
              </h2>
              <p className="text-sm text-ink-600 leading-relaxed">
                Sign in to access your active Kanban pipelines, workspace channels, and delivery analytics.
              </p>
            </div>
          </div>

          <div className="space-y-3 pt-6">
            <div className="bg-white border border-paper-200 rounded-xl p-4 shadow-xs flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-forest-500 mt-0.5 shrink-0 stroke-[2.25]" />
              <div>
                <p className="text-xs font-heading font-semibold text-ink">
                  Real-time room synchronization
                </p>
                <p className="text-xs text-ink-500 mt-0.5">
                  Task updates &amp; comments sync live across team sessions.
                </p>
              </div>
            </div>

            <div className="bg-white border border-paper-200 rounded-xl p-4 shadow-xs flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-signal mt-0.5 shrink-0 stroke-[2.25]" />
              <div>
                <p className="text-xs font-heading font-semibold text-ink">
                  Workspace role isolation
                </p>
                <p className="text-xs text-ink-500 mt-0.5">
                  4-tier access control backed by verified email OTP checks.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sign-In Form Card */}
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
                {step === 'credentials' ? 'Welcome back' : 'Two-factor verification'}
              </h1>
              <p className="text-xs text-ink-500 mt-1">
                {step === 'credentials'
                  ? 'Enter your credentials to open your projects, boards, and chat.'
                  : `Enter the 6-digit code dispatched to ${email}.`}
              </p>
            </div>

            <div className="p-6 sm:p-8 space-y-5 text-left">
              {formError && (
                <div className="p-3.5 bg-crimson-50 border border-crimson-200 rounded-xl flex items-start gap-2.5 text-xs font-medium text-crimson-700">
                  <AlertCircle className="w-4 h-4 text-crimson-600 shrink-0 mt-0.5 stroke-[2]" />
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
                        className="text-ink-400 hover:text-ink transition-colors focus:outline-none p-1"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4 stroke-[2]" />
                        ) : (
                          <Eye className="w-4 h-4 stroke-[2]" />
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
                      className="font-medium text-signal hover:text-signal-600 transition-colors"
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
                  <div className="flex items-center gap-3 p-3.5 bg-ochre-50 border border-ochre-200 rounded-xl">
                    <div className="w-9 h-9 bg-ochre-100 text-ochre-700 rounded-lg flex items-center justify-center shrink-0">
                      <KeyRound className="w-4 h-4 stroke-[2]" />
                    </div>
                    <p className="text-xs text-ink-700 leading-snug">
                      Confirmation code sent to <strong className="font-mono text-ink">{email}</strong>.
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
                    className="font-mono text-center tracking-[0.35em] text-lg font-semibold"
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
                    Verify &amp; Continue
                  </Button>

                  <div className="flex items-center justify-between text-xs pt-2 font-medium">
                    <button
                      type="button"
                      onClick={() => {
                        setStep('credentials');
                        setFormError('');
                      }}
                      className="inline-flex items-center gap-1 text-ink-600 hover:text-ink"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleResendOtp}
                      disabled={resendCooldown > 0 || isLoading}
                      className="inline-flex items-center gap-1 text-signal hover:text-signal-600 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>
                        {resendCooldown > 0
                          ? `Resend in ${resendCooldown}s`
                          : 'Resend Code'}
                      </span>
                    </button>
                  </div>
                </form>
              )}

              <div className="text-center text-xs text-ink-500 pt-4 border-t border-paper-200">
                No workspace yet?{' '}
                <Link
                  to="/register"
                  className="font-semibold text-signal hover:text-signal-600 transition-colors"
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

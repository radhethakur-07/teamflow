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
import { BrandMark, CherryBranchCorner } from '../components/common/BotanicalMotifs.jsx';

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

      toast.success('Welcome back. Loading workspace…');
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
      toast.success('Identity verified. Entering workspace…');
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
    <div className="min-h-screen bg-washi-grain flex flex-col justify-center py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Deep Forest & Sakura Illustration Sanctuary */}
        <div className="relative overflow-hidden hidden lg:flex lg:col-span-5 border-2 border-forest-900 text-cream rounded-3xl p-8 flex-col justify-between text-left min-h-[520px] shadow-postal bg-forest-950">
          <img
            src="/assets/art/auth-sakura-forest.jpg"
            alt="Enchanted emerald grove framing a weeping cherry blossom tree in morning sunbeams"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-forest-950/90 via-forest-950/60 to-forest-950/95"
          />

          <div className="relative z-10 space-y-5">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <BrandMark size={36} variant="sakura" />
              <div className="flex items-baseline gap-1.5">
                <span className="font-display font-bold text-xl text-cream tracking-tight">
                  TeamFlow
                </span>
                <span className="font-editorial italic text-base text-sakura-200">
                  studio
                </span>
              </div>
            </Link>

            <div className="space-y-2 pt-2">
              <h2 className="text-3xl font-display font-bold text-cream leading-[1.1]">
                Calm precision for{' '}
                <span className="font-editorial italic font-normal text-sakura-200 text-[1.15em]">
                  focused
                </span>{' '}
                teams.
              </h2>
              <p className="text-sm text-cream/90 leading-relaxed font-medium">
                Step back into live Kanban workflows, scoped team messaging, and real-time analytics.
              </p>
            </div>
          </div>

          <div className="relative z-10 space-y-3 pt-6">
            <div className="bg-forest-950/85 backdrop-blur-sm border border-sakura-200/35 rounded-2xl p-4 flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-sakura-200 mt-0.5 shrink-0 stroke-[2.2]" aria-hidden="true" />
              <div>
                <p className="text-xs font-sans font-bold text-cream">
                  Socket.IO live synchronization
                </p>
                <p className="text-xs text-peach-100/90 mt-0.5 leading-relaxed">
                  Cards, comments, and read receipts broadcast immediately.
                </p>
              </div>
            </div>

            <div className="bg-forest-950/85 backdrop-blur-sm border border-forest-400/40 rounded-2xl p-4 flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-forest-300 mt-0.5 shrink-0 stroke-[2.2]" aria-hidden="true" />
              <div>
                <p className="text-xs font-sans font-bold text-cream">
                  Tenant-isolated 4-tier RBAC
                </p>
                <p className="text-xs text-peach-100/90 mt-0.5 leading-relaxed">
                  Verified sessions backed by hashed OTP authentication.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sign-In Form Card */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
          {/* Mobile Botanical Strip */}
          <div className="lg:hidden relative rounded-2xl overflow-hidden border-2 border-forest-900 shadow-postal-sm h-28 bg-forest-950">
            <img
              src="/assets/art/hero-botanical-sanctuary.jpg"
              alt="Enchanted forest and sakura illustration"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-forest-950/90 via-forest-950/60 to-transparent flex items-center px-5">
              <Link to="/" className="inline-flex items-center gap-2.5">
                <BrandMark size={32} variant="sakura" />
                <span className="font-display font-bold text-xl text-cream tracking-tight">
                  TeamFlow
                </span>
              </Link>
            </div>
          </div>

          <div className="bg-cream-50 bg-washi-grain border-2 border-forest-900 rounded-3xl shadow-postal overflow-hidden">
            <div className="h-2 w-full bg-gradient-to-r from-forest-900 via-sakura-200 to-peach-200" />
            <div className="px-6 py-5 border-b border-cream-300 bg-peach-cream-grad/75 text-left">
              <h1 className="text-2xl sm:text-3xl font-display font-bold text-forest-900">
                {step === 'credentials' ? 'Welcome back' : 'Two-factor verification'}
              </h1>
              <p className="text-xs text-forest-900/75 font-medium mt-1">
                {step === 'credentials'
                  ? 'Enter your credentials to open your projects, boards, and chat.'
                  : `Enter the 6-digit code dispatched to ${email}.`}
              </p>
            </div>

            <div className="p-6 sm:p-8 space-y-5 text-left">
              {formError && (
                <div
                  role="alert"
                  className="p-3.5 bg-crimson-50 border border-crimson-200 rounded-xl flex items-start gap-2.5 text-xs font-medium text-crimson-700"
                >
                  <AlertCircle className="w-4 h-4 text-crimson-600 shrink-0 mt-0.5 stroke-[2]" aria-hidden="true" />
                  <div className="leading-relaxed">{formError}</div>
                </div>
              )}

              {step === 'credentials' ? (
                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <Input
                    label="Work Email"
                    type="email"
                    leftIcon={Mail}
                    placeholder="alice@teamflow.app…"
                    value={email}
                    error={errors.email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (formError) setFormError('');
                    }}
                    required
                    spellCheck={false}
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
                        onClick={() => setShowPassword(!showPassword)}
                        className="text-ink-400 hover:text-forest-900 transition-colors focus-visible:outline-none p-1"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4 stroke-[1.9]" aria-hidden="true" />
                        ) : (
                          <Eye className="w-4 h-4 stroke-[1.9]" aria-hidden="true" />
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
                      className="font-semibold text-forest-700 hover:text-forest-900 transition-colors"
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
                  <div className="flex items-center gap-3 p-3.5 bg-sakura-50 border border-sakura-200 rounded-xl">
                    <div className="w-9 h-9 bg-sakura-100 text-sakura-700 rounded-lg flex items-center justify-center shrink-0">
                      <KeyRound className="w-4 h-4 stroke-[2]" aria-hidden="true" />
                    </div>
                    <p className="text-xs text-ink-700 leading-snug">
                      Confirmation code sent to <strong className="font-mono text-forest-900">{email}</strong>.
                    </p>
                  </div>

                  <Input
                    label="6-Digit Verification Code"
                    type="text"
                    inputMode="numeric"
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
                    spellCheck={false}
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

                  <div className="flex items-center justify-between text-xs pt-2 font-semibold">
                    <button
                      type="button"
                      onClick={() => {
                        setStep('credentials');
                        setFormError('');
                      }}
                      className="inline-flex items-center gap-1 text-ink-600 hover:text-forest-900"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Back</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleResendOtp}
                      disabled={resendCooldown > 0 || isLoading}
                      className="inline-flex items-center gap-1 text-forest-700 hover:text-forest-900 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <RefreshCw className="w-3 h-3" aria-hidden="true" />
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
                  className="font-semibold text-forest-700 hover:text-forest-900 underline underline-offset-4"
                >
                  Create workspace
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

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Lock,
  Mail,
  User,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';
import { useToast } from '../context/ToastContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import Input from '../components/common/Input.jsx';
import Button from '../components/common/Button.jsx';
import { Checkbox } from '../components/common/Checkbox.jsx';
import { BrandMark, CherryBranchCorner } from '../components/common/BotanicalMotifs.jsx';

export const RegisterPage = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const { register, verifyEmail, resendVerification } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState('');
  const [errors, setErrors] = useState({});

  // Verification Step State
  const [step, setStep] = useState('form'); // 'form' | 'verify'
  const [otp, setOtp] = useState('');
  const [resendCooldown, setResendCooldown] = useState(0);

  useEffect(() => {
    let timer;
    if (resendCooldown > 0) {
      timer = setTimeout(() => setResendCooldown((prev) => prev - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  const calculatePasswordStrength = (pass) => {
    if (!pass) return 0;
    let score = 0;
    if (pass.length >= 8) score += 25;
    if (/[A-Z]/.test(pass)) score += 25;
    if (/[0-9]/.test(pass)) score += 25;
    if (/[^A-Za-z0-9]/.test(pass)) score += 25;
    return score;
  };

  const strength = calculatePasswordStrength(password);

  const handleRegister = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!name.trim()) newErrors.name = 'Full name is required';
    if (!email.trim()) newErrors.email = 'Work email is required';
    if (!password || password.length < 8)
      newErrors.password = 'Password must be at least 8 characters';
    if (!agreeTerms) newErrors.terms = 'Please accept the terms to proceed';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    setFormError('');
    setErrors({});

    try {
      await register({ name, email, password });
      toast.success('Account created! Enter the 6-digit code sent to your email.');
      setStep('verify');
      setResendCooldown(60);
    } catch (err) {
      setFormError(
        err.message || 'Registration failed. Please check your details and try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!otp || otp.length !== 6) {
      setFormError('Please enter a valid 6-digit code.');
      return;
    }

    setIsLoading(true);
    setFormError('');

    try {
      await verifyEmail({ email, otp });
      toast.success('Email verified. Entering workspace.');
      navigate('/dashboard');
    } catch (err) {
      setFormError(err.message || 'Invalid or expired verification code.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (resendCooldown > 0) return;
    setIsLoading(true);
    setFormError('');

    try {
      await resendVerification({ email });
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
        {/* Left Botanical Illustration Panel */}
        <div className="relative overflow-hidden hidden lg:flex lg:col-span-5 border-2 border-forest-900 text-cream rounded-3xl p-8 flex-col justify-between text-left min-h-[560px] shadow-postal bg-forest-950">
          <img
            src="/assets/art/auth-sakura-forest.jpg"
            alt="Enchanted emerald forest framing a weeping sakura tree"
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
                Build your team sanctuary in{' '}
                <span className="font-editorial italic font-normal text-sakura-200 text-[1.15em]">
                  seconds.
                </span>
              </h2>
              <p className="text-sm text-cream/90 leading-relaxed font-medium">
                Organize sprints, invite collaborators, and track deliverables inside lush editorial clarity.
              </p>
            </div>
          </div>

          <div className="relative z-10 space-y-3 pt-6">
            <div className="bg-forest-950/85 backdrop-blur-sm border border-forest-400/40 rounded-2xl p-4 flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-forest-100 text-forest-900 flex items-center justify-center text-xs font-bold shrink-0">
                1
              </div>
              <div>
                <p className="text-xs font-sans font-bold text-cream">
                  Email verified via Brevo OTP
                </p>
                <p className="text-xs text-peach-100/90 mt-0.5 leading-relaxed">
                  Confirm ownership with a secure hashed 6-digit code.
                </p>
              </div>
            </div>

            <div className="bg-forest-950/85 backdrop-blur-sm border border-sakura-200/35 rounded-2xl p-4 flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-sakura-200 text-forest-900 flex items-center justify-center text-xs font-bold shrink-0">
                2
              </div>
              <div>
                <p className="text-xs font-sans font-bold text-cream">
                  Kanban &amp; team rooms ready
                </p>
                <p className="text-xs text-peach-100/90 mt-0.5 leading-relaxed">
                  Invite engineers, designers, and leads immediately.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
          {/* Mobile Botanical Header */}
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
                {step === 'form' ? 'Create your workspace' : 'Verify your email'}
              </h1>
              <p className="text-xs text-forest-900/75 font-medium mt-1">
                {step === 'form'
                  ? 'Set up a dedicated workspace for your team.'
                  : `Enter the 6-digit verification code sent to ${email}.`}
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

              {step === 'form' ? (
                <form onSubmit={handleRegister} className="space-y-4">
                  <Input
                    label="Full Name"
                    type="text"
                    leftIcon={User}
                    placeholder="e.g. Maya Lin…"
                    value={name}
                    error={errors.name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (formError) setFormError('');
                    }}
                    required
                    autoFocus
                  />

                  <Input
                    label="Work Email"
                    type="email"
                    leftIcon={Mail}
                    placeholder="maya@studio.com…"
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

                  <div className="space-y-2">
                    <Input
                      label="Password"
                      type={showPassword ? 'text' : 'password'}
                      leftIcon={Lock}
                      placeholder="At least 8 characters…"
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
                      autoComplete="new-password"
                    />

                    {password && (
                      <div className="space-y-1.5 pt-1">
                        <div className="flex items-center justify-between text-[11px] font-medium text-ink-600">
                          <span>Password strength</span>
                          <span className="font-semibold text-forest-900">
                            {strength >= 100 ? 'Strong' : strength >= 50 ? 'Good' : 'Weak'}
                          </span>
                        </div>
                        <div className="grid grid-cols-4 gap-1.5 h-1.5">
                          {[25, 50, 75, 100].map((threshold) => (
                            <div
                              key={threshold}
                              className={`rounded-full ${
                                strength >= threshold
                                  ? strength >= 100
                                    ? 'bg-forest-700'
                                    : strength >= 50
                                    ? 'bg-amber-400'
                                    : 'bg-sakura-500'
                                  : 'bg-paper-200'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <Checkbox
                    label="I agree to the Terms of Service & Privacy Policy"
                    checked={agreeTerms}
                    onChange={setAgreeTerms}
                  />
                  {errors.terms && (
                    <p className="text-xs font-medium text-crimson-600">
                      {errors.terms}
                    </p>
                  )}

                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    isLoading={isLoading}
                    className="w-full"
                    rightIcon={ArrowRight}
                  >
                    Create Workspace &amp; Verify
                  </Button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOtp} className="space-y-4">
                  <div className="flex items-center gap-3 p-3.5 bg-forest-100 border border-forest-200 rounded-xl">
                    <div className="w-9 h-9 bg-forest-900 text-cream rounded-lg flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4 stroke-[2]" aria-hidden="true" />
                    </div>
                    <p className="text-xs text-forest-900 leading-snug">
                      Enter the 6-digit OTP sent to <strong className="font-mono">{email}</strong> via Brevo transactional email.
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
                    Confirm Code &amp; Continue
                  </Button>

                  <div className="flex items-center justify-between text-xs pt-2 font-semibold">
                    <button
                      type="button"
                      onClick={() => {
                        setStep('form');
                        setOtp('');
                        setFormError('');
                      }}
                      className="text-ink-600 hover:text-forest-900 underline"
                    >
                      Change email
                    </button>

                    <button
                      type="button"
                      onClick={handleResend}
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
                Already registered?{' '}
                <Link
                  to="/login"
                  className="font-semibold text-forest-700 hover:text-forest-900 underline underline-offset-4"
                >
                  Sign in here
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;

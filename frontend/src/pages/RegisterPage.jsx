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
    <div className="min-h-screen bg-paper-50 flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Warm Overview Panel */}
        <div className="hidden lg:flex lg:col-span-5 bg-paper-100/80 border border-paper-200 rounded-2xl p-8 flex-col justify-between text-left min-h-[530px]">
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
                Launch your team workspace in under a minute.
              </h2>
              <p className="text-sm text-ink-600 leading-relaxed">
                Organize projects, invite collaborators, and track deliverables with zero configuration drag.
              </p>
            </div>
          </div>

          <div className="space-y-3 pt-6">
            <div className="bg-white border border-paper-200 rounded-xl p-4 shadow-xs flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-forest-50 text-forest-600 flex items-center justify-center text-xs font-bold shrink-0">
                1
              </div>
              <div>
                <p className="text-xs font-heading font-semibold text-ink">
                  Email verified via Brevo OTP
                </p>
                <p className="text-xs text-ink-500 mt-0.5">
                  Confirm ownership with a secure one-time 6-digit code.
                </p>
              </div>
            </div>

            <div className="bg-white border border-paper-200 rounded-xl p-4 shadow-xs flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-signal-50 text-signal flex items-center justify-center text-xs font-bold shrink-0">
                2
              </div>
              <div>
                <p className="text-xs font-heading font-semibold text-ink">
                  Real-time Kanban &amp; chat ready
                </p>
                <p className="text-xs text-ink-500 mt-0.5">
                  Start inviting engineers, designers, and project leads immediately.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form Card */}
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
                {step === 'form' ? 'Create your workspace' : 'Verify your email'}
              </h1>
              <p className="text-xs text-ink-500 mt-1">
                {step === 'form'
                  ? 'Set up a dedicated workspace for your team.'
                  : `Enter the 6-digit verification code sent to ${email}.`}
              </p>
            </div>

            <div className="p-6 sm:p-8 space-y-5 text-left">
              {formError && (
                <div className="p-3.5 bg-crimson-50 border border-crimson-200 rounded-xl flex items-start gap-2.5 text-xs font-medium text-crimson-700">
                  <AlertCircle className="w-4 h-4 text-crimson-600 shrink-0 mt-0.5 stroke-[2]" />
                  <div className="leading-relaxed">{formError}</div>
                </div>
              )}

              {step === 'form' ? (
                <form onSubmit={handleRegister} className="space-y-4">
                  <Input
                    label="Full Name"
                    type="text"
                    leftIcon={User}
                    placeholder="e.g. Maya Lin"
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
                    placeholder="maya@studio.com"
                    value={email}
                    error={errors.email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (formError) setFormError('');
                    }}
                    required
                  />

                  <div className="space-y-2">
                    <Input
                      label="Password"
                      type={showPassword ? 'text' : 'password'}
                      leftIcon={Lock}
                      placeholder="At least 8 characters"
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
                    />

                    {password && (
                      <div className="space-y-1.5 pt-1">
                        <div className="flex items-center justify-between text-[11px] font-medium text-ink-600">
                          <span>Password strength</span>
                          <span className="font-semibold">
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
                                    ? 'bg-forest-500'
                                    : strength >= 50
                                    ? 'bg-ochre-400'
                                    : 'bg-signal'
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
                  <div className="flex items-center gap-3 p-3.5 bg-forest-50 border border-forest-200 rounded-xl">
                    <div className="w-9 h-9 bg-forest-500 text-white rounded-lg flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4 stroke-[2.25]" />
                    </div>
                    <p className="text-xs text-ink-700 leading-snug">
                      Enter the 6-digit OTP sent to <strong className="font-mono text-ink">{email}</strong> via Brevo transactional email.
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
                    Confirm Code &amp; Continue
                  </Button>

                  <div className="flex items-center justify-between text-xs pt-2 font-medium">
                    <button
                      type="button"
                      onClick={() => {
                        setStep('form');
                        setOtp('');
                        setFormError('');
                      }}
                      className="text-ink-600 hover:text-ink underline"
                    >
                      Change email
                    </button>

                    <button
                      type="button"
                      onClick={handleResend}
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
                Already registered?{' '}
                <Link
                  to="/login"
                  className="font-semibold text-signal hover:text-signal-600 transition-colors"
                >
                  Sign in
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

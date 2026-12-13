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
    <div className="min-h-screen bg-paper-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md space-y-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-3">
            <div className="w-10 h-10 bg-signal border-2 border-ink shadow-brutal-xs text-ink flex items-center justify-center font-display text-lg">
              TF
            </div>
            <span className="font-display text-2xl uppercase text-ink tracking-tight">
              TeamFlow
            </span>
          </Link>
          <span className="font-mono text-[11px] font-bold uppercase px-2 py-1 border-2 border-ink bg-white">
            NEW // ACCOUNT
          </span>
        </div>

        <div className="bg-white border-2 border-ink shadow-brutal-xl">
          <div className="px-6 py-5 bg-paper-100 border-b-2 border-ink text-left">
            <h1 className="text-xl font-display uppercase text-ink tracking-tight">
              {step === 'form' ? 'Provision Workspace' : 'Verify Work Email'}
            </h1>
            <p className="text-xs font-medium text-ink-600 mt-1">
              {step === 'form'
                ? 'Launch an isolated multi-project workspace in under a minute.'
                : `Enter the 6-digit verification code sent to ${email}.`}
            </p>
          </div>

          <div className="p-6 sm:p-8 space-y-5 text-left">
            {formError && (
              <div className="p-3.5 bg-crimson-50 border-2 border-ink shadow-brutal-xs flex items-start gap-2.5 text-xs font-semibold text-crimson-700">
                <AlertCircle className="w-4 h-4 text-crimson-600 shrink-0 mt-0.5 stroke-[2.5]" />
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
                  />

                  {password && (
                    <div className="space-y-1.5 pt-1">
                      <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase text-ink">
                        <span>Entropy Check</span>
                        <span>
                          {strength >= 100 ? 'STRONG' : strength >= 50 ? 'GOOD' : 'WEAK'}
                        </span>
                      </div>
                      <div className="grid grid-cols-4 gap-1 h-2">
                        {[25, 50, 75, 100].map((threshold) => (
                          <div
                            key={threshold}
                            className={`border border-ink ${
                              strength >= threshold
                                ? strength >= 100
                                  ? 'bg-forest-500'
                                  : strength >= 50
                                  ? 'bg-ochre-400'
                                  : 'bg-signal'
                                : 'bg-paper-100'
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
                  <p className="text-xs font-mono font-bold text-crimson-600">
                    ERR: {errors.terms}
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
                  Create Workspace & Verify
                </Button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <div className="flex items-center gap-3 p-3.5 bg-forest-50 border-2 border-ink">
                  <div className="w-10 h-10 bg-forest-500 border-2 border-ink text-white flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5 stroke-[2.5]" />
                  </div>
                  <p className="text-xs font-medium text-ink leading-snug">
                    Enter the 6-digit OTP sent to <strong className="font-mono">{email}</strong> via Brevo transactional email.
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
                  Confirm Code & Continue
                </Button>

                <div className="flex items-center justify-between text-xs pt-2 font-mono font-bold">
                  <button
                    type="button"
                    onClick={() => {
                      setStep('form');
                      setOtp('');
                      setFormError('');
                    }}
                    className="text-ink-600 hover:text-ink underline uppercase"
                  >
                    Change email
                  </button>

                  <button
                    type="button"
                    onClick={handleResend}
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
              Already registered?{' '}
              <Link
                to="/login"
                className="font-heading font-extrabold uppercase text-ink hover:text-signal underline"
              >
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;

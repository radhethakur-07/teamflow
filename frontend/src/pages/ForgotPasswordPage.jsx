import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Mail,
  ArrowLeft,
  CheckCircle2,
  Lock,
  KeyRound,
  Eye,
  EyeOff,
  AlertCircle,
} from 'lucide-react';
import { useToast } from '../context/ToastContext.jsx';
import authService from '../services/authService.js';
import Input from '../components/common/Input.jsx';
import Button from '../components/common/Button.jsx';
import { BrandMark, CherryBranchCorner } from '../components/common/BotanicalMotifs.jsx';

export const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const toast = useToast();

  const [step, setStep] = useState('request'); // 'request' | 'reset' | 'completed'
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState('');

  const handleRequestReset = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsLoading(true);
    setFormError('');

    try {
      await authService.forgotPassword({ email });
      toast.success('Recovery verification code sent to your email.');
      setStep('reset');
    } catch (err) {
      setFormError(err.message || 'Failed to request password reset.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!otp || otp.length !== 6) {
      setFormError('Please enter the 6-digit verification code.');
      return;
    }

    if (!newPassword || newPassword.length < 8) {
      setFormError('New password must be at least 8 characters long.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setFormError('Passwords do not match. Please re-enter.');
      return;
    }

    setIsLoading(true);

    try {
      await authService.resetPassword({
        email,
        otp,
        newPassword,
      });

      toast.success('Password reset complete. You can now sign in.');
      setStep('completed');
    } catch (err) {
      setFormError(err.message || 'Invalid or expired recovery code.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-washi-grain flex flex-col justify-center py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Deep Forest & Sakura Illustration Panel */}
        <div className="relative overflow-hidden hidden lg:flex lg:col-span-5 border-2 border-forest-900 text-cream rounded-3xl p-8 flex-col justify-between text-left min-h-[470px] shadow-postal bg-forest-950">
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
                Safe account{' '}
                <span className="font-editorial italic font-normal text-sakura-200 text-[1.15em]">
                  recovery.
                </span>
              </h2>
              <p className="text-sm text-cream/90 leading-relaxed font-medium">
                We will send a single-use 6-digit code via Brevo transactional email so you can rotate credentials safely.
              </p>
            </div>
          </div>

          <div className="relative z-10 bg-forest-950/85 backdrop-blur-sm border border-sakura-200/35 rounded-2xl p-4">
            <p className="text-xs font-sans font-bold text-sakura-200">
              Token protection
            </p>
            <p className="text-xs text-peach-100/90 mt-1 leading-relaxed">
              Recovery codes are stored hashed on the server and expire automatically after use.
            </p>
          </div>
        </div>

        {/* Right Card */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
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

          <div className="bg-cream-50 bg-washi-grain border-2 border-forest-900 rounded-3xl shadow-postal overflow-hidden flex-1 flex flex-col justify-between">
            <div>
              <div className="h-2 w-full bg-gradient-to-r from-forest-900 via-sakura-200 to-peach-200" />
              <div className="px-6 py-5 border-b border-cream-300 bg-peach-cream-grad/75 text-left">
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-forest-900">
                  {step === 'request'
                    ? 'Reset your password'
                    : step === 'reset'
                    ? 'Verify recovery code'
                    : 'Password updated'}
                </h1>
                <p className="text-xs text-forest-900/75 font-medium mt-1">
                  {step === 'request'
                    ? 'Enter your account email to receive a 6-digit recovery code.'
                    : step === 'reset'
                    ? `Enter the 6-digit code sent to ${email} and set a new password.`
                    : 'Your password has been updated cleanly.'}
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6 text-left flex-1 flex flex-col justify-center">
              {formError && (
                <div
                  role="alert"
                  className="p-3.5 bg-crimson-50 border border-crimson-200 rounded-xl flex items-start gap-2.5 text-xs font-medium text-crimson-700"
                >
                  <AlertCircle className="w-4 h-4 text-crimson-600 shrink-0 mt-0.5 stroke-[2]" aria-hidden="true" />
                  <div className="leading-relaxed">{formError}</div>
                </div>
              )}

              {step === 'request' && (
                <form onSubmit={handleRequestReset} className="space-y-4">
                  <Input
                    label="Work Email"
                    type="email"
                    leftIcon={Mail}
                    placeholder="jane@company.com…"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (formError) setFormError('');
                    }}
                    required
                    spellCheck={false}
                    autoComplete="email"
                    autoFocus
                  />

                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    isLoading={isLoading}
                    className="w-full"
                  >
                    Send Recovery Code
                  </Button>
                </form>
              )}

              {step === 'reset' && (
                <form onSubmit={handleResetPassword} className="space-y-4">
                  <Input
                    label="6-Digit Recovery Code"
                    type="text"
                    inputMode="numeric"
                    placeholder="123456"
                    maxLength={6}
                    leftIcon={KeyRound}
                    value={otp}
                    onChange={(e) => {
                      const cleaned = e.target.value.replace(/\D/g, '').slice(0, 6);
                      setOtp(cleaned);
                      if (formError) setFormError('');
                    }}
                    className="font-mono tracking-[0.25em] text-base font-semibold"
                    required
                    spellCheck={false}
                    autoFocus
                  />

                  <Input
                    label="New Password"
                    type={showPassword ? 'text' : 'password'}
                    leftIcon={Lock}
                    placeholder="Minimum 8 characters…"
                    value={newPassword}
                    onChange={(e) => {
                      setNewPassword(e.target.value);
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

                  <Input
                    label="Confirm New Password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    leftIcon={Lock}
                    placeholder="Re-enter password…"
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      if (formError) setFormError('');
                    }}
                    rightElement={
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="text-ink-400 hover:text-forest-900 transition-colors focus-visible:outline-none p-1"
                        aria-label={showConfirmPassword ? 'Hide confirmation password' : 'Show confirmation password'}
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="w-4 h-4 stroke-[1.9]" aria-hidden="true" />
                        ) : (
                          <Eye className="w-4 h-4 stroke-[1.9]" aria-hidden="true" />
                        )}
                      </button>
                    }
                    required
                    autoComplete="new-password"
                  />

                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    isLoading={isLoading}
                    className="w-full"
                  >
                    Reset Password
                  </Button>
                </form>
              )}

              {step === 'completed' && (
                <div className="text-center space-y-4 py-2">
                  <div className="w-11 h-11 bg-forest-100 text-forest-700 rounded-xl flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6 stroke-[2]" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-display font-semibold text-lg text-forest-900">
                      Password Updated
                    </h4>
                    <p className="text-xs text-ink-600">
                      Your credentials have been reset. Sign in to resume work.
                    </p>
                  </div>
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => navigate('/login')}
                    className="w-full"
                  >
                    Sign In to Workspace
                  </Button>
                </div>
              )}

              <div className="text-center pt-5 border-t border-cream-300">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-forest-700 hover:text-forest-900 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5 stroke-[2]" aria-hidden="true" />
                  <span>Back to Sign In</span>
                </Link>
              </div>
            </div>

            <div className="px-6 py-3.5 bg-cream-200/80 border-t border-cream-300 flex items-center justify-between text-[11px] font-mono font-semibold text-forest-900/75">
              <span>Brevo Transactional Security</span>
              <span>Single-use OTP &bull; 10m expiry</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;

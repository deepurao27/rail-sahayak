import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Train, Mail, Lock, ArrowRight, CheckCircle2, KeyRound } from 'lucide-react';
import Input from '../components/common/Input';
import Button from '../components/common/Button';

export const ForgotPassword = () => {
  const [step, setStep] = useState(1); // 1: email, 2: code, 3: new password, 4: success
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSendLink = (e) => {
    e.preventDefault();
    if (!email) {
      setError('Please enter your registered email address.');
      return;
    }
    setError('');
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep(2);
    }, 600);
  };

  const handleVerifyCode = (e) => {
    e.preventDefault();
    if (!code || code.length < 4) {
      setError('Please enter the 6-digit verification code.');
      return;
    }
    setError('');
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep(3);
    }, 600);
  };

  const handleResetPassword = (e) => {
    e.preventDefault();
    if (!newPassword || newPassword !== confirmPassword) {
      setError('Passwords must match and meet minimum security criteria.');
      return;
    }
    setError('');
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep(4);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-rail-950 flex flex-col justify-center items-center p-4 sm:p-6 lg:p-8 rail-grid-pattern">
      <div className="w-full max-w-md glass-panel-glow rounded-3xl border border-blue-500/30 p-8 sm:p-10 shadow-2xl">
        <div className="text-center mb-6">
          <Link to="/" className="inline-flex items-center gap-2 mb-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-glow-blue/40">
              <Train className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold text-white font-sans">
              Rail<span className="text-blue-400">Sahayak</span>
            </span>
          </Link>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            {step === 1 && 'Reset Password'}
            {step === 2 && 'Enter Verification Code'}
            {step === 3 && 'Choose New Password'}
            {step === 4 && 'Password Reset Complete'}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {step === 1 && 'We will send secure instructions to your email.'}
            {step === 2 && `Enter the 6-digit OTP sent to ${email}`}
            {step === 3 && 'Create a strong, unique password for your account.'}
            {step === 4 && 'Your credentials have been securely updated.'}
          </p>
        </div>

        {error && (
          <div className="mb-5 p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-medium text-center">
            {error}
          </div>
        )}

        {/* Step 1: Request reset link */}
        {step === 1 && (
          <form onSubmit={handleSendLink} className="space-y-4">
            <Input
              label="Registered Email"
              id="email"
              type="email"
              placeholder="controller@railsahayak.gov.in"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={Mail}
              required
            />
            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={isLoading}
              icon={ArrowRight}
              className="w-full mt-2"
            >
              Send Reset Instructions
            </Button>
          </form>
        )}

        {/* Step 2: Enter OTP */}
        {step === 2 && (
          <form onSubmit={handleVerifyCode} className="space-y-4">
            <Input
              label="6-Digit Verification Code"
              id="code"
              placeholder="e.g. 583921"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              icon={KeyRound}
              required
            />
            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={isLoading}
              icon={ArrowRight}
              className="w-full mt-2"
            >
              Verify Code
            </Button>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="w-full text-center text-xs text-slate-400 hover:text-white"
            >
              Change email address
            </button>
          </form>
        )}

        {/* Step 3: New password */}
        {step === 3 && (
          <form onSubmit={handleResetPassword} className="space-y-4">
            <Input
              label="New Password"
              id="newPassword"
              type="password"
              placeholder="••••••••••••"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              icon={Lock}
              required
            />
            <Input
              label="Confirm New Password"
              id="confirmPassword"
              type="password"
              placeholder="••••••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              icon={Lock}
              required
            />
            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={isLoading}
              icon={ArrowRight}
              className="w-full mt-2"
            >
              Update Password
            </Button>
          </form>
        )}

        {/* Step 4: Success */}
        {step === 4 && (
          <div className="text-center py-4 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <p className="text-sm text-slate-300">
              Your password has been changed successfully. You can now sign in with your new credentials.
            </p>
            <Link to="/login" className="block w-full">
              <Button variant="primary" size="lg" className="w-full">
                Proceed to Login
              </Button>
            </Link>
          </div>
        )}

        {step !== 4 && (
          <div className="mt-6 text-center text-xs text-slate-400">
            Remember your credentials?{' '}
            <Link to="/login" className="text-blue-400 hover:text-blue-300 font-bold">
              Sign in
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;

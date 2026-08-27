import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Lock, Mail, User, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useResume } from '../context/ResumeContext';

export const AuthModal: React.FC = () => {
  const { authModalOpen, authModalMode, closeAuthModal, openAuthModal, login, signup } = useResume();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [stepMessage, setStepMessage] = useState('');

  if (!authModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (authModalMode === 'login') {
      await login(email || 'demo.user@example.com', password);
    } else if (authModalMode === 'signup') {
      await signup(name || 'Alex Mercer', email || 'alex.mercer@devmail.io', password);
    } else if (authModalMode === 'forgot') {
      setStepMessage(`A secure password reset link has been dispatched to ${email || 'your email'}.`);
      setTimeout(() => {
        openAuthModal('login');
        setStepMessage('');
      }, 2500);
    } else if (authModalMode === 'verify') {
      setStepMessage('Email verified successfully. Logging into your workspace...');
      setTimeout(async () => {
        await login(email || 'alex.mercer@devmail.io', 'demo');
        setStepMessage('');
      }, 1500);
    }

    setIsLoading(false);
  };

  const handleGoogleAuth = async () => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    await login('alex.mercer@gmail.com');
    setIsLoading(false);
  };

  return (
    <div
      id="auth-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={closeAuthModal}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.2 }}
        className="bg-neutral-950 border border-neutral-800 text-white rounded-xl w-full max-w-md p-8 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          id="btn-close-auth-modal"
          onClick={closeAuthModal}
          className="absolute top-5 right-5 text-neutral-500 hover:text-white transition-colors p-1"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded bg-white text-black font-bold flex items-center justify-center font-mono text-sm tracking-tighter">
              AI
            </div>
            <span className="font-heading font-semibold text-lg tracking-tight">AI Resume Intelligence</span>
          </div>
          <h2 className="text-xl font-heading font-bold text-white mt-3">
            {authModalMode === 'login' && 'Sign in to your account'}
            {authModalMode === 'signup' && 'Create your account'}
            {authModalMode === 'forgot' && 'Reset your password'}
            {authModalMode === 'verify' && 'Verify your email address'}
          </h2>
          <p className="text-sm text-neutral-400 mt-1">
            {authModalMode === 'login' && 'Access your resume analyses, skill gap intelligence, and ATS reports.'}
            {authModalMode === 'signup' && 'Start optimizing your resume with deep AI understanding.'}
            {authModalMode === 'forgot' && 'Enter your verified email address to receive recovery instructions.'}
            {authModalMode === 'verify' && 'Enter the 6-digit confirmation code sent to your inbox.'}
          </p>
        </div>

        {stepMessage ? (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-neutral-900 border border-emerald-800/50 text-emerald-400 rounded-lg flex items-center gap-3 text-sm mb-4"
          >
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{stepMessage}</span>
          </motion.div>
        ) : (
          <>
            {/* Google Fast Auth */}
            {(authModalMode === 'login' || authModalMode === 'signup') && (
              <div className="space-y-3 mb-6">
                <button
                  id="btn-google-auth"
                  type="button"
                  onClick={handleGoogleAuth}
                  disabled={isLoading}
                  className="w-full py-2.5 px-4 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white rounded-lg font-medium text-sm transition-all flex items-center justify-center gap-3 cursor-pointer"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#EA4335"
                      d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z"
                    />
                    <path
                      fill="#4285F4"
                      d="M23.5 12.3c0-.8-.1-1.7-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.8s.2-2.1.4-2.8L1.9 6.3C.7 8.7 0 10.8 0 12s.7 3.3 1.9 5.7l3.7-2.9z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.2L1.9 16c1.8 3.7 5.6 7 10.1 7z"
                    />
                  </svg>
                  Continue with Google
                </button>
                <div className="relative flex items-center justify-center">
                  <div className="border-t border-neutral-800 w-full" />
                  <span className="bg-neutral-950 px-3 text-xs text-neutral-500 font-mono uppercase">
                    or email
                  </span>
                  <div className="border-t border-neutral-800 w-full" />
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {authModalMode === 'signup' && (
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1.5">Full Name</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-neutral-500 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-lg pl-9 pr-3 py-2 text-sm text-white focus:outline-none focus:border-white transition-colors"
                    />
                  </div>
                </div>
              )}

              {authModalMode !== 'verify' && (
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1.5">Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-neutral-500 absolute left-3 top-3" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex.mercer@devmail.io"
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-lg pl-9 pr-3 py-2 text-sm text-white focus:outline-none focus:border-white transition-colors"
                    />
                  </div>
                </div>
              )}

              {(authModalMode === 'login' || authModalMode === 'signup') && (
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-medium text-neutral-300">Password</label>
                    {authModalMode === 'login' && (
                      <button
                        type="button"
                        onClick={() => openAuthModal('forgot')}
                        className="text-xs text-neutral-400 hover:text-white transition-colors"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-neutral-500 absolute left-3 top-3" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-lg pl-9 pr-3 py-2 text-sm text-white focus:outline-none focus:border-white transition-colors"
                    />
                  </div>
                </div>
              )}

              {authModalMode === 'verify' && (
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1.5">Verification Code</label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value)}
                    placeholder="123456"
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2.5 text-center tracking-widest font-mono text-lg text-white focus:outline-none focus:border-white transition-colors"
                  />
                </div>
              )}

              <button
                id="btn-submit-auth"
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 px-4 bg-white hover:bg-neutral-200 text-black font-semibold rounded-lg text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer mt-2"
              >
                {isLoading ? (
                  <span className="inline-block animate-spin w-4 h-4 border-2 border-black border-t-transparent rounded-full" />
                ) : (
                  <>
                    <span>
                      {authModalMode === 'login' && 'Sign In'}
                      {authModalMode === 'signup' && 'Create Account'}
                      {authModalMode === 'forgot' && 'Send Reset Link'}
                      {authModalMode === 'verify' && 'Verify Code'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </>
        )}

        {/* Footer Navigation */}
        <div className="mt-6 pt-5 border-t border-neutral-900 text-center text-xs text-neutral-400">
          {authModalMode === 'login' ? (
            <p>
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => openAuthModal('signup')}
                className="text-white hover:underline font-medium"
              >
                Sign up free
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => openAuthModal('login')}
                className="text-white hover:underline font-medium"
              >
                Sign in
              </button>
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
};

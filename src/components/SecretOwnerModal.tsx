import React, { useState } from 'react';
import { KeyRound, Lock, Mail, ShieldAlert, X, Sparkles, CheckCircle } from 'lucide-react';
import { OwnerAuth } from '../types';

interface SecretOwnerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessLogin: (authData: OwnerAuth) => void;
}

export const SecretOwnerModal: React.FC<SecretOwnerModalProps> = ({
  isOpen,
  onClose,
  onSuccessLogin,
}) => {
  const [loginMode, setLoginMode] = useState<'pin' | 'email'>('pin');
  const [pin, setPin] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    try {
      const payload = loginMode === 'pin' ? { pin } : { email, password };
      const res = await fetch('/api/auth/owner-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success && data.token) {
        // Store in localStorage for session persistence
        localStorage.setItem('vidstatus_owner_token', data.token);
        onSuccessLogin({
          isAuthenticated: true,
          token: data.token,
          email: data.email || 'owner@vidstatustamil.com',
        });
        onClose();
      } else {
        setErrorMsg(data.error || 'Authentication failed. Incorrect PIN or credentials.');
      }
    } catch (err: any) {
      setErrorMsg('Server authentication error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#121212]/90 backdrop-blur-2xl animate-fade-in">
      <div className="w-full max-w-sm bg-[#1A1D20] border border-[#6D8196]/50 rounded-[20px] p-6 text-[#FFFFE3] shadow-[0_0_30px_rgba(109,129,150,0.25)] relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-[#121212] border border-[#6D8196]/30 text-[#CBCBCB] hover:text-[#FFFFE3]"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="flex flex-col items-center text-center mb-5">
          <div className="p-3.5 rounded-full bg-[#6D8196]/30 border border-[#FFFFE3]/30 text-[#FFFFE3] mb-3 shadow-lg">
            <KeyRound className="w-7 h-7 text-[#FFFFE3]" />
          </div>
          <h3 className="text-lg font-bold text-[#FFFFE3]">Secret Owner Access</h3>
          <p className="text-xs text-[#CBCBCB] mt-1 max-w-xs">
            Restricted publisher portal for uploading & managing Tamil video statuses.
          </p>
        </div>

        {/* Mode Toggle Pills */}
        <div className="flex rounded-full bg-[#121212] p-1 border border-[#6D8196]/30 mb-4">
          <button
            type="button"
            onClick={() => {
              setLoginMode('pin');
              setErrorMsg('');
            }}
            className={`flex-1 py-1.5 text-xs font-bold rounded-full transition-all ${
              loginMode === 'pin'
                ? 'bg-[#6D8196] text-[#FFFFE3] shadow-md'
                : 'text-[#CBCBCB] hover:text-[#FFFFE3]'
            }`}
          >
            Owner PIN (Fast)
          </button>
          <button
            type="button"
            onClick={() => {
              setLoginMode('email');
              setErrorMsg('');
            }}
            className={`flex-1 py-1.5 text-xs font-bold rounded-full transition-all ${
              loginMode === 'email'
                ? 'bg-[#6D8196] text-[#FFFFE3] shadow-md'
                : 'text-[#CBCBCB] hover:text-[#FFFFE3]'
            }`}
          >
            Email + Password
          </button>
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-red-950/80 border border-red-500/50 text-red-200 text-xs flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleLoginSubmit} className="space-y-3.5">
          {loginMode === 'pin' ? (
            <div>
              <label className="block text-xs font-semibold text-[#CBCBCB] mb-1.5">
                4-Digit Secret Owner PIN
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#6D8196] absolute left-3 top-3" />
                <input
                  type="password"
                  maxLength={6}
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter secret PIN..."
                  autoFocus
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#121212] border border-[#6D8196]/40 text-[#FFFFE3] text-sm outline-none focus:border-[#FFFFE3]/60 tracking-widest text-center font-mono"
                />
              </div>
              <p className="text-[10px] text-[#CBCBCB]/60 mt-1 text-center">
                Default Owner PIN: <code className="text-[#FFFFE3]">7777</code>
              </p>
            </div>
          ) : (
            <>
              <div>
                <label className="block text-xs font-semibold text-[#CBCBCB] mb-1">
                  Owner Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#6D8196] absolute left-3 top-3" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="owner@vidstatustamil.com"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#121212] border border-[#6D8196]/40 text-[#FFFFE3] text-xs outline-none focus:border-[#FFFFE3]/60"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#CBCBCB] mb-1">
                  Owner Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#6D8196] absolute left-3 top-3" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#121212] border border-[#6D8196]/40 text-[#FFFFE3] text-xs outline-none focus:border-[#FFFFE3]/60"
                  />
                </div>
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-full bg-[#6D8196] hover:bg-[#4A5D70] text-[#FFFFE3] font-bold text-xs shadow-lg transition-all active:scale-95 border border-[#FFFFE3]/30 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <span>Authenticating Owner...</span>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-[#FFFFE3]" />
                <span>Verify & Unlock Owner Portal</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

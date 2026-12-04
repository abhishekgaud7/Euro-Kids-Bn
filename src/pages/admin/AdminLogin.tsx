import React, { useState } from 'react';
import { ShieldCheck, Lock, Key, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import {
  getLockoutState,
  recordFailedAttempt,
  clearLockout,
  verifyOwnerPasscode
} from '../../utils/auth';

interface AdminLoginProps {
  onLoginSuccess: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess }) => {
  const [password, setPassword] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isVerifying) return;

    const lockout = getLockoutState();
    if (lockout.lockedUntil > Date.now()) {
      const remainingMinutes = Math.ceil((lockout.lockedUntil - Date.now()) / 60_000);
      toast.error(`Too many failed attempts. Try again in ${remainingMinutes} minute(s).`);
      return;
    }

    setIsVerifying(true);
    try {
      const isValid = await verifyOwnerPasscode(password);
      if (isValid) {
        clearLockout();
        setPassword('');
        toast.success('Access Granted! Welcome to School Control Panel.');
        onLoginSuccess();
      } else {
        const next = recordFailedAttempt();
        if (next.lockedUntil > Date.now()) {
          toast.error('Too many failed attempts! Access locked for 5 minutes.');
        } else {
          toast.error(`Incorrect Owner Security Key! (Attempt ${next.attempts} of 5)`);
        }
      }
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4 bg-slate-900">
      <div className="bg-slate-800 text-white rounded-3xl p-8 max-w-md w-full border border-slate-700 shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center mx-auto shadow-lg">
            <ShieldCheck className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-black text-white">Owner Security Gate</h2>
          <p className="text-xs text-amber-400 font-semibold">
            EuroKids Balwant Nagar • Protected Access
          </p>
        </div>

        <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-700 text-xs text-slate-300 space-y-1">
          <div className="flex items-center gap-1.5 text-amber-400 font-bold">
            <Lock className="w-4 h-4" />
            <span>Protected Owner Control Panel</span>
          </div>
          <p className="text-[11px] text-slate-400">
            This portal is restricted to EuroKids Balwant Nagar school management and pedagogy directors only.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
              Enter Owner Passcode / Security Key *
            </label>
            <div className="relative">
              <Key className="w-4 h-4 text-amber-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                autoComplete="current-password"
                placeholder="Enter security key..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900 border border-slate-700 focus:ring-2 focus:ring-amber-500 outline-none text-xs text-white font-mono tracking-widest"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isVerifying}
            className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-60 text-slate-950 font-black text-xs shadow-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{isVerifying ? 'Verifying...' : 'Unlock School Control Panel'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};

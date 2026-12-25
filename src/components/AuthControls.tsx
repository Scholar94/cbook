import React from 'react';
import { Cloud, LogOut } from 'lucide-react';
import { useFirebaseAuth } from './AuthContext';

export const CloudSyncButton: React.FC = () => {
  const { user, authReady, signingIn, authError, signInWithGoogle, signOutUser } = useFirebaseAuth();

  if (!authReady) {
    return null;
  }

  if (user) {
    const initials = (user.displayName || user.email || 'U')
      .split(/\s+/)
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    return (
      <div className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0">
        <span
          className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-900 text-[11px] font-semibold"
          title={`Cloud sync active for ${user.displayName || user.email}`}
        >
          <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-emerald-700 text-white text-[9px] font-bold">
            {initials}
          </span>
          <span className="hidden sm:inline">Synced</span>
        </span>
        <button
          type="button"
          onClick={signOutUser}
          className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 text-[11px] font-medium cursor-pointer"
          title="Sign out of cloud sync"
        >
          <LogOut className="w-3 h-3" />
          <span className="hidden md:inline">Sign out</span>
        </button>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0">
      <button
        type="button"
        onClick={signInWithGoogle}
        disabled={signingIn}
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-900 text-[11px] font-semibold cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
        title="Sign in with Google to sync progress, gradebook & certificates across devices"
      >
        <Cloud className="w-3 h-3" />
        {signingIn ? 'Signing in…' : 'Sign in & sync'}
      </button>
      {authError && (
        <span className="text-[10px] text-red-700 hidden lg:inline">{authError}</span>
      )}
    </div>
  );
};

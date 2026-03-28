import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ToastContainer, Toast, nextToastId } from './Toast';

export function AuthPage({ type, onBack, onSuccess }: { type: 'login' | 'signup', onBack: () => void, onSuccess: (token: string) => void }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const addToast = (message: string) => {
    const id = nextToastId();
    setToasts(prev => [...prev, { id, message }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 5000);
  };
  const dismissToast = (id: number) => setToasts(prev => prev.filter(t => t.id !== id));

  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [usernameOrEmail, setUsernameOrEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (type === 'signup') {
      if (!email.trim()) { addToast('Email is required.'); return; }
      if (!username.trim()) { addToast('Username is required.'); return; }
      if (username.length < 3) { addToast('Username must be at least 3 characters.'); return; }
      if (username.length > 50) { addToast('Username must be at most 50 characters.'); return; }
      if (!/^[a-zA-Z0-9_-]+$/.test(username)) {
        addToast('Username may only contain letters, numbers, underscores, and dashes.');
        return;
      }
      if (password.length < 8) { addToast('Password must be at least 8 characters.'); return; }
      if (password.length > 64) { addToast('Password must be at most 64 characters.'); return; }
      if (!/[a-zA-Z]/.test(password)) { addToast('Password must contain at least one letter.'); return; }
      if (!/[0-9]/.test(password)) { addToast('Password must contain at least one number.'); return; }
      if (password !== confirmPassword) { addToast('Passwords do not match.'); return; }

      setLoading(true);
      try {
        const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/auth/signup`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, username, password }),
        });
        if (!res.ok) {
          const err = await res.json().catch(() => null);
          addToast(err?.message || err?.error || `Signup failed (HTTP ${res.status}).`);
        } else {
          const data = await res.json();
          if (data.token) {
            localStorage.setItem('cirno_token', data.token);
            onSuccess(data.token);
          } else {
            addToast('Unexpected response from server.');
          }
        }
      } catch {
        addToast('Network error. Please try again.');
      } finally {
        setLoading(false);
      }
    } else {
      if (!usernameOrEmail.trim()) { addToast('Username or email is required.'); return; }
      if (!password) { addToast('Password is required.'); return; }

      setLoading(true);
      try {
        const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ usernameOrEmail, password }),
        });
        if (!res.ok) {
          const err = await res.json().catch(() => null);
          addToast(err?.message || err?.error || `Login failed (HTTP ${res.status}).`);
        } else {
          const data = await res.json();
          if (data.token) {
            localStorage.setItem('cirno_token', data.token);
            onSuccess(data.token);
          } else {
            addToast('Unexpected response from server.');
          }
        }
      } catch {
        addToast('Network error. Please try again.');
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="h-screen w-screen bg-neutral-950 text-neutral-50 flex selection:bg-neutral-800 relative overflow-hidden">
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div
        className="flex-1 flex flex-col justify-center px-16 lg:px-24 z-10"
      >
        <h1 className="text-5xl lg:text-7xl font-mono font-bold tracking-tight text-sky-400 leading-[1.1] mb-6">
          {type === 'login' ? 'Welcome Back.' : 'We are excited to have you!'}
        </h1>
        <p className="text-lg lg:text-xl text-neutral-400 font-light tracking-wide max-w-lg leading-relaxed">
          {type === 'login'
            ? 'Your schedule, your growth — pick up right where you left off.'
            : 'We value your success, academically and mentally.'}
        </p>
      </div>

      <div
        className="w-1/3 min-w-[360px] flex items-center justify-center z-10 p-8"
      >
        <div className="w-full max-w-sm p-8 bg-neutral-900/40 backdrop-blur-xl rounded-2xl border border-neutral-800/50 shadow-2xl">
          <h2 className="text-3xl font-mono font-bold text-sky-400 mb-2">
            {type === 'login' ? 'Login' : 'Sign Up'}
          </h2>
          <p className="text-neutral-400 mb-8 text-sm">
            {type === 'login' ? 'Enter your credentials to continue.' : 'Create an account to start scheduling.'}
          </p>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          {type === 'signup' ? (
            <>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-neutral-400 uppercase tracking-wider">Email</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="bg-neutral-950/50 border border-neutral-800 rounded-lg px-4 py-3 text-neutral-50 focus:outline-none focus:border-sky-500/50 transition-colors placeholder:text-neutral-700"
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-neutral-400 uppercase tracking-wider">Username</label>
                <input
                  type="text"
                  placeholder="your_username"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  className="bg-neutral-950/50 border border-neutral-800 rounded-lg px-4 py-3 text-neutral-50 focus:outline-none focus:border-sky-500/50 transition-colors placeholder:text-neutral-700"
                  required
                />
              </div>
            </>
          ) : (
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-neutral-400 uppercase tracking-wider">Username or Email</label>
              <input
                type="text"
                placeholder="username or you@example.com"
                value={usernameOrEmail}
                onChange={e => setUsernameOrEmail(e.target.value)}
                className="bg-neutral-950/50 border border-neutral-800 rounded-lg px-4 py-3 text-neutral-50 focus:outline-none focus:border-sky-500/50 transition-colors placeholder:text-neutral-700"
                required
              />
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-neutral-400 uppercase tracking-wider">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="bg-neutral-950/50 border border-neutral-800 rounded-lg px-4 py-3 text-neutral-50 focus:outline-none focus:border-sky-500/50 transition-colors placeholder:text-neutral-700"
              required
            />
          </div>

          {type === 'signup' && (
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-neutral-400 uppercase tracking-wider">Confirm Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                className="bg-neutral-950/50 border border-neutral-800 rounded-lg px-4 py-3 text-neutral-50 focus:outline-none focus:border-sky-500/50 transition-colors placeholder:text-neutral-700"
                required
              />
            </div>
          )}

          <button type="submit" disabled={loading} className="mt-4 px-8 py-3.5 bg-sky-500 text-neutral-950 rounded-lg font-medium hover:bg-sky-400 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
            {loading ? 'Please wait...' : type === 'login' ? 'Login' : 'Create Account'}
            {!loading && <ChevronRight size={18} />}
          </button>
        </form>

        <button onClick={onBack} className="mt-8 text-neutral-500 hover:text-neutral-300 text-sm flex items-center gap-2 transition-colors mx-auto">
          <ChevronLeft size={16} /> Back to Home
        </button>
        </div>
      </div>
    </div>
  );
}

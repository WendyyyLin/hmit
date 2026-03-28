import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HeroPage } from './components/HeroPage';
import { AuthPage } from './components/AuthPage';
import { CalendarPage } from './components/CalendarPage';

function hasValidToken(): boolean {
  const token = localStorage.getItem('cirno_token');
  if (!token) return false;
  const parts = token.split('.');
  return parts.length === 3 && parts.every(p => p.length > 0);
}

export default function App() {
  const [route, setRoute] = useState<'hero' | 'calendar' | 'signup' | 'login'>(() =>
    hasValidToken() ? 'calendar' : 'hero'
  );

  const handleAuthSuccess = (token: string) => {
    localStorage.setItem('cirno_token', token);
    setRoute('calendar');
  };

  const handleLogout = () => {
    localStorage.removeItem('cirno_token');
    setRoute('hero');
  };

  return (
    <AnimatePresence mode="wait">
      {route === 'hero' && (
        <motion.div key="hero" initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }} className="absolute inset-0">
          <HeroPage onGoToSignup={() => setRoute('signup')} onGoToLogin={() => setRoute('login')} />
        </motion.div>
      )}
      {route === 'signup' && (
        <motion.div key="signup" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }} className="absolute inset-0">
          <AuthPage type="signup" onBack={() => setRoute('hero')} onSuccess={handleAuthSuccess} />
        </motion.div>
      )}
      {route === 'login' && (
        <motion.div key="login" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }} className="absolute inset-0">
          <AuthPage type="login" onBack={() => setRoute('hero')} onSuccess={handleAuthSuccess} />
        </motion.div>
      )}
      {route === 'calendar' && (
        <motion.div key="calendar" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="absolute inset-0">
          <CalendarPage onGoHome={() => setRoute('hero')} onLogout={handleLogout} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

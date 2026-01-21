import { useState } from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';
import { Signup } from './Signup';
import { Login } from './Login';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.3 }}
        className="bg-slate-50 rounded-lg shadow-2xl max-w-md w-full"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200 bg-gradient-to-r from-indigo-600 to-purple-600">
          <h1 className="text-2xl font-bold text-white">NexaWorks</h1>
          <button
            onClick={onClose}
            className="text-white hover:opacity-80 transition-opacity"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-8">
          {authMode === 'login' ? (
            <Login
              onLoginSuccess={onClose}
              onSignupClick={() => setAuthMode('signup')}
            />
          ) : (
            <Signup
              onSignupSuccess={onClose}
              onLoginClick={() => setAuthMode('login')}
            />
          )}
        </div>
      </motion.div>
    </div>
  );
}

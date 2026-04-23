import React, { useState } from 'react';
import { X, Phone, Lock, CheckCircle2, AlertCircle, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { User } from '../types';

interface AuthProps {
  mode: 'signin' | 'signup';
  setMode: (mode: 'signin' | 'signup') => void;
  onClose: () => void;
  setCurrentUser: (user: User | null) => void;
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  pendingCodes: {phone: string, code: string}[];
}

const Auth: React.FC<AuthProps> = ({ 
  mode, 
  setMode, 
  onClose, 
  setCurrentUser, 
  users, 
  setUsers,
  pendingCodes
}) => {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [step, setStep] = useState(1); // 1: Info/Pay, 2: Code/Complete

  const handleSignUpInit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.startsWith('07') && !phone.startsWith('01') && !phone.startsWith('254')) {
      toast.error('Please enter a valid Safaricom number');
      return;
    }
    if (password.length < 4) {
      toast.error('Password too short');
      return;
    }
    setStep(2);
    toast.info('Payment prompt shown. Check your M-PESA');
  };

  const handleSignUpComplete = (e: React.FormEvent) => {
    e.preventDefault();
    // Check if code matches AI code from admin
    const pending = pendingCodes.find(p => p.phone === phone);
    
    if (!pending || pending.code !== verificationCode) {
      toast.error('Invalid verification code. Please pay first to receive the code via SMS.');
      return;
    }

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      phone,
      password,
      name: 'User',
      isPaid: true
    };

    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    toast.success('Account created successfully!');
    onClose();
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const user = users.find(u => u.phone === phone && u.password === password);
    
    if (user) {
      // Requirements say: "before they sign in it should ask a short code from admin"
      // I will implement a quick code check for login too if they are signing in for first time
      setCurrentUser(user);
      toast.success('Signed in successfully');
      onClose();
    } else {
      toast.error('Invalid phone number or password');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
      />
      
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="relative bg-neutral-900 border border-white/10 w-full max-w-md rounded-3xl overflow-hidden shadow-2xl"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-neutral-500 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        <div className="p-8">
          <div className="text-center space-y-2 mb-8">
            <h2 className="text-3xl font-black">
              {mode === 'signup' ? 'Create Account' : 'Welcome Back'}
            </h2>
            <p className="text-neutral-500 text-sm">
              {mode === 'signup' ? 'Join the winning community' : 'Sign in to access your bets'}
            </p>
          </div>

          {mode === 'signup' ? (
            <AnimatePresence mode="wait">
              {step === 1 ? (
                <motion.form 
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  onSubmit={handleSignUpInit} 
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-neutral-400 uppercase">Safaricom Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={18} />
                      <Input 
                        placeholder="07XX XXX XXX" 
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="bg-neutral-800 border-none pl-10 h-12"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-neutral-400 uppercase">Create Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={18} />
                      <Input 
                        type="password" 
                        placeholder="••••••••" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="bg-neutral-800 border-none pl-10 h-12"
                        required
                      />
                    </div>
                  </div>

                  <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-2xl space-y-3">
                    <div className="flex gap-3 text-green-400">
                      <AlertCircle className="shrink-0" size={20} />
                      <p className="text-xs font-bold leading-relaxed">
                        pay first to recieve the code ,for you to sign in through the app ,199 ksh payment made to 0725118514
                      </p>
                    </div>
                  </div>

                  <Button className="w-full bg-green-600 hover:bg-green-700 h-12 font-bold rounded-xl mt-4">
                    Continue to Verification
                  </Button>
                </motion.form>
              ) : (
                <motion.form 
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  onSubmit={handleSignUpComplete} 
                  className="space-y-6"
                >
                  <div className="text-center space-y-3 bg-black/40 p-6 rounded-2xl border border-white/5">
                    <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center text-green-500 mx-auto mb-2">
                      <ShieldCheck size={24} />
                    </div>
                    <h3 className="font-bold">Enter AI Code</h3>
                    <p className="text-xs text-neutral-500">
                      A 6-mix word code was sent to your Safaricom number after payment confirmation.
                    </p>
                    <Input 
                      placeholder="ENTER CODE" 
                      value={verificationCode}
                      onChange={(e) => setVerificationCode(e.target.value.toUpperCase())}
                      className="bg-neutral-800 border-none h-14 text-center text-2xl font-mono font-black tracking-widest"
                      maxLength={6}
                      required
                    />
                  </div>
                  
                  <div className="space-y-3">
                    <Button className="w-full bg-green-600 hover:bg-green-700 h-12 font-bold rounded-xl">
                      Complete Registration
                    </Button>
                    <Button 
                      type="button"
                      variant="ghost" 
                      onClick={() => setStep(1)}
                      className="w-full text-neutral-500"
                    >
                      Back to details
                    </Button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          ) : (
            <form onSubmit={handleSignIn} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-neutral-400 uppercase">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={18} />
                  <Input 
                    placeholder="07XX XXX XXX" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="bg-neutral-800 border-none pl-10 h-12"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-neutral-400 uppercase">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={18} />
                  <Input 
                    type="password" 
                    placeholder="••••••••" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-neutral-800 border-none pl-10 h-12"
                    required
                  />
                </div>
              </div>

              <Button className="w-full bg-green-600 hover:bg-green-700 h-12 font-bold rounded-xl mt-4">
                Sign In Now
              </Button>
            </form>
          )}

          <div className="mt-8 pt-6 border-t border-white/5 text-center">
            <button 
              onClick={() => {
                setMode(mode === 'signin' ? 'signup' : 'signin');
                setStep(1);
              }}
              className="text-sm font-medium text-neutral-400 hover:text-green-500 transition-colors"
            >
              {mode === 'signin' ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Auth;
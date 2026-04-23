import React, { useState, useEffect } from 'react';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';
import Navbar from './components/Navbar';
import Home from './components/Home';
import GroupChat from './components/GroupChat';
import SureBets from './components/SureBets';
import AdminPanel from './components/AdminPanel';
import Auth from './components/Auth';
import MetaAI from './components/MetaAI';
import { User, Bet, ChatMessage, AppState } from './types';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [isAdmin, setIsAdmin] = useState(false);
  const [isMetaAIOpen, setIsMetaAIOpen] = useState(false);

  // Mock Global State
  const [users, setUsers] = useState<User[]>([]);
  const [bets, setBets] = useState<Bet[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [pendingCodes, setPendingCodes] = useState<{phone: string, code: string}[]>([]);

  // Auto-delete bets after 5 hours
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const fiveHoursInMs = 5 * 60 * 60 * 1000;
      setBets(prevBets => prevBets.filter(bet => (now - bet.createdAt) < fiveHoursInMs));
    }, 60000); // Check every minute
    return () => clearInterval(interval);
  }, []);

  const handleSignOut = () => {
    setCurrentUser(null);
    setIsAdmin(false);
    toast.success('Signed out successfully');
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans selection:bg-green-500/30">
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        currentUser={currentUser}
        isAdmin={isAdmin}
        onAuthClick={(mode) => {
          setAuthMode(mode);
          setShowAuth(true);
        }}
        onSignOut={handleSignOut}
      />

      <main className="container mx-auto px-4 pt-24 pb-12 min-h-[calc(100vh-80px)]">
        {activeTab === 'home' && <Home setActiveTab={setActiveTab} />}
        {activeTab === 'chat' && (
          <GroupChat 
            messages={messages} 
            setMessages={setMessages} 
            currentUser={currentUser} 
          />
        )}
        {activeTab === 'bets' && (
          <SureBets 
            bets={bets} 
            isAdmin={isAdmin}
            onDeleteBet={(id) => setBets(bets.filter(b => b.id !== id))}
          />
        )}
        {activeTab === 'admin' && (
          <AdminPanel 
            isAdmin={isAdmin} 
            setIsAdmin={setIsAdmin}
            bets={bets}
            setBets={setBets}
            users={users}
            pendingCodes={pendingCodes}
            setPendingCodes={setPendingCodes}
          />
        )}
      </main>

      <MetaAI isOpen={isMetaAIOpen} setIsOpen={setIsMetaAIOpen} />
      
      {showAuth && (
        <Auth 
          mode={authMode} 
          setMode={setAuthMode}
          onClose={() => setShowAuth(false)}
          setCurrentUser={setCurrentUser}
          users={users}
          setUsers={setUsers}
          pendingCodes={pendingCodes}
        />
      )}

      <Toaster position="top-center" richColors />
    </div>
  );
}

export default App;
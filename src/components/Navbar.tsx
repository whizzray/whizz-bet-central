import React from 'react';
import { Home as HomeIcon, MessageSquare, Trophy, Settings, UserCircle, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { User } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentUser: User | null;
  isAdmin: boolean;
  onAuthClick: (mode: 'signin' | 'signup') => void;
  onSignOut: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ 
  activeTab, 
  setActiveTab, 
  currentUser, 
  isAdmin, 
  onAuthClick, 
  onSignOut 
}) => {
  const tabs = [
    { id: 'home', label: 'Home', icon: HomeIcon },
    { id: 'chat', label: 'Group Chat', icon: MessageSquare },
    { id: 'bets', label: 'Sure Bets', icon: Trophy },
    { id: 'admin', label: 'Admin', icon: Settings },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center font-bold text-black text-sm">W</div>
          <span className="font-bold text-xl tracking-tighter hidden sm:block">WHIZZ <span className="text-green-500 font-black">BET TIPS</span></span>
        </div>

        <div className="flex items-center gap-1 sm:gap-4 overflow-x-auto no-scrollbar py-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full transition-all text-sm font-medium whitespace-nowrap ${
                activeTab === tab.id 
                ? 'bg-green-500 text-black' 
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <tab.icon size={16} />
              <span className="hidden md:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {currentUser ? (
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-end hidden sm:flex">
                <span className="text-xs font-bold text-green-500">{currentUser.phone}</span>
                <span className="text-[10px] text-neutral-400">Logged In</span>
              </div>
              <Button variant="ghost" size="icon" onClick={onSignOut} className="text-red-400 hover:text-red-300 hover:bg-red-400/10">
                <LogOut size={20} />
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => onAuthClick('signin')}
                className="text-white hover:bg-white/10"
              >
                Sign In
              </Button>
              <Button 
                size="sm" 
                onClick={() => onAuthClick('signup')}
                className="bg-green-600 hover:bg-green-700 text-white font-bold px-4"
              >
                Sign Up
              </Button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
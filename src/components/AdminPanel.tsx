import React, { useState } from 'react';
import { ShieldCheck, PlusCircle, Trash2, Key, Users, History, Cpu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { toast } from 'sonner';
import { Bet, User } from '../types';

interface AdminPanelProps {
  isAdmin: boolean;
  setIsAdmin: (val: boolean) => void;
  bets: Bet[];
  setBets: React.Dispatch<React.SetStateAction<Bet[]>>;
  users: User[];
  pendingCodes: {phone: string, code: string}[];
  setPendingCodes: React.Dispatch<React.SetStateAction<{phone: string, code: string}[]>>;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ 
  isAdmin, 
  setIsAdmin, 
  bets, 
  setBets, 
  users,
  pendingCodes,
  setPendingCodes
}) => {
  const [password, setPassword] = useState('');
  const [newBet, setNewBet] = useState({ title: '', odds: '', prediction: '', time: '' });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'marine@2026') {
      setIsAdmin(true);
      toast.success('Admin access granted');
    } else {
      toast.error('Invalid admin password');
    }
  };

  const generateAICode = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  };

  const handleAddBet = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBet.title || !newBet.odds || !newBet.prediction) return;
    
    const bet: Bet = {
      id: Math.random().toString(36).substr(2, 9),
      ...newBet,
      createdAt: Date.now()
    };
    
    setBets([bet, ...bets]);
    setNewBet({ title: '', odds: '', prediction: '', time: '' });
    toast.success('New sure bet slip posted!');
  };

  const handleApproveUser = (phone: string) => {
    const code = generateAICode();
    setPendingCodes([...pendingCodes, { phone, code }]);
    toast.info(`AI Code generated for ${phone}: ${code}. Sending via SMS simulation...`);
  };

  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto py-20">
        <Card className="bg-neutral-900 border-white/5">
          <CardHeader className="text-center space-y-2">
            <div className="mx-auto w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center text-green-500 mb-2">
              <Key size={24} />
            </div>
            <CardTitle>Admin Entrance</CardTitle>
            <CardDescription>Enter the restricted access password</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <Input 
                type="password" 
                placeholder="Enter admin password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-neutral-800 border-none h-12"
              />
              <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 font-bold h-12">
                Access Admin Settings
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-3xl font-black">ADMIN CONTROLLER</h2>
          <p className="text-neutral-500">Manage slips, users, and AI code generation</p>
        </div>
        <Button variant="outline" size="sm" onClick={() => setIsAdmin(false)} className="border-white/10">
          Exit Admin
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Post New Bet */}
        <div className="lg:col-span-1">
          <Card className="bg-neutral-900 border-white/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PlusCircle size={20} className="text-green-500" />
                Post New Slip
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddBet} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-neutral-500 uppercase">Match Title</label>
                  <Input 
                    placeholder="e.g. Arsenal vs Man City"
                    value={newBet.title}
                    onChange={(e) => setNewBet({...newBet, title: e.target.value})}
                    className="bg-neutral-800 border-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-neutral-500 uppercase">Odds</label>
                    <Input 
                      placeholder="e.g. 1.85"
                      value={newBet.odds}
                      onChange={(e) => setNewBet({...newBet, odds: e.target.value})}
                      className="bg-neutral-800 border-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-neutral-500 uppercase">Time</label>
                    <Input 
                      placeholder="e.g. 21:45 GMT"
                      value={newBet.time}
                      onChange={(e) => setNewBet({...newBet, time: e.target.value})}
                      className="bg-neutral-800 border-none"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-neutral-500 uppercase">Prediction</label>
                  <Input 
                    placeholder="e.g. Over 2.5 Goals"
                    value={newBet.prediction}
                    onChange={(e) => setNewBet({...newBet, prediction: e.target.value})}
                    className="bg-neutral-800 border-none"
                  />
                </div>
                <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 font-bold">
                  Publish Slip
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* AI Code Management & Users */}
        <div className="lg:col-span-2 space-y-8">
          <Card className="bg-neutral-900 border-white/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle className="flex items-center gap-2">
                <Cpu size={20} className="text-green-500" />
                Code AI App Controller
              </CardTitle>
              <div className="bg-green-500/10 text-green-500 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest">
                AI Active
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="p-4 bg-black/40 rounded-xl border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <h4 className="font-bold">Manual Trigger</h4>
                    <p className="text-xs text-neutral-500">Generate a new 6-mix word code for any number</p>
                  </div>
                  <Button 
                    variant="secondary" 
                    size="sm" 
                    onClick={() => {
                      const num = prompt('Enter Safaricom Number:');
                      if (num) handleApproveUser(num);
                    }}
                    className="bg-white/10 text-white hover:bg-white/20"
                  >
                    Generate AI Code
                  </Button>
                </div>

                <div className="space-y-4">
                  <h4 className="text-sm font-bold flex items-center gap-2">
                    <History size={16} />
                    Active AI Generated Codes
                  </h4>
                  <div className="max-h-[200px] overflow-y-auto space-y-2 pr-2">
                    {pendingCodes.length === 0 ? (
                      <p className="text-xs text-neutral-600 italic">No active codes in system</p>
                    ) : (
                      pendingCodes.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-neutral-800/50 rounded-lg border border-white/5">
                          <div className="flex flex-col">
                            <span className="text-xs font-bold">{item.phone}</span>
                            <span className="text-[10px] text-neutral-500">Waiting for verify</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <code className="text-green-400 font-mono font-bold text-lg bg-black px-3 py-1 rounded">
                              {item.code}
                            </code>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-neutral-500 hover:text-red-400" onClick={() => {
                              setPendingCodes(pendingCodes.filter(p => p.phone !== item.phone));
                            }}>
                              <Trash2 size={14} />
                            </Button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-neutral-900 border-white/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users size={20} className="text-green-500" />
                Registered Users ({users.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="max-h-[300px] overflow-y-auto space-y-2 pr-2">
                {users.length === 0 ? (
                  <p className="text-xs text-neutral-600 italic">No users registered yet</p>
                ) : (
                  users.map((u) => (
                    <div key={u.id} className="flex items-center justify-between p-3 bg-neutral-800/50 rounded-lg border border-white/5">
                      <div className="flex flex-col">
                        <span className="text-xs font-bold">{u.phone}</span>
                        <span className="text-[10px] text-neutral-500">Joined: {new Date().toLocaleDateString()}</span>
                      </div>
                      <div className={`text-[10px] px-2 py-0.5 rounded font-black uppercase ${u.isPaid ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                        {u.isPaid ? 'PAID MEMBER' : 'UNPAID'}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
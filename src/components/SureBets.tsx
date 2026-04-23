import React from 'react';
import { Trophy, Clock, Trash2, ShieldCheck, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Bet } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface SureBetsProps {
  bets: Bet[];
  isAdmin: boolean;
  onDeleteBet: (id: string) => void;
}

const SureBets: React.FC<SureBetsProps> = ({ bets, isAdmin, onDeleteBet }) => {
  const logoUrl = "https://storage.googleapis.com/dala-prod-public-storage/generated-images/382059a0-2343-461c-af73-e1b7451c51f3/sure-bet-tips-logo-a5c62dc4-1776977536285.webp";

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header Profile Section */}
      <div className="flex flex-col items-center text-center space-y-4 py-8">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full blur opacity-50 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
          <img 
            src={logoUrl} 
            alt="Sure Bet Tips" 
            className="relative w-32 h-32 rounded-full border-4 border-neutral-950 object-cover"
          />
          <div className="absolute bottom-1 right-1 bg-green-500 w-6 h-6 rounded-full border-2 border-neutral-950 flex items-center justify-center">
            <ShieldCheck size={14} className="text-black" />
          </div>
        </div>
        <div className="space-y-1">
          <h2 className="text-3xl font-black tracking-tighter">SURE BET TIPS SLIPS</h2>
          <p className="text-neutral-500 font-medium">Verified predictions updated daily by our expert panel</p>
        </div>
      </div>

      {/* Bets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {bets.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full py-20 text-center space-y-4"
            >
              <div className="w-16 h-16 bg-neutral-900 rounded-2xl flex items-center justify-center text-neutral-700 mx-auto">
                <Trophy size={32} />
              </div>
              <p className="text-neutral-500 font-medium italic">No active sure bets currently. Check back soon!</p>
            </motion.div>
          ) : (
            bets.map((bet) => {
              const timeLeft = 5 - (Date.now() - bet.createdAt) / (1000 * 60 * 60);
              const hoursLeft = Math.max(0, Math.floor(timeLeft));
              const minsLeft = Math.max(0, Math.floor((timeLeft % 1) * 60));

              return (
                <motion.div
                  key={bet.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <Card className="bg-neutral-900/50 border-white/5 overflow-hidden group hover:border-green-500/30 transition-colors">
                    <div className="bg-green-500/10 px-4 py-2 border-b border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-green-500 text-xs font-bold uppercase tracking-widest">
                        <Zap size={14} />
                        Active Slip
                      </div>
                      <div className="flex items-center gap-1.5 text-neutral-400 text-xs">
                        <Clock size={12} />
                        <span>Expires in: {hoursLeft}h {minsLeft}m</span>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <div className="space-y-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="text-xl font-bold">{bet.title}</h4>
                            <p className="text-neutral-500 text-xs mt-1">{bet.time}</p>
                          </div>
                          <div className="bg-green-600 text-white px-3 py-1 rounded-lg font-black text-lg">
                            {bet.odds}
                          </div>
                        </div>
                        
                        <div className="p-3 bg-black/40 rounded-xl border border-white/5">
                          <span className="text-[10px] text-neutral-500 uppercase font-black">Prediction</span>
                          <p className="text-green-400 font-bold text-lg">{bet.prediction}</p>
                        </div>

                        {isAdmin && (
                          <Button 
                            variant="destructive" 
                            size="sm" 
                            className="w-full h-8 mt-2"
                            onClick={() => onDeleteBet(bet.id)}
                          >
                            <Trash2 size={14} className="mr-2" />
                            Delete Slip
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>

      {/* Disclaimers */}
      <div className="p-6 bg-red-500/5 border border-red-500/10 rounded-2xl text-center">
        <p className="text-[11px] text-neutral-500 leading-relaxed uppercase tracking-wider font-medium">
          Note: All sure bet slips are automatically deleted from the server 5 hours after posting to maintain platform exclusivity and data integrity. Gamble responsibly. 18+ only.
        </p>
      </div>
    </div>
  );
};

export default SureBets;
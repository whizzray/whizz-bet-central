import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Trophy, TrendingUp, ShieldCheck, Users, Facebook, Instagram, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

interface HomeProps {
  setActiveTab: (tab: string) => void;
}

const Home: React.FC<HomeProps> = ({ setActiveTab }) => {
  return (
    <div className="space-y-12 max-w-5xl mx-auto">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-green-900/40 to-neutral-900 border border-green-500/20 p-8 sm:p-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 space-y-6"
        >
          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 px-4 py-1.5 rounded-full text-green-400 text-sm font-bold mb-4">
            <Trophy size={16} />
            <span>#1 KENYA'S PREDICTION APP</span>
          </div>
          <h1 className="text-4xl sm:text-7xl font-black tracking-tighter leading-tight">
            WIN BIG WITH <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600">WHIZZ BET TIPS</span>
          </h1>
          <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
            Get 99% accuracy daily sure bets delivered to your phone. Join thousands of winners today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button 
              size="lg" 
              onClick={() => setActiveTab('bets')}
              className="bg-green-600 hover:bg-green-700 text-white font-black px-8 py-6 text-lg rounded-2xl w-full sm:w-auto"
            >
              Get Sure Bets Now
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              onClick={() => setActiveTab('chat')}
              className="border-white/10 hover:bg-white/5 px-8 py-6 text-lg rounded-2xl w-full sm:w-auto"
            >
              Join Group Chat
            </Button>
          </div>
        </motion.div>
        
        {/* Background blobs */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-green-500/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-green-900/30 blur-[120px] rounded-full" />
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { icon: TrendingUp, title: "High Odds", desc: "Our AI analyzes data to bring you the best value odds from worldwide leagues." },
          { icon: ShieldCheck, title: "Safe & Secure", desc: "Verified payment systems and secure login using your Safaricom number." },
          { icon: Users, title: "Pro Community", desc: "Interact with pro bettors in our live group chat and share strategies." }
        ].map((f, i) => (
          <Card key={i} className="bg-neutral-900/50 border-white/5 hover:border-green-500/30 transition-all group">
            <CardContent className="p-8 space-y-4 text-center">
              <div className="mx-auto w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center text-green-500 group-hover:scale-110 transition-transform">
                <f.icon size={24} />
              </div>
              <h3 className="text-xl font-bold">{f.title}</h3>
              <p className="text-neutral-400 text-sm">{f.desc}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* Contact Section */}
      <section className="bg-neutral-900/30 rounded-3xl p-8 border border-white/5">
        <h2 className="text-2xl font-bold mb-8 text-center">Get in Touch</h2>
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
          <a href="#" className="flex items-center gap-3 text-neutral-400 hover:text-blue-400 transition-colors">
            <Facebook className="text-blue-500" />
            <span className="font-medium">whizz ray</span>
          </a>
          <a href="#" className="flex items-center gap-3 text-neutral-400 hover:text-pink-400 transition-colors">
            <Instagram className="text-pink-500" />
            <span className="font-medium">whizzray98</span>
          </a>
          <a href="#" className="flex items-center gap-3 text-neutral-400 hover:text-red-400 transition-colors">
            <Mail className="text-red-500" />
            <span className="font-medium">whizzray25@gmail.com</span>
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;
import React, { useState, useRef, useEffect } from 'react';
import { Bot, MessageSquare, X, Send, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { motion, AnimatePresence } from 'framer-motion';

interface MetaAIProps {
  isOpen: boolean;
  setIsOpen: (val: boolean) => void;
}

const MetaAI: React.FC<MetaAIProps> = ({ isOpen, setIsOpen }) => {
  const [messages, setMessages] = useState<{role: 'bot' | 'user', text: string}[]>([
    { role: 'bot', text: 'Hello! I am WHIZZ Meta AI. How can I help you use the app today?' }
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const aiIconUrl = "https://storage.googleapis.com/dala-prod-public-storage/generated-images/382059a0-2343-461c-af73-e1b7451c51f3/meta-ai-assistant-b02eda5c-1776977537848.webp";

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');

    // Mock AI response
    setTimeout(() => {
      let response = "I'm here to help. You can view sure bets in the 'Sure Bets' tab after signing up and making payment.";
      if (userMsg.toLowerCase().includes('pay')) {
        response = "To pay, send 199 KSH to 0725118514. Once payment is confirmed, you will receive an AI code via SMS to complete your registration.";
      } else if (userMsg.toLowerCase().includes('admin')) {
        response = "The admin panel is for managing bets and codes. It requires a special password to access.";
      } else if (userMsg.toLowerCase().includes('delete')) {
        response = "All sure bet slips are automatically deleted after 5 hours to keep the information fresh and exclusive.";
      }
      setMessages(prev => [...prev, { role: 'bot', text: response }]);
    }, 1000);
  };

  return (
    <>
      <Button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-green-600 hover:bg-green-700 shadow-2xl z-[60] p-0 group overflow-hidden"
      >
        <div className="relative w-full h-full flex items-center justify-center">
           <Bot className="group-hover:scale-0 transition-transform duration-300" />
           <Sparkles size={24} className="absolute scale-0 group-hover:scale-100 transition-transform duration-300" />
        </div>
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-24 right-6 w-[350px] sm:w-[400px] h-[500px] bg-neutral-900 border border-white/10 rounded-3xl shadow-2xl z-[60] flex flex-col overflow-hidden"
          >
            <div className="p-4 bg-green-600 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={aiIconUrl} className="w-8 h-8 rounded-full border border-white/20" alt="AI" />
                <div>
                  <h3 className="font-bold text-sm">Meta AI Support</h3>
                  <span className="text-[10px] opacity-80 uppercase font-black">Online Help Center</span>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="text-white hover:bg-white/10">
                <X size={20} />
              </Button>
            </div>

            <ScrollArea className="flex-1 p-4" ref={scrollRef}>
              <div className="space-y-4">
                {messages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === 'bot' ? 'justify-start' : 'justify-end'}`}>
                    <div className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm ${
                      msg.role === 'bot' 
                      ? 'bg-neutral-800 text-neutral-200 rounded-tl-none' 
                      : 'bg-green-600 text-white rounded-tr-none'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <form onSubmit={handleSend} className="p-4 border-t border-white/5 flex gap-2 bg-black/20">
              <Input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Meta AI anything..."
                className="bg-neutral-800 border-none h-10 text-sm"
              />
              <Button type="submit" size="icon" className="bg-green-600 hover:bg-green-700 h-10 w-10 shrink-0">
                <Send size={16} />
              </Button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default MetaAI;
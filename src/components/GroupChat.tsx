import React, { useState, useRef, useEffect } from 'react';
import { Send, User as UserIcon, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { User, ChatMessage } from '../types';
import { toast } from 'sonner';

interface GroupChatProps {
  messages: ChatMessage[];
  setMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  currentUser: User | null;
}

const GroupChat: React.FC<GroupChatProps> = ({ messages, setMessages, currentUser }) => {
  const [inputText, setInputText] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      toast.error('Please sign in to join the chat');
      return;
    }
    if (!inputText.trim()) return;

    const newMessage: ChatMessage = {
      id: Math.random().toString(36).substr(2, 9),
      userId: currentUser.id,
      userName: currentUser.phone,
      text: inputText,
      timestamp: Date.now()
    };

    setMessages([...messages, newMessage]);
    setInputText('');
  };

  if (!currentUser) {
    return (
      <div className="h-[70vh] flex flex-col items-center justify-center space-y-6 text-center">
        <div className="w-20 h-20 bg-neutral-900 rounded-full flex items-center justify-center text-neutral-600">
          <Lock size={40} />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold">Group Chat Locked</h2>
          <p className="text-neutral-400 max-w-sm">Sign in to your account to participate in the community discussion.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto h-[75vh] flex flex-col bg-neutral-900/50 border border-white/5 rounded-3xl overflow-hidden shadow-2xl">
      <div className="p-4 border-b border-white/5 bg-black/20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center text-green-500">
            <UserIcon size={20} />
          </div>
          <div>
            <h3 className="font-bold">Live Group Chat</h3>
            <span className="text-[10px] text-green-500 flex items-center gap-1 uppercase tracking-widest font-black">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              Online Community
            </span>
          </div>
        </div>
        <div className="text-xs text-neutral-500">{messages.length} messages</div>
      </div>

      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        <div className="space-y-4">
          {messages.length === 0 ? (
            <div className="text-center py-20 text-neutral-600">
              <p>No messages yet. Be the first to say something!</p>
            </div>
          ) : (
            messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex flex-col ${msg.userId === currentUser.id ? 'items-end' : 'items-start'}`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-bold text-neutral-500">
                    {msg.userId === currentUser.id ? 'You' : msg.userName}
                  </span>
                  <span className="text-[10px] text-neutral-600">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <div 
                  className={`px-4 py-2 rounded-2xl max-w-[80%] text-sm ${
                    msg.userId === currentUser.id 
                    ? 'bg-green-600 text-white rounded-tr-none' 
                    : 'bg-neutral-800 text-neutral-200 rounded-tl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))
          )}
        </div>
      </ScrollArea>

      <form onSubmit={handleSendMessage} className="p-4 bg-black/20 border-t border-white/5 flex gap-2">
        <Input 
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type your message..."
          className="bg-neutral-800 border-none focus-visible:ring-1 focus-visible:ring-green-500"
        />
        <Button type="submit" size="icon" className="bg-green-600 hover:bg-green-700">
          <Send size={18} />
        </Button>
      </form>
    </div>
  );
};

export default GroupChat;
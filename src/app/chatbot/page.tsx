"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Sidebar } from '../../components/layout/Sidebar';
import { 
  Send, 
  Mic, 
  Plus, 
  Search, 
  MoreVertical, 
  Paperclip,
  Smile,
  Bot,
  User,
  Trash2,
  Edit2
} from 'lucide-react';
import { cn } from '../../lib/utils';
import ReactMarkdown from 'react-markdown';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

const initialConversations = [
  { id: '1', title: 'Customer Support Bot', lastMessage: 'How can I assist you today?', time: '2m ago' },
  { id: '2', title: 'Sales Inquiry Lead', lastMessage: 'Thank you for your interest!', time: '1h ago' },
  { id: '3', title: 'Technical FAQ', lastMessage: 'The API documentation is...', time: '3h ago' },
];

export default function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'assistant', content: 'Hello! I am your AI assistant. How can I help you today?', timestamp: '10:00 AM' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const sessionId = Math.random().toString(36).substring(7);
    const wsUrl = process.env.NEXT_PUBLIC_WS_URL || "ws://127.0.0.1:8000";
    const ws = new WebSocket(`${wsUrl}/api/v1/chat/stream/${sessionId}`);
    
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === 'chunk') {
        setIsTyping(false);
        setMessages(prev => {
          const newMessages = [...prev];
          const lastMsg = newMessages[newMessages.length - 1];
          // If the last message is already from the assistant, append to it. 
          // Otherwise, create a new assistant message for this stream.
          if (lastMsg && lastMsg.role === 'assistant' && prev.length > 1) {
            lastMsg.content += data.content;
          } else {
            newMessages.push({
              id: Date.now().toString(),
              role: 'assistant',
              content: data.content,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            });
          }
          return newMessages;
        });
      } else if (data.type === 'done') {
        setIsTyping(false);
      }
    };
    
    wsRef.current = ws;
    return () => ws.close();
  }, []);

  const sendMessage = () => {
    if (!input.trim()) return;
    
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ content: userMsg.content }));
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="flex bg-background h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-row overflow-hidden">
        
        {/* Chat Sidebar */}
        <aside className="w-80 border-r flex flex-col bg-card/30 backdrop-blur-sm">
          <div className="p-4 border-b space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-lg">Conversations</h2>
              <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
                <Plus className="w-5 h-5" />
              </button>
            </div>
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <input 
                placeholder="Search chats..." 
                className="w-full bg-secondary/50 border-none rounded-xl py-2 pl-10 pr-4 text-sm focus:ring-1 ring-primary transition-all"
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {initialConversations.map((conv) => (
              <div 
                key={conv.id} 
                className={cn(
                  "p-3 rounded-xl cursor-pointer hover:bg-secondary/80 group transition-all",
                  conv.id === '1' && "bg-secondary"
                )}
              >
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-sm font-semibold truncate flex-1">{conv.title}</h3>
                  <span className="text-[10px] text-muted-foreground">{conv.time}</span>
                </div>
                <p className="text-xs text-muted-foreground truncate">{conv.lastMessage}</p>
                <div className="flex justify-end gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Edit2 className="w-3 h-3 text-muted-foreground hover:text-primary" />
                  <Trash2 className="w-3 h-3 text-muted-foreground hover:text-destructive" />
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Main Panel */}
        <div className="flex-1 flex flex-col relative bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent">
          
          {/* Top Bar */}
          <header className="h-16 border-b px-6 flex items-center justify-between bg-background/80 backdrop-blur-md z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center border">
                <Bot className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Customer Support Bot</h3>
                <p className="text-[10px] text-emerald-500 font-medium">● Online</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-secondary rounded-lg transition-colors border text-muted-foreground"><Search className="w-4 h-4" /></button>
              <button className="p-2 hover:bg-secondary rounded-lg transition-colors border text-muted-foreground"><MoreVertical className="w-4 h-4" /></button>
            </div>
          </header>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-6 py-8 space-y-6 scroll-smooth">
            {messages.map((m) => (
              <div key={m.id} className={cn(
                "flex gap-4 max-w-[85%]",
                m.role === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
              )}>
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-white shadow-sm",
                  m.role === 'assistant' ? "bg-primary border border-primary-foreground/10" : "bg-gradient-to-tr from-blue-500 to-indigo-600"
                )}>
                  {m.role === 'assistant' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                </div>
                <div className={cn(
                  "space-y-1",
                  m.role === 'user' ? "items-end" : "items-start"
                )}>
                  <div className={cn(
                    "p-4 rounded-2xl text-sm leading-relaxed",
                    m.role === 'assistant' 
                      ? "bg-card border shadow-[0_4px_20px_rgba(0,0,0,0.03)]" 
                      : "bg-primary text-primary-foreground shadow-lg shadow-primary/10"
                  )}>
                    <ReactMarkdown className="markdown">
                      {m.content}
                    </ReactMarkdown>
                  </div>
                  <span className="text-[10px] text-muted-foreground px-1">{m.timestamp}</span>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-4 items-center">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white"><Bot className="w-4 h-4" /></div>
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 bg-muted-foreground/30 rounded-full animate-bounce" />
                  <div className="w-1.5 h-1.5 bg-muted-foreground/30 rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <div className="w-1.5 h-1.5 bg-muted-foreground/30 rounded-full animate-bounce [animation-delay:-0.3s]" />
                </div>
              </div>
            )}
          </div>

          {/* Input Panel */}
          <div className="p-6 bg-gradient-to-t from-background via-background/90 to-transparent">
            <div className="max-w-4xl mx-auto bg-card border rounded-2xl shadow-xl p-2 focus-within:ring-2 ring-primary/20 transition-all">
              <div className="flex items-center gap-1">
                <button className="p-2 hover:bg-secondary rounded-xl text-muted-foreground transition-colors"><Paperclip className="w-5 h-5" /></button>
                <textarea 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), sendMessage())}
                  placeholder="Ask me anything..."
                  rows={1}
                  className="flex-1 bg-transparent border-none focus:ring-0 text-sm resize-none py-3 px-2 max-h-40"
                />
                <button className="p-2 hover:bg-secondary rounded-xl text-muted-foreground transition-colors"><Smile className="w-5 h-5" /></button>
                <button className={cn(
                  "p-2 rounded-xl transition-all",
                  input.trim() ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "bg-secondary text-muted-foreground"
                )} onClick={sendMessage}>
                  <Send className="w-5 h-5" />
                </button>
                <div className="px-1 border-l mx-1 h-8" />
                <button className="p-2 bg-secondary/50 hover:bg-secondary rounded-xl text-primary transition-all"><Mic className="w-5 h-5" /></button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

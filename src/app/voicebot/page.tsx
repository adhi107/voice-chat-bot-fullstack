"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Sidebar } from '../../components/layout/Sidebar';
import { 
  Mic, 
  MicOff, 
  PhoneOff, 
  User, 
  Bot, 
  Clock, 
  Layout, 
  Maximize2, 
  Settings,
  ShieldCheck,
  Volume2
} from 'lucide-react';
import { cn } from '../../lib/utils';

export default function VoiceBotPage() {
  const [isCalling, setIsCalling] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [duration, setDuration] = useState(0);
  const [transcriptions, setTranscriptions] = useState([
    { role: 'assistant', text: 'Hello! I am Sarah from Customer Success. How can I help you today?' },
    { role: 'user', text: 'Hi, I need help with my subscription plan.' },
    { role: 'assistant', text: 'I can certainly help with that. Which plan are you currently on?' },
  ]);

  const pcRef = useRef<RTCPeerConnection | null>(null);

  useEffect(() => {
    let interval: any;
    if (isCalling) {
      interval = setInterval(() => {
        setDuration(prev => prev + 1);
      }, 1000);
    } else {
      setDuration(0);
    }
    return () => clearInterval(interval);
  }, [isCalling]);

  const initializeVoiceCall = async () => {
    setIsCalling(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const pc = new RTCPeerConnection({
        iceServers: [{ urls: "stun:stun.l.google.com:19302" }]
      });
      pcRef.current = pc;
      
      stream.getTracks().forEach(track => pc.addTrack(track, stream));

      pc.ontrack = (event) => {
        const audioElement = document.createElement('audio');
        audioElement.srcObject = event.streams[0];
        audioElement.autoplay = true;
      };
      
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);

      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";
      const response = await fetch(`${apiUrl}/api/v1/rtc/offer`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sdp: pc.localDescription?.sdp, type: pc.localDescription?.type })
      });
      
      const answer = await response.json();
      await pc.setRemoteDescription(answer);

    } catch (e) {
      console.error(e);
      setIsCalling(false);
    }
  };

  const endCall = () => {
    if (pcRef.current) {
      pcRef.current.close();
      pcRef.current = null;
    }
    setIsCalling(false);
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="flex bg-background h-screen overflow-hidden">
      <Sidebar />
      <main className="flex-1 flex flex-col relative bg-zinc-950/20">
        
        {/* Call Info Header */}
        <header className="absolute top-0 left-0 right-0 h-16 px-8 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Secure AI Connection</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-secondary rounded-lg text-muted-foreground"><Layout className="w-4 h-4" /></button>
            <button className="p-2 hover:bg-secondary rounded-lg text-muted-foreground"><Settings className="w-4 h-4" /></button>
          </div>
        </header>

        {!isCalling ? (
          <div className="flex-1 flex items-center justify-center p-8">
            <div className="max-w-md w-full bg-card border rounded-[2rem] p-10 shadow-2xl text-center space-y-6 transform hover:scale-[1.02] transition-transform">
              <div className="w-24 h-24 bg-primary/10 rounded-full mx-auto flex items-center justify-center animate-pulse">
                <Bot className="w-12 h-12 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Voice Assistant</h2>
                <p className="text-muted-foreground mt-2">Ready to handle your inquiries in real-time with ultra-low latency.</p>
              </div>
              <button 
                onClick={initializeVoiceCall}
                className="w-full bg-primary text-primary-foreground py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:shadow-xl hover:shadow-primary/20 transition-all active:scale-95"
              >
                <Mic className="w-5 h-5 fill-current" /> Initialize Voice Call
              </button>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col lg:flex-row p-6 gap-6 relative">
            
            {/* Call Stage */}
            <div className="flex-1 bg-card border rounded-[2.5rem] flex flex-col items-center justify-center p-8 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative space-y-12 text-center z-10">
                <div className="flex items-center justify-center gap-1.5 h-16 w-full">
                  {[...Array(12)].map((_, i) => (
                    <div 
                      key={i}
                      className={cn(
                        "w-1.5 rounded-full bg-primary transition-all duration-300 animate-waveform",
                        i === 0 && "[animation-delay:-0.1s]",
                        i === 1 && "[animation-delay:-0.2s]",
                        i === 2 && "[animation-delay:-0.3s]",
                        i === 3 && "[animation-delay:-0.5s]",
                        i === 4 && "[animation-delay:-0.4s]",
                        i === 5 && "[animation-delay:-0.2s]",
                        i === 6 && "[animation-delay:-0.6s]",
                        i === 7 && "[animation-delay:-0.3s]",
                        i === 8 && "[animation-delay:-0.4s]",
                        i === 9 && "[animation-delay:-0.1s]",
                        i === 10 && "[animation-delay:-0.2s]",
                        i === 11 && "[animation-delay:-0.5s]",
                      )}
                      style={{ height: `${20 + Math.random() * 60}%` }}
                    />
                  ))}
                </div>

                <div className="flex flex-col items-center gap-4">
                  <div className="relative">
                    <div className="w-40 h-40 rounded-full border-4 border-primary/20 p-2">
                      <div className="w-full h-full rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
                        <Bot className="w-16 h-16 text-primary" />
                      </div>
                    </div>
                    <div className="absolute -bottom-2 right-4 bg-emerald-500 w-8 h-8 rounded-full border-4 border-card flex items-center justify-center">
                      <Volume2 className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight">AI Assistant (Sarah)</h3>
                    <div className="flex items-center justify-center gap-2 text-muted-foreground mt-1">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm tabular-nums font-medium">{formatTime(duration)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Controls */}
              <div className="absolute bottom-12 flex items-center gap-6">
                <button 
                  onClick={() => setIsMuted(!isMuted)}
                  className={cn(
                    "p-5 rounded-full border-2 transition-all active:scale-90",
                    isMuted ? "bg-red-500/10 border-red-500/20 text-red-500" : "bg-secondary border-transparent text-foreground hover:bg-secondary/80"
                  )}
                >
                  {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                </button>
                <button 
                  onClick={endCall}
                  className="p-6 rounded-3xl bg-red-500 text-white shadow-xl shadow-red-500/30 hover:bg-red-600 transition-all active:scale-95"
                >
                  <PhoneOff className="w-8 h-8 fill-current" />
                </button>
                <button className="p-5 rounded-full bg-secondary border-transparent text-foreground hover:bg-secondary/80 transition-all active:scale-90">
                  <Maximize2 className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Transcription Panel */}
            <aside className="w-full lg:w-[400px] bg-card border rounded-[2.5rem] flex flex-col p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold flex items-center gap-2">
                  <Layout className="w-4 h-4 text-primary" /> Live Transcription
                </h3>
                <span className="bg-primary/10 text-primary text-[10px] uppercase font-bold px-2 py-0.5 rounded-full">REALTIME</span>
              </div>
              
              <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                {transcriptions.map((t, i) => (
                  <div key={i} className={cn(
                    "p-4 rounded-2xl flex gap-3 text-sm leading-relaxed",
                    t.role === 'assistant' ? "bg-primary/5 text-primary" : "bg-secondary/50 text-foreground"
                  )}>
                    <div className="w-5 h-5 flex-shrink-0 mt-0.5">
                      {t.role === 'assistant' ? <Bot className="w-5 h-5 opacity-40" /> : <User className="w-5 h-5 opacity-40" />}
                    </div>
                    <p>{t.text}</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-4 pt-4 border-t">
                <div className="flex items-center gap-2 text-xs text-muted-foreground italic">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Sarah is speaking...
                </div>
              </div>
            </aside>

          </div>
        )}
      </main>
    </div>
  );
}

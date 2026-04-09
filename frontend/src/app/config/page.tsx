"use client";

import React, { useEffect, useState } from 'react';
import { Sidebar } from '../../components/layout/Sidebar';
import { 
  MessageSquare, 
  Mic2, 
  Globe, 
  ChevronRight, 
  Upload, 
  FileText, 
  Zap, 
  Save, 
  PlayCircle,
  HelpCircle
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { apiRequest } from '../../lib/api/client';
import type { ConfigResponse } from '../../lib/api/types';

const defaultConfig: ConfigResponse = {
  bot_display_name: 'Sales Executive Sarah',
  response_language: 'English (US)',
  primary_system_persona: 'You are an empathetic customer support agent specializing in billing queries. Always remain professional, verify user identity before sharing data, and use a friendly, helpful tone.',
  selected_voice: 'Sarah (Neural)',
  response_delay_ms: 450,
  silence_timeout_ms: 1200,
  knowledge_files: [
    { name: 'Returns_FAQ.pdf', size: '1.2 MB' },
    { name: 'API_Integration.docx', size: '840 KB' },
  ],
  deployment_ready: true,
};

export default function ConfigPage() {
  const [config, setConfig] = useState<ConfigResponse>(defaultConfig);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const loadConfig = async () => {
      try {
        const response = await apiRequest<ConfigResponse>('/api/v1/config');
        setConfig(response);
      } catch (error) {
        console.error('Failed to load config', error);
      }
    };

    void loadConfig();
  }, []);

  const saveConfig = async () => {
    setIsSaving(true);
    try {
      const response = await apiRequest<ConfigResponse>('/api/v1/config', {
        method: 'PUT',
        body: JSON.stringify({
          bot_display_name: config.bot_display_name,
          response_language: config.response_language,
          primary_system_persona: config.primary_system_persona,
          selected_voice: config.selected_voice,
          response_delay_ms: config.response_delay_ms,
          silence_timeout_ms: config.silence_timeout_ms,
        }),
      });
      setConfig(response);
    } catch (error) {
      console.error('Failed to save config', error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="flex bg-background min-h-screen overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto px-8 py-10 space-y-10 max-w-5xl mx-auto scroll-smooth">
        
        <header className="flex justify-between items-end">
           <div className="space-y-1">
             <h1 className="text-4xl font-black tracking-tighter">Bot Persona</h1>
             <p className="text-muted-foreground text-lg">Define how your AI identifies and interacts with users.</p>
           </div>
           <div className="flex gap-3">
              <button className="bg-secondary text-foreground px-6 py-3 rounded-2xl font-bold text-sm tracking-tight hover:opacity-80 transition-all active:scale-95 border">Discard</button>
              <button onClick={saveConfig} className="bg-primary text-primary-foreground px-8 py-3 rounded-2xl font-bold text-sm tracking-tight flex items-center gap-2 hover:bg-primary/90 transition-all shadow-2xl shadow-primary/20 active:scale-95 focus:ring-4 ring-primary/10">
                 <Save className="w-4 h-4" /> {isSaving ? 'Saving...' : 'Save Configuration'}
              </button>
           </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
           
           {/* Form Section */}
           <div className="lg:col-span-2 space-y-8">
              
              <section className="bg-card border rounded-[2.5rem] p-10 shadow-sm space-y-8">
                 <div className="flex items-center gap-4 text-primary bg-primary/5 w-fit px-4 py-2 rounded-2xl border border-primary/10">
                    <MessageSquare className="w-5 h-5" /> 
                    <span className="text-xs font-black uppercase tracking-widest">Base Identity</span>
                 </div>
                 
                 <div className="grid grid-cols-2 gap-6">
                    <InputGroup label="Bot Display Name" hint="How the bot identifies itself">
                       <input value={config.bot_display_name} onChange={(e) => setConfig((current) => ({ ...current, bot_display_name: e.target.value }))} className="w-full bg-secondary/50 border border-transparent rounded-2xl px-5 py-4 text-sm focus:ring-2 ring-primary outline-none transition-all placeholder:text-muted-foreground" placeholder="Sales Executive Sarah" />
                    </InputGroup>
                    <InputGroup label="Response Language" hint="Native processing language">
                       <select value={config.response_language} onChange={(e) => setConfig((current) => ({ ...current, response_language: e.target.value }))} className="w-full bg-secondary/50 border border-transparent rounded-2xl px-5 py-4 text-sm focus:ring-2 ring-primary outline-none transition-all appearance-none cursor-pointer">
                          <option>English (US)</option>
                          <option>Spanish (LatAm)</option>
                          <option>Hindi (India)</option>
                          <option>French (Standard)</option>
                       </select>
                    </InputGroup>
                 </div>

                 <InputGroup label="Primary System Persona" hint="Detailed instructions on behavior and tone">
                    <textarea 
                      value={config.primary_system_persona}
                      onChange={(e) => setConfig((current) => ({ ...current, primary_system_persona: e.target.value }))}
                      className="w-full min-h-[160px] bg-secondary/50 border border-transparent rounded-[2rem] px-6 py-5 text-sm focus:ring-2 ring-primary outline-none transition-all resize-none font-medium leading-relaxed" 
                      placeholder="You are an empathetic customer support agent specializing in billing queries. Always remain professional, verify user identity before sharing data, and use a friendly, helpful tone."
                    />
                 </InputGroup>
              </section>

              <section className="bg-card border rounded-[2.5rem] p-10 shadow-sm space-y-8">
                 <div className="flex items-center gap-4 text-emerald-500 bg-emerald-500/5 w-fit px-4 py-2 rounded-2xl border border-emerald-500/10">
                    <Mic2 className="w-5 h-5" /> 
                    <span className="text-xs font-black uppercase tracking-widest">Voice Synthesis</span>
                 </div>

                 <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-4">
                       <h4 className="text-sm font-bold ml-1">Voice Profile</h4>
                       <div className="space-y-2">
                          {['Sarah (Neural)', 'Mark (Expressive)', 'Chloe (Professional)'].map(v => (
                             <div 
                               key={v}
                               onClick={() => setConfig((current) => ({ ...current, selected_voice: v }))}
                               className={cn(
                                 "p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all active:scale-[0.98]",
                                 config.selected_voice === v ? "bg-primary text-primary-foreground shadow-lg shadow-primary/10 border-transparent" : "bg-card hover:bg-secondary/50"
                               )}
                             >
                                <span className="font-bold text-sm tracking-tight">{v}</span>
                                <PlayCircle className={cn("w-5 h-5", config.selected_voice === v ? "opacity-100" : "opacity-20")} />
                             </div>
                          ))}
                       </div>
                    </div>

                    <div className="space-y-6 bg-secondary/30 p-8 rounded-[2rem] border border-dashed text-center flex flex-col items-center justify-center">
                       <div className="w-16 h-16 bg-card rounded-3xl flex items-center justify-center shadow-xl mb-2"><Globe className="w-8 h-8 text-primary opacity-40 animate-spin-slow" /></div>
                       <div className="space-y-1">
                          <p className="text-sm font-black">Ultra-Low Latency</p>
                          <p className="text-[10px] text-muted-foreground uppercase font-black tracking-tighter italic">~200ms processing offset</p>
                       </div>
                    </div>
                 </div>
              </section>

              <section className="bg-card border rounded-[2.5rem] p-10 shadow-sm space-y-8">
                 <div className="flex items-center gap-4 text-purple-500 bg-purple-500/5 w-fit px-4 py-2 rounded-2xl border border-purple-500/10">
                    <Zap className="w-5 h-5" /> 
                    <span className="text-xs font-black uppercase tracking-widest">Interaction Rules</span>
                 </div>
                 
                 <div className="grid grid-cols-2 gap-8">
                    <InputGroup label="Response Delay" hint="Time to wait before speaking (ms)">
                       <div className="flex items-center gap-4">
                          <input type="range" value={config.response_delay_ms} onChange={(e) => setConfig((current) => ({ ...current, response_delay_ms: Number(e.target.value) }))} className="flex-1 h-2 bg-secondary rounded-full appearance-none accent-primary" min="100" max="2000" />
                          <span className="bg-primary/10 text-primary px-3 py-1 rounded-lg text-xs font-black">{config.response_delay_ms}ms</span>
                       </div>
                    </InputGroup>
                    <InputGroup label="Silence Timeout" hint="Interruption threshold (ms)">
                       <div className="flex items-center gap-4">
                          <input type="range" value={config.silence_timeout_ms} onChange={(e) => setConfig((current) => ({ ...current, silence_timeout_ms: Number(e.target.value) }))} className="flex-1 h-2 bg-secondary rounded-full appearance-none accent-primary" min="500" max="5000" />
                          <span className="bg-primary/10 text-primary px-3 py-1 rounded-lg text-xs font-black">{(config.silence_timeout_ms / 1000).toFixed(1)}s</span>
                       </div>
                    </InputGroup>
                 </div>
              </section>

           </div>

           {/* Sidebar Previews */}
           <aside className="space-y-8">
              <div className="bg-zinc-950 p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
                 <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,_var(--tw-gradient-stops))] from-primary/40 via-transparent to-transparent opacity-40" />
                 <h4 className="text-lg font-black mb-6 relative z-10 flex items-center gap-2 tracking-tighter italic"><Zap className="w-5 h-5" /> Active Knowledge</h4>
                 <div className="space-y-4 relative z-10">
                    {config.knowledge_files.map((file) => (
                      <div key={file.name} className="bg-white/5 p-5 rounded-2xl border border-white/10 group-hover:border-primary/40 transition-all cursor-pointer">
                         <FileUploadItem name={file.name} size={file.size} />
                      </div>
                    ))}
                    <button className="w-full bg-white text-black py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform shadow-xl shadow-black">
                       <Upload className="w-4 h-4" /> Upload Document
                    </button>
                    <p className="text-[10px] text-center text-white/40 uppercase font-black tracking-widest mt-4">Max size: 50MB per file</p>
                 </div>
              </div>

              <div className="bg-card border rounded-[2.5rem] p-10 space-y-6">
                 <div className="flex items-center justify-between">
                    <h5 className="font-bold text-sm">Deployment Ready</h5>
                    <div className={cn("w-3 h-3 rounded-full shadow-lg", config.deployment_ready ? "bg-emerald-500 shadow-emerald-500/20" : "bg-amber-500 shadow-amber-500/20")} />
                 </div>
                 <p className="text-xs text-muted-foreground leading-relaxed">{config.deployment_ready ? 'Your current configuration has passed all LLM-STT-TTS latency checks. You can deploy this persona to production immediately.' : 'Configuration still needs validation before production deployment.'}</p>
                 <button className="w-full py-4 border rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-secondary transition-all flex items-center justify-center gap-2">
                    Preview Bot <ChevronRight className="w-4 h-4" />
                 </button>
              </div>
           </aside>

        </div>

      </main>
    </div>
  );
}

function InputGroup({ label, hint, children }: any) {
   return (
      <div className="space-y-2">
         <div className="flex items-center gap-2">
            <label className="text-sm font-black tracking-tight">{label}</label>
            <HelpCircle className="w-3.5 h-3.5 text-muted-foreground opacity-40 cursor-help" />
         </div>
         <p className="text-[10px] uppercase font-black text-muted-foreground tracking-tighter opacity-40 leading-none mb-1">{hint}</p>
         {children}
      </div>
   );
}

function FileUploadItem({ name, size }: any) {
  return (
    <div className="flex items-center gap-4">
       <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center"><FileText className="w-5 h-5 text-white/60" /></div>
       <div className="-space-y-1">
          <p className="text-sm font-bold text-white/90">{name}</p>
          <p className="text-[10px] font-black text-white/30 uppercase">{size}</p>
       </div>
    </div>
  );
}

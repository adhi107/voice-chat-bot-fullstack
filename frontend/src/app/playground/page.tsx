"use client";

import React, { useEffect, useState } from 'react';
import { Sidebar } from '../../components/layout/Sidebar';
import { 
  Zap, 
  Settings2, 
  Play, 
  Mic, 
  Terminal, 
  Cpu, 
  Coins, 
  Timer,
  CheckCircle2,
  History,
  Volume2
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { apiRequest } from '../../lib/api/client';
import type { PlaygroundResponse, PlaygroundTestResponse } from '../../lib/api/types';

export default function PlaygroundPage() {
  const [loading, setLoading] = useState(false);
  const [inputText, setInputText] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [pipelineStep, setPipelineStep] = useState<number>(0);
  const [latency, setLatency] = useState('450ms');
  const [tokensUsed, setTokensUsed] = useState('128');
  const [totalCost, setTotalCost] = useState('$0.012');
  const [efficiency, setEfficiency] = useState('98%');
  const [providers, setProviders] = useState({
    llm: ['OpenAI GPT-4 Turbo', 'Anthropic Claude 3', 'Mistral Large'],
    stt: ['Deepgram Nova-2', 'OpenAI Whisper', 'AssemblyAI'],
    tts: ['ElevenLabs V2', 'Play.ht Pro', 'Google WaveNet'],
  });
  const [selectedProviders, setSelectedProviders] = useState({
    llm: 'OpenAI GPT-4 Turbo',
    stt: 'Deepgram Nova-2',
    tts: 'ElevenLabs V2',
  });

  useEffect(() => {
    const loadPlayground = async () => {
      try {
        const payload = await apiRequest<PlaygroundResponse>('/api/v1/playground');
        setProviders(payload.providers);
      } catch (error) {
        console.error('Failed to load playground providers', error);
      }
    };

    void loadPlayground();
  }, []);

  const testConnection = async () => {
    setLoading(true);
    setResponse(null);
    setPipelineStep(1); // Routing...

    setTimeout(() => setPipelineStep(2), 250);
    setTimeout(() => setPipelineStep(3), 500);
    setTimeout(() => setPipelineStep(4), 750);

    try {
      const payload = await apiRequest<PlaygroundTestResponse>('/api/v1/playground/test', {
        method: 'POST',
        body: JSON.stringify({
          input_text: inputText || 'Run a full test of the configured voice and chat pipeline.',
          llm_provider: selectedProviders.llm,
          stt_provider: selectedProviders.stt,
          tts_provider: selectedProviders.tts,
        }),
      });
      setResponse(payload.response);
      setLatency(payload.latency);
      setTokensUsed(String(payload.tokens_used));
      setTotalCost(payload.total_cost);
      setEfficiency(payload.efficiency);
    } catch (error) {
      console.error('Failed to test playground', error);
      setResponse('The backend test request failed. Please verify that FastAPI is running and reachable from the frontend.');
    } finally {
      setLoading(false);
      setPipelineStep(0);
    }
  };

  return (
    <div className="flex bg-background h-screen overflow-hidden">
      <Sidebar />
      <main className="flex-1 flex flex-col overflow-hidden">
        
        <header className="h-16 border-b px-8 flex items-center justify-between bg-card/30 backdrop-blur-md">
          <div className="flex items-center gap-4">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Terminal className="w-5 h-5 text-primary" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">API Playground</h1>
          </div>
          <div className="flex items-center gap-3">
             <button className="text-sm font-medium text-muted-foreground hover:text-foreground flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-secondary">
              <History className="w-4 h-4" /> History
            </button>
            <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 hover:bg-primary/90 transition-all shadow-lg shadow-primary/10">
              Save Setup <CheckCircle2 className="w-4 h-4" />
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-hidden p-6 flex flex-col lg:flex-row gap-6">
          
          {/* Config Panel */}
          <aside className="w-full lg:w-[320px] space-y-6 overflow-y-auto pr-2 pb-10 scrollbar-hide">
             <div className="space-y-4">
               <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                 <Settings2 className="w-3.5 h-3.5" /> Pipeline Settings
               </h3>
               
               <ConfigGroup label="LLM Provider">
                 <select value={selectedProviders.llm} onChange={(e) => setSelectedProviders((current) => ({ ...current, llm: e.target.value }))} className="w-full bg-card border rounded-xl p-3 text-sm focus:ring-1 ring-primary appearance-none outline-none">
                    {providers.llm.map((provider) => (
                      <option key={provider}>{provider}</option>
                    ))}
                 </select>
               </ConfigGroup>

               <ConfigGroup label="STT Provider">
                 <select value={selectedProviders.stt} onChange={(e) => setSelectedProviders((current) => ({ ...current, stt: e.target.value }))} className="w-full bg-card border rounded-xl p-3 text-sm focus:ring-1 ring-primary appearance-none outline-none">
                    {providers.stt.map((provider) => (
                      <option key={provider}>{provider}</option>
                    ))}
                 </select>
               </ConfigGroup>

               <ConfigGroup label="TTS Provider">
                 <select value={selectedProviders.tts} onChange={(e) => setSelectedProviders((current) => ({ ...current, tts: e.target.value }))} className="w-full bg-card border rounded-xl p-3 text-sm focus:ring-1 ring-primary appearance-none outline-none">
                    {providers.tts.map((provider) => (
                      <option key={provider}>{provider}</option>
                    ))}
                 </select>
               </ConfigGroup>

               <div className="pt-4 space-y-3">
                 <h4 className="text-xs font-bold text-muted-foreground">Parameters</h4>
                 <div className="bg-secondary/30 p-4 rounded-xl border space-y-4">
                   <div className="space-y-2">
                     <div className="flex justify-between text-xs font-medium">
                       <span>Temperature</span>
                       <span className="text-primary">0.7</span>
                     </div>
                     <input type="range" className="w-full h-1.5 bg-secondary rounded-lg appearance-none accent-primary" />
                   </div>
                   <div className="space-y-2">
                     <div className="flex justify-between text-xs font-medium">
                       <span>Max Tokens</span>
                       <span className="text-primary">2048</span>
                     </div>
                     <input type="range" className="w-full h-1.5 bg-secondary rounded-lg appearance-none accent-primary" />
                   </div>
                 </div>
               </div>
             </div>
          </aside>

          {/* Main Area */}
          <div className="flex-1 flex flex-col gap-6 overflow-hidden">
            
            {/* IO Area */}
            <div className="flex-1 grid grid-rows-2 gap-6 overflow-hidden">
              <div className="bg-card border rounded-3xl p-6 shadow-sm flex flex-col overflow-hidden relative group">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-sm font-bold text-muted-foreground">Input Area</h4>
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-secondary rounded-xl text-primary transition-all"><Mic className="w-4 h-4" /></button>
                    <span className="text-[10px] bg-secondary px-2 py-1 rounded text-muted-foreground uppercase font-bold tracking-tighter">Text / Voice</span>
                  </div>
                </div>
                <textarea 
                   value={inputText}
                   onChange={(e) => setInputText(e.target.value)}
                   placeholder="Type or speak into the microphone to test your pipeline..."
                   className="flex-1 w-full bg-transparent border-none focus:ring-0 text-sm resize-none font-medium leading-relaxed"
                />
                <button 
                  onClick={testConnection}
                  disabled={loading}
                  className={cn(
                    "absolute bottom-6 right-6 p-4 rounded-2xl transition-all active:scale-90 flex items-center gap-3",
                    loading ? "bg-muted cursor-wait" : "bg-primary text-primary-foreground shadow-2xl shadow-primary/20 hover:shadow-primary/40"
                  )}
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  ) : (
                    <>
                      <span className="font-bold text-sm tracking-wide">RUN TEST</span>
                      <Play className="w-5 h-5 fill-current" />
                    </>
                  )}
                </button>
              </div>

              <div className="bg-card border rounded-3xl p-6 shadow-sm flex flex-col overflow-hidden bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-primary/5 via-background to-background relative group">
                <h4 className="text-sm font-bold text-muted-foreground mb-4">Pipeline Response</h4>
                
                {/* Empty State */}
                {!response && !loading && (
                   <div className="flex-1 flex items-center justify-center opacity-40 italic text-sm">
                      Run a test to see the response...
                   </div>
                )}

                {/* Loading / Processing State */}
                {loading && !response && (
                  <div className="flex-1 flex flex-col justify-center space-y-6 py-4">
                    <div className={cn("flex items-center gap-4 transition-all duration-500", pipelineStep >= 1 ? "opacity-100 translate-x-0" : "opacity-30 -translate-x-4")}>
                      <div className={cn("w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all", pipelineStep > 1 ? "bg-emerald-500 text-white" : pipelineStep === 1 ? "bg-primary text-primary-foreground animate-pulse" : "bg-secondary text-muted-foreground")}>1</div>
                      <div className="flex-1">
                        <p className="text-sm font-bold">API Routing</p>
                        <p className="text-xs text-muted-foreground">{pipelineStep === 1 ? "Connecting to secure endpoint..." : pipelineStep > 1 && "Connected"}</p>
                      </div>
                    </div>
                    <div className={cn("flex items-center gap-4 transition-all duration-500 delay-100", pipelineStep >= 2 ? "opacity-100 translate-x-0" : "opacity-30 -translate-x-4")}>
                      <div className={cn("w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all", pipelineStep > 2 ? "bg-emerald-500 text-white" : pipelineStep === 2 ? "bg-primary text-primary-foreground animate-pulse" : "bg-secondary text-muted-foreground")}>2</div>
                      <div className="flex-1">
                        <p className="text-sm font-bold">Speech-to-Text (Deepgram)</p>
                        <p className="text-xs text-muted-foreground">{pipelineStep === 2 ? "Transcribing audio..." : pipelineStep > 2 && "Transcribed cleanly"}</p>
                      </div>
                    </div>
                    <div className={cn("flex items-center gap-4 transition-all duration-500 delay-200", pipelineStep >= 3 ? "opacity-100 translate-x-0" : "opacity-30 -translate-x-4")}>
                      <div className={cn("w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all", pipelineStep > 3 ? "bg-emerald-500 text-white" : pipelineStep === 3 ? "bg-primary text-primary-foreground animate-pulse" : "bg-secondary text-muted-foreground")}>3</div>
                      <div className="flex-1">
                        <p className="text-sm font-bold">LLM Inference (GPT-4)</p>
                        <p className="text-xs text-muted-foreground">{pipelineStep === 3 ? "Generating tokens..." : pipelineStep > 3 && "Context resolved"}</p>
                      </div>
                    </div>
                    <div className={cn("flex items-center gap-4 transition-all duration-500 delay-300", pipelineStep >= 4 ? "opacity-100 translate-x-0" : "opacity-30 -translate-x-4")}>
                      <div className={cn("w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all", pipelineStep > 4 ? "bg-emerald-500 text-white" : pipelineStep === 4 ? "bg-primary text-primary-foreground animate-pulse" : "bg-secondary text-muted-foreground")}>4</div>
                      <div className="flex-1">
                        <p className="text-sm font-bold">Text-to-Speech (ElevenLabs)</p>
                        <p className="text-xs text-muted-foreground">{pipelineStep === 4 ? "Synthesizing voice..." : pipelineStep > 4 && "Audio generated"}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Final Response State */}
                {response && (
                  <div className="flex-1 space-y-6">
                    <div className="bg-primary/5 border border-primary/20 p-5 rounded-2xl">
                      <p className="text-sm font-medium leading-relaxed animate-in fade-in slide-in-from-bottom-2">
                        {response}
                      </p>
                    </div>
                    <div className="flex items-center gap-4 bg-secondary/50 p-4 rounded-2xl border transition-all hover:bg-secondary/70">
                      <button className="p-3 bg-primary text-primary-foreground rounded-xl shadow-lg shadow-primary/20 hover:scale-105 transition-transform"><Volume2 className="w-5 h-5" /></button>
                      <div className="flex-1">
                        <p className="text-xs font-bold text-foreground">Audio Sample Generated</p>
                        <p className="text-[10px] text-muted-foreground">Provider: ElevenLabs Multi-model V2</p>
                      </div>
                      <div className="h-6 w-[1px] bg-border mx-2" />
                      <div className="flex gap-1 h-5 items-center px-2">
                        {[...Array(24)].map((_, i) => (
                           <div key={i} className="w-0.5 bg-primary/60 rounded-full animate-waveform" style={{ height: `${20 + Math.random() * 80}%`, animationDelay: `-${i * 0.1}s` }} />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Metrics Panel */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pb-4">
               <MetricItem label="Full Latency" value={latency} icon={Timer} color="blue" />
               <MetricItem label="Tokens Used" value={tokensUsed} icon={Cpu} color="purple" />
               <MetricItem label="Total Cost" value={totalCost} icon={Coins} color="emerald" />
               <MetricItem label="Efficiency" value={efficiency} icon={Zap} color="orange" />
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}

function ConfigGroup({ label, children }: any) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-bold uppercase text-muted-foreground ml-1 tracking-tighter opacity-60">{label}</label>
      {children}
    </div>
  );
}

function MetricItem({ label, value, icon: Icon, color }: any) {
  return (
    <div className="bg-card border rounded-2xl p-4 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow">
       <div className={cn(
         "w-10 h-10 rounded-xl flex items-center justify-center",
         color === 'blue' && "bg-blue-500/10 text-blue-500",
         color === 'purple' && "bg-purple-500/10 text-purple-500",
         color === 'emerald' && "bg-emerald-500/10 text-emerald-500",
         color === 'orange' && "bg-orange-500/10 text-orange-500",
       )}>
         <Icon className="w-5 h-5" />
       </div>
       <div>
         <p className="text-[10px] font-bold text-muted-foreground uppercase">{label}</p>
         <p className="text-lg font-bold">{value}</p>
       </div>
    </div>
  );
}

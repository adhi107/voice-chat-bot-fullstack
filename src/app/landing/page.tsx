"use client";

import React from 'react';
import Link from 'next/link';
import { 
  Zap, 
  ChevronRight, 
  MessageSquare, 
  Phone, 
  Key, 
  ShieldCheck, 
  Users, 
  Cpu,
  BarChart3,
  Globe
} from 'lucide-react';
import { cn } from '../../lib/utils';

export default function LandingPage() {
  return (
    <div className="bg-zinc-950 text-white min-h-screen selection:bg-primary/20 selection:text-primary">
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-zinc-950/60 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="bg-primary p-1.5 rounded-lg">
                <Zap className="w-5 h-5 text-zinc-950 fill-current" />
             </div>
             <span className="font-black text-xl tracking-tighter">AI Core</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-bold text-zinc-400">
             <Link href="#features" className="hover:text-white transition-colors">Features</Link>
             <Link href="#solutions" className="hover:text-white transition-colors">Solutions</Link>
             <Link href="/payments" className="hover:text-white transition-colors">Pricing</Link>
             <Link href="/dashboard" className="hover:text-white transition-colors">Docs</Link>
          </div>
          <div className="flex items-center gap-4">
             <button className="text-sm font-bold opacity-60 hover:opacity-100 transition-opacity">Sign In</button>
             <Link href="/" className="bg-white text-black px-5 py-2.5 rounded-full text-sm font-black hover:bg-zinc-200 transition-all">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6 overflow-hidden">
         {/* Background Glow */}
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary/20 blur-[120px] -z-10 rounded-full" />
         
         <div className="max-w-5xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-primary animate-in fade-in slide-in-from-bottom-2">
               <Zap className="w-3.5 h-3.5 fill-current" /> Next-Gen AI Infrastructure
            </div>
            <h1 className="text-7xl md:text-8xl font-black tracking-tighter leading-[0.9] animate-in fade-in slide-in-from-bottom-4 [animation-delay:200ms]">
               Voice & Chat. <br/> <span className="text-primary italic">Perfectly</span> Unified.
            </h1>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-6 [animation-delay:400ms]">
               Scale your operations with production-ready AI agents. Low latency voice-blocks, sophisticated chat personas, and enterprise-grade API management in one platform.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-8 [animation-delay:600ms]">
               <Link href="/" className="w-full sm:w-auto bg-primary text-black px-10 py-5 rounded-2xl font-black text-lg shadow-2xl shadow-primary/20 hover:scale-105 transition-all text-center">
                  Start Building Now
               </Link>
               <button className="w-full sm:w-auto bg-white/5 border border-white/10 px-10 py-5 rounded-2xl font-black text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                  View Demo <ChevronRight className="w-5 h-5" />
               </button>
            </div>
         </div>
      </section>

      {/* Feature Grid */}
      <section id="features" className="py-32 px-6 max-w-7xl mx-auto">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
               icon={Phone} 
               title="Real-time Voicebot" 
               desc="Ultra-low latency inference with customizable STT and TTS pipelines." 
            />
            <FeatureCard 
               icon={MessageSquare} 
               title="Smart Chatbot" 
               desc="Advanced LLM orchestration with context-aware RAG and multi-modal support." 
            />
            <FeatureCard 
               icon={Key} 
               title="API Orchestrator" 
               desc="Centralized management for OpenAI, Anthropic, ElevenLabs, and more." 
            />
         </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 border-y border-white/5 bg-zinc-900/50">
         <div className="max-w-7xl mx-auto px-6 text-center space-y-12">
            <p className="text-xs font-black uppercase tracking-[0.3em] text-zinc-500">Trusted by modern infrastructure teams</p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-20 grayscale transition-all hover:opacity-100 hover:grayscale-0">
               <span className="font-black text-3xl tracking-tighter">VERCEL</span>
               <span className="font-black text-3xl tracking-tighter">STRIPE</span>
               <span className="font-black text-4xl tracking-tighter italic">Linear</span>
               <span className="font-black text-3xl tracking-tighter tracking-widest">RAILWAY</span>
               <span className="font-black text-3xl tracking-tighter">CLERK</span>
            </div>
         </div>
      </section>

      {/* Value Proposition */}
      <section id="solutions" className="py-32 px-6 space-y-32">
         
         <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-6">
               <div className="p-3 bg-primary/10 rounded-2xl w-fit"><BarChart3 className="w-8 h-8 text-primary" /></div>
               <h2 className="text-5xl font-black leading-tight tracking-tight">Monitor your <br/> costs in real-time.</h2>
               <p className="text-zinc-400 text-lg leading-relaxed">Get granular insights into your LLM, STT, and TTS consumption. Optimize your spending with our automated resource routing and provider-switching logic.</p>
               <ul className="space-y-4">
                  <li className="flex items-center gap-3 font-bold text-sm"><ChevronRight className="w-4 h-4 text-primary" /> Multi-provider cost aggregation</li>
                  <li className="flex items-center gap-3 font-bold text-sm"><ChevronRight className="w-4 h-4 text-primary" /> Automated usage alerts and thresholds</li>
                  <li className="flex items-center gap-3 font-bold text-sm"><ChevronRight className="w-4 h-4 text-primary" /> Tax-compliant unified invoicing</li>
               </ul>
            </div>
            <div className="bg-zinc-900 border border-white/10 rounded-[3rem] p-4 shadow-2xl relative group">
               <div className="absolute inset-0 bg-primary/5 rounded-[3rem] -z-10 group-hover:scale-[1.02] transition-transform" />
               <div className="bg-zinc-950 rounded-[2.5rem] p-10 space-y-6">
                  <div className="flex items-center justify-between">
                     <p className="font-black text-xs uppercase tracking-widest text-zinc-500 italic">Consumption Insights</p>
                     <div className="flex gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                     </div>
                  </div>
                  <div className="h-64 w-full bg-zinc-900 rounded-3xl p-6 flex items-end gap-2 px-8">
                     {[40, 70, 45, 90, 65, 80, 100].map((h, i) => (
                        <div key={i} className="flex-1 bg-primary rounded-t-xl transition-all hover:opacity-80" style={{ height: `${h}%` }} />
                     ))}
                  </div>
               </div>
            </div>
         </div>

         <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="lg:order-2 space-y-6">
               <div className="p-3 bg-blue-500/10 rounded-2xl w-fit"><Globe className="w-8 h-8 text-blue-500" /></div>
               <h2 className="text-5xl font-black leading-tight tracking-tight">Deploy globally <br/> with zero latency.</h2>
               <p className="text-zinc-400 text-lg leading-relaxed">Our edge nodes ensure your voicebots sound human and react instantly. No matter where your users are, the AI experience feels native and local.</p>
               <button className="text-blue-500 font-black text-sm uppercase tracking-widest flex items-center gap-2 group">
                  Explore our Edge Network <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
               </button>
            </div>
            <div className="bg-zinc-900 border border-white/10 rounded-[3rem] p-12 text-center space-y-10 relative">
               <div className="grid grid-cols-3 gap-6 opacity-40">
                  <Cpu className="w-12 h-12 mx-auto" />
                  <Users className="w-12 h-12 mx-auto" />
                  <ShieldCheck className="w-12 h-12 mx-auto" />
               </div>
               <div className="space-y-4">
                  <div className="text-8xl font-black tracking-tighter tabular-nums">99.9%</div>
                  <p className="text-xs uppercase font-black text-zinc-500 tracking-[0.5em]">Enterprise Uptime SLA</p>
               </div>
            </div>
         </div>

      </section>

      {/* CTA Footer */}
      <footer className="pt-32 pb-20 px-6 border-t border-white/5">
         <div className="max-w-7xl mx-auto space-y-20">
            <div className="flex flex-col md:flex-row justify-between items-start gap-10">
               <div className="space-y-6 max-w-sm">
                  <div className="flex items-center gap-3">
                    <div className="bg-primary p-1.5 rounded-lg text-black">
                       <Zap className="w-5 h-5 fill-current" />
                    </div>
                    <span className="font-bold text-xl tracking-tight">AI Core</span>
                  </div>
                  <p className="text-zinc-500 text-sm font-medium">Building the infrastructure for the next generation of voice-AI applications. Headquartered in SF, processing millions of calls monthly.</p>
               </div>
               <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
                  <FooterCol title="Product" items={['Dashboard', 'Voicebot', 'Chatbot', 'API Keys']} />
                  <FooterCol title="Company" items={['About', 'Blog', 'Careers', 'Privacy']} />
                  <FooterCol title="Help" items={['Documentation', 'Support', 'Global SLA', 'Contact']} />
               </div>
            </div>
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase font-black text-zinc-600 tracking-widest">
               <p>© 2026 AI CORE SYSTEMS INC. ALL RIGHTS RESERVED.</p>
               <div className="flex gap-8">
                  <span>Twitter</span>
                  <span>LinkedIn</span>
                  <span>GitHub</span>
               </div>
            </div>
         </div>
      </footer>

    </div>
  );
}

function FeatureCard({ icon: Icon, title, desc }: any) {
   return (
      <div className="bg-zinc-900 border border-white/5 p-10 rounded-[2.5rem] hover:border-primary/20 transition-all hover:shadow-2xl hover:shadow-primary/5 group">
         <div className="bg-primary/10 p-4 rounded-3xl w-fit mb-8 group-hover:rotate-6 transition-transform">
            <Icon className="w-8 h-8 text-primary" />
         </div>
         <h3 className="text-2xl font-bold mb-4">{title}</h3>
         <p className="text-zinc-400 text-sm leading-relaxed">{desc}</p>
      </div>
   );
}

function FooterCol({ title, items }: any) {
   return (
      <div className="space-y-4">
         <h4 className="text-xs font-black uppercase text-zinc-500 tracking-widest">{title}</h4>
         <ul className="space-y-2 text-sm font-bold text-zinc-400">
            {items.map((item: string) => (
              <li key={item} className="hover:text-white transition-colors cursor-pointer">{item}</li>
            ))}
         </ul>
      </div>
   );
}

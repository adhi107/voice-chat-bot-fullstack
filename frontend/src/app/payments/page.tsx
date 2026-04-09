"use client";

import React, { useEffect, useState } from 'react';
import { Sidebar } from '../../components/layout/Sidebar';
import { 
  Check, 
  CreditCard, 
  ShieldCheck, 
  Zap, 
  Download, 
  ExternalLink,
  ChevronRight,
  TrendingUp,
  History,
  Lock,
  Star
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { apiRequest } from '../../lib/api/client';
import type { PaymentsResponse } from '../../lib/api/types';

const defaultPlans = [
  { id: 'free', name: 'Starter', price: '$0', features: ['500 Tokens/Mo', '1 Chatbot Instance', 'Standard LLM Support', 'Community Support'], accent: 'zinc' },
  { id: 'pro', name: 'Professional', price: '$99', features: ['50k Tokens/Mo', '10 Chatbot Instances', 'Priority voicebot', 'STT/TTS Realtime API', 'Dedicated Support'], accent: 'blue', popular: true },
  { id: 'ent', name: 'Enterprise', price: 'Custom', features: ['Unlimited Tokens', 'Unlimited Bots', 'Custom Fine-tuning', 'On-prem Deployment', '24/7 Priority SLA'], accent: 'purple' },
];

export default function PaymentsPage() {
  const [data, setData] = useState<PaymentsResponse>({
    current_plan: 'pro',
    plans: defaultPlans,
    payment_method: { cardholder: 'Durga Prasad', last4: '4920', expiry: '12/28', label: 'PRIME CARD' },
    invoices: [
      { date: 'Apr 01, 2026', amount: '$1,240.20', status: 'Paid', invoice_id: 'INV-2026-001' },
      { date: 'Mar 01, 2026', amount: '$940.50', status: 'Paid', invoice_id: 'INV-2026-002' },
      { date: 'Feb 01, 2026', amount: '$1,120.00', status: 'Paid', invoice_id: 'INV-2026-003' },
    ],
  });

  useEffect(() => {
    const loadPayments = async () => {
      try {
        const response = await apiRequest<PaymentsResponse>('/api/v1/payments');
        setData(response);
      } catch (error) {
        console.error('Failed to load payments', error);
      }
    };

    void loadPayments();
  }, []);

  return (
    <div className="flex bg-background min-h-screen">
      <Sidebar />
      <main className="flex-1 px-8 py-10 space-y-12 max-w-6xl mx-auto">
        
        <header className="text-center space-y-4">
           <div className="bg-primary/10 text-primary px-4 py-1.5 rounded-full inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest border border-primary/20">
              <Star className="w-3.5 h-3.5 fill-current" /> Premium Pricing
           </div>
           <h1 className="text-5xl font-black tracking-tight leading-tight">Scale your AI operations <br/> with flexible plans.</h1>
           <p className="text-muted-foreground text-lg max-w-2xl mx-auto">From individual developers to global enterprises, we provide the infrastructure for the next generation of voice-AI applications.</p>
        </header>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {data.plans.map((p) => (
             <div key={p.id} className={cn(
               "relative bg-card border rounded-[2.5rem] p-10 flex flex-col transition-all duration-300 hover:shadow-2xl hover:border-primary/20 hover:-translate-y-1 group overflow-hidden",
               p.popular && "border-blue-500/20 shadow-xl shadow-blue-500/5"
             )}>
                {p.popular && (
                  <div className="absolute top-6 right-6 bg-blue-500 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-lg shadow-blue-500/20">
                    Most Popular
                  </div>
                )}
                
                <h3 className="text-xl font-bold mb-2">{p.name}</h3>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-5xl font-black tracking-tighter">{p.price}</span>
                  {p.price !== 'Custom' && <span className="text-muted-foreground font-bold tracking-tighter">/mo</span>}
                </div>

                <ul className="space-y-4 mb-10 flex-1">
                  {p.features.map(f => (
                    <li key={f} className="flex gap-3 items-center text-sm font-medium text-muted-foreground/80 group-hover:text-foreground transition-colors">
                       <div className={cn(
                         "w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform",
                         p.accent === 'blue' ? "bg-blue-500 text-white" : "bg-zinc-500/10 text-zinc-500"
                       )}>
                         <Check className="w-3 h-3" />
                       </div>
                       {f}
                    </li>
                  ))}
                </ul>

                <button className={cn(
                  "w-full py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all active:scale-95",
                  data.current_plan === p.id 
                    ? "bg-secondary text-primary cursor-default border" 
                    : p.popular 
                      ? "bg-blue-500 text-white shadow-xl shadow-blue-500/20 hover:bg-blue-600" 
                      : "bg-primary text-primary-foreground hover:opacity-90"
                )}>
                  {data.current_plan === p.id ? 'Current Plan' : 'Select Plan'}
                </button>
             </div>
           ))}
        </div>

        {/* Payment Management Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-12">
           <section className="bg-card border rounded-[2.5rem] p-10 shadow-sm space-y-8">
              <div className="flex items-center justify-between">
                 <h3 className="text-2xl font-bold flex items-center gap-3"><CreditCard className="w-6 h-6 text-primary" /> Payment Method</h3>
                 <button className="text-sm font-bold text-primary hover:underline flex items-center gap-1.5 uppercase tracking-tighter">Add New <PlusIcon /></button>
              </div>
              <div className="p-8 bg-zinc-950 rounded-[2rem] text-white relative overflow-hidden group shadow-2xl shadow-zinc-500/10">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl" />
                 <div className="flex justify-between items-start mb-12">
                    <div className="w-14 h-10 bg-white/20 rounded-lg backdrop-blur-md" />
                    <Zap className="w-8 h-8 opacity-40 group-hover:opacity-100 transition-opacity" />
                 </div>
                 <div className="space-y-1">
                    <p className="text-xl font-mono tracking-[0.2em]">••••  ••••  ••••  {data.payment_method.last4}</p>
                    <p className="text-[10px] text-white/40 uppercase font-black tracking-widest">Expires {data.payment_method.expiry}</p>
                 </div>
                 <div className="flex justify-between items-end mt-8">
                    <div>
                       <p className="text-xs uppercase font-black tracking-widest text-white/60 mb-0.5">Cardholder</p>
                       <p className="font-bold">{data.payment_method.cardholder}</p>
                    </div>
                    <div className="bg-white text-black px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter">{data.payment_method.label}</div>
                 </div>
              </div>
           </section>

           <section className="bg-card border rounded-[2.5rem] p-10 shadow-sm space-y-8">
              <div className="flex items-center justify-between">
                 <h3 className="text-2xl font-bold flex items-center gap-3"><History className="w-6 h-6 text-primary" /> Invoice History</h3>
                 <button className="text-sm font-bold text-muted-foreground hover:text-foreground flex items-center gap-1.5 uppercase tracking-tighter transition-colors">View All <ChevronRight className="w-4 h-4" /></button>
              </div>
              <div className="space-y-4">
                 {data.invoices.map((invoice, i) => (
                   <div key={invoice.invoice_id} className="flex items-center justify-between p-5 rounded-[1.5rem] hover:bg-secondary/50 transition-all border border-transparent hover:border-secondary active:scale-[0.99] group">
                      <div className="flex items-center gap-4">
                         <div className="p-3 bg-secondary rounded-xl text-primary"><Download className="w-4 h-4" /></div>
                         <div>
                            <p className="font-bold">{invoice.date}</p>
                            <p className="text-[10px] uppercase font-black tracking-widest text-muted-foreground opacity-60">{invoice.invoice_id}</p>
                         </div>
                      </div>
                      <div className="text-right">
                         <p className="font-black text-lg">{invoice.amount}</p>
                         <p className="text-[10px] font-black uppercase text-emerald-500 tracking-tighter">● {invoice.status}</p>
                      </div>
                   </div>
                 ))}
                 <div className="p-5 border-dashed border-2 rounded-[2rem] text-center text-muted-foreground text-sm font-bold flex items-center justify-center gap-2 opacity-50">
                    <Lock className="w-4 h-4" /> All payments are securely encrypted.
                 </div>
              </div>
           </section>
        </div>

      </main>
    </div>
  );
}

function PlusIcon() {
   return <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>;
}

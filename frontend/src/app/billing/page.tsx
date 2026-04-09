"use client";

import React, { useEffect, useState } from 'react';
import { Sidebar } from '../../components/layout/Sidebar';
import { 
  CreditCard, 
  BarChart3, 
  PieChart as PieChartIcon, 
  Download, 
  ArrowUpRight,
  TrendingDown,
  Calendar,
  Filter
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { apiRequest } from '../../lib/api/client';
import type { BillingResponse } from '../../lib/api/types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';

const defaultDailyUsage = [
  { date: 'Apr 01', cost: 45.20 },
  { date: 'Apr 02', cost: 52.80 },
  { date: 'Apr 03', cost: 38.40 },
  { date: 'Apr 04', cost: 65.10 },
  { date: 'Apr 05', cost: 48.90 },
  { date: 'Apr 06', cost: 55.40 },
  { date: 'Apr 07', cost: 22.30 }, // Current day incomplete
];

const defaultBreakdown = [
  { name: 'LLM Services', value: 780.50, color: '#3b82f6' },
  { name: 'STT Processing', value: 320.30, color: '#a855f7' },
  { name: 'TTS Generation', value: 139.40, color: '#ec4899' },
];

const defaultSummary = [
  { title: 'Current Period', value: '$1,240.20', sub_value: 'Next billing: May 01, 2026', icon: 'BarChart3', color: 'blue' },
  { title: 'Month over Month', value: '-12.4%', sub_value: 'Reduced by optimizations', icon: 'TrendingDown', color: 'emerald' },
  { title: 'Unbilled Usage', value: '$84.50', sub_value: 'Updated 5 mins ago', icon: 'CreditCard', color: 'purple' },
];

export default function BillingPage() {
  const [data, setData] = useState<BillingResponse>({
    summary: defaultSummary,
    daily_usage: defaultDailyUsage,
    breakdown: defaultBreakdown,
    logs: [],
  });

  useEffect(() => {
    const loadBilling = async () => {
      try {
        const response = await apiRequest<BillingResponse>('/api/v1/billing');
        setData(response);
      } catch (error) {
        console.error('Failed to load billing', error);
      }
    };

    void loadBilling();
  }, []);

  return (
    <div className="flex bg-background min-h-screen">
      <Sidebar />
      <main className="flex-1 px-8 py-10 space-y-8 max-w-7xl mx-auto">
        
        <header className="flex justify-between items-end">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight">Billing & Usage</h1>
            <p className="text-muted-foreground mt-1">Detailed breakdown of your platform spending and consumption.</p>
          </div>
          <div className="flex gap-2">
            <button className="bg-secondary text-foreground border px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-muted transition-colors">
              <Calendar className="w-4 h-4" /> Last 30 Days
            </button>
            <button className="bg-primary text-primary-foreground px-5 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
              <Download className="w-4 h-4" /> Download Statement
            </button>
          </div>
        </header>

        {/* Top Summary Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.summary.map((item) => (
            <SummaryCard key={item.title} title={item.title} value={item.value} subValue={item.sub_value} icon={item.icon === 'TrendingDown' ? TrendingDown : item.icon === 'CreditCard' ? CreditCard : BarChart3} color={item.color} />
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-card border rounded-[2rem] p-8 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-bold">Daily Cost (USD)</h3>
              <div className="flex items-center gap-1.5 bg-emerald-500/10 text-emerald-600 dark:text-emerald-500 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                <ArrowUpRight className="w-3 h-3" /> Trending Up
              </div>
            </div>
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.daily_usage}>
                   <XAxis dataKey="date" hide />
                   <Tooltip 
                     cursor={{fill: 'hsl(var(--secondary))', opacity: 0.1}}
                     contentStyle={{borderRadius: '1rem', border: 'none', boxShadow: '0 10px 40px -10px rgba(0,0,0,0.1)'}}
                   />
                   <Bar dataKey="cost" fill="#3b82f6" radius={[6, 6, 6, 6]} barSize={40}>
                      {data.daily_usage.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 3 ? '#3b82f6' : '#94a3b8'} fillOpacity={0.6 + (index * 0.05)} />
                      ))}
                   </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-card border rounded-[2rem] p-8 shadow-sm flex flex-col">
            <h3 className="text-lg font-bold mb-8">Breakdown by Engine</h3>
            <div className="flex-1 space-y-6">
               {data.breakdown.map((item) => (
                 <div key={item.name} className="space-y-2">
                   <div className="flex justify-between text-sm font-bold items-center">
                     <span>{item.name}</span>
                     <span className="text-primary">${item.value}</span>
                   </div>
                   <div className="w-full h-3 bg-secondary rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${(item.value / 1240.2) * 100}%`, backgroundColor: item.color }} />
                   </div>
                   <p className="text-[10px] uppercase font-bold text-muted-foreground opacity-60">
                      {( (item.value / 1240.2) * 100 ).toFixed(1)}% of total spend
                   </p>
                 </div>
               ))}
            </div>
          </div>
        </div>

        {/* Detailed Logs */}
        <section className="bg-card border rounded-[2rem] shadow-sm overflow-hidden">
          <div className="p-8 border-b flex items-center justify-between">
             <h3 className="font-bold flex items-center gap-2 text-xl">Recent API Consumption</h3>
             <button className="p-2 hover:bg-secondary rounded-lg border flex items-center gap-2 text-xs font-bold text-muted-foreground"><Filter className="w-4 h-4" /> Filter Logs</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b bg-muted/20 text-[10px] uppercase font-black tracking-widest text-muted-foreground/60">
                   <th className="px-8 py-5">Timestamp</th>
                   <th className="px-8 py-5">Service / Provider</th>
                   <th className="px-8 py-5">Tokens / Units</th>
                   <th className="px-8 py-5">Latency</th>
                   <th className="px-8 py-5 text-right">Cost</th>
                </tr>
              </thead>
              <tbody className="divide-y text-sm">
                {data.logs.map((log) => (
                  <tr key={log.call_id} className="hover:bg-muted/30 transition-colors cursor-pointer group">
                    <td className="px-8 py-5">
                       <span className="font-mono text-xs opacity-60">{log.timestamp}</span>
                    </td>
                    <td className="px-8 py-5">
                       <div className="flex items-center gap-3">
                          <div className={cn(
                            "w-8 h-8 rounded-lg flex items-center justify-center font-bold text-[10px] border shadow-sm",
                            log.service === 'GPT' ? "bg-blue-500/10 text-blue-500" : log.service === 'STT' ? "bg-purple-500/10 text-purple-500" : "bg-pink-500/10 text-pink-500"
                          )}>
                            {log.service}
                          </div>
                          <div>
                            <p className="font-bold">{log.provider}</p>
                            <p className="text-[10px] text-muted-foreground uppercase opacity-40 font-bold tracking-tighter">API_CALL_ID: {log.call_id}</p>
                          </div>
                       </div>
                    </td>
                    <td className="px-8 py-5 font-bold opacity-80">{log.units} Units</td>
                    <td className="px-8 py-5">
                       <div className="flex items-center gap-1.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          <span className="font-bold opacity-60">{log.latency}</span>
                       </div>
                    </td>
                    <td className="px-8 py-5 text-right font-black text-primary group-hover:underline">{log.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-6 bg-muted/10 border-t text-center">
             <button className="text-xs font-bold text-muted-foreground hover:text-primary transition-colors hover:underline uppercase tracking-widest">View All 12,482 Logs</button>
          </div>
        </section>

      </main>
    </div>
  );
}

function SummaryCard({ title, value, subValue, icon: Icon, color }: any) {
  return (
    <div className="bg-card border rounded-[2rem] p-8 shadow-sm flex flex-col items-center text-center space-y-4 group transition-all hover:border-primary/20">
       <div className={cn(
         "w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110",
         color === 'blue' && "bg-blue-500 text-white shadow-blue-500/20",
         color === 'purple' && "bg-purple-500 text-white shadow-purple-500/20",
         color === 'emerald' && "bg-emerald-500 text-white shadow-emerald-500/20",
       )}>
         <Icon className="w-7 h-7" />
       </div>
       <div>
         <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest leading-none mb-2">{title}</p>
         <h2 className="text-4xl font-black tabular-nums">{value}</h2>
         <p className="text-[10px] font-bold text-muted-foreground opacity-60 uppercase mt-2">{subValue}</p>
       </div>
    </div>
  );
}

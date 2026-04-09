"use client";

import React, { useEffect, useState } from 'react';
import { Sidebar } from '../components/layout/Sidebar';
import { 
  TrendingUp, 
  DollarSign, 
  Activity, 
  Zap,
  ArrowUpRight,
  ChevronRight
} from 'lucide-react';
import { cn } from '../lib/utils';
import { apiRequest } from '../lib/api/client';
import type { DashboardResponse } from '../lib/api/types';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const defaultUsageData = [
  { name: 'Mon', chat: 4000, voice: 2400 },
  { name: 'Tue', chat: 3000, voice: 1398 },
  { name: 'Wed', chat: 2000, voice: 9800 },
  { name: 'Thu', chat: 2780, voice: 3908 },
  { name: 'Fri', chat: 1890, voice: 4800 },
  { name: 'Sat', chat: 2390, voice: 3800 },
  { name: 'Sun', chat: 3490, voice: 4300 },
];

const defaultCostData = [
  { name: 'LLM', value: 400, color: '#3b82f6' },
  { name: 'STT', value: 300, color: '#a855f7' },
  { name: 'TTS', value: 200, color: '#ec4899' },
];

const defaultMetrics = [
  { title: 'Total Requests', value: '128,492', trend: '+12.5%', icon: 'Zap', color: 'blue' },
  { title: 'Total Cost', value: '$1,240.20', trend: '+8.2%', icon: 'DollarSign', color: 'purple' },
  { title: 'Active Chat Sessions', value: '24', trend: '-2', icon: 'Activity', color: 'emerald' },
  { title: 'Active Voice Calls', value: '12', trend: '+4', icon: 'TrendingUp', color: 'orange' },
];

const defaultActivity = [
  { type: 'KEY', title: 'New API Key Created', meta: 'Just now • Production Env', color: 'bg-blue-500' },
  { type: 'BILL', title: 'Invoice Paid', meta: '2 hours ago • $1,240.20', color: 'bg-emerald-500' },
  { type: 'VOICE', title: 'LiveKit Room Active', meta: '5 hours ago • 12 active callers', color: 'bg-purple-500' },
  { type: 'USER', title: 'Member Invited', meta: 'Yesterday • sarah@example.com', color: 'bg-orange-500' },
];

const iconMap = {
  Zap,
  DollarSign,
  Activity,
  TrendingUp,
};

export default function Dashboard() {
  const [data, setData] = useState<DashboardResponse>({
    metrics: defaultMetrics,
    usage_data: defaultUsageData,
    cost_data: defaultCostData,
    activity: defaultActivity,
  });

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const response = await apiRequest<DashboardResponse>('/api/v1/dashboard');
        setData(response);
      } catch (error) {
        console.error('Failed to load dashboard', error);
      }
    };

    void loadDashboard();
  }, []);

  return (
    <div className="flex bg-background min-h-screen font-sans selection:bg-primary/10">
      <Sidebar />
      <main className="flex-1 overflow-y-auto px-8 py-10 space-y-8">
        
        {/* Header */}
        <section className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
            <p className="text-muted-foreground mt-1">Platform performance and usage metrics.</p>
          </div>
          <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 hover:bg-primary/90 transition-all">
            Export Data <ChevronRight className="w-4 h-4" />
          </button>
        </section>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.metrics.map((metric) => {
            const Icon = iconMap[metric.icon as keyof typeof iconMap] || Zap;
            return (
              <StatCard
                key={metric.title}
                title={metric.title}
                value={metric.value}
                trend={metric.trend}
                icon={Icon}
                color={metric.color}
              />
            );
          })}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-card border rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              Usage Over Time <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
            </h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.usage_data}>
                  <defs>
                    <linearGradient id="colorChat" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorVoice" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#a855f7" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'currentColor', opacity: 0.5, fontSize: 12}} />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{borderRadius: '0.75rem', border: '1px solid hsl(var(--border))', background: 'hsl(var(--background))'}}
                  />
                  <Area type="monotone" dataKey="chat" stroke="#3b82f6" fillOpacity={1} fill="url(#colorChat)" strokeWidth={2} />
                  <Area type="monotone" dataKey="voice" stroke="#a855f7" fillOpacity={1} fill="url(#colorVoice)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-card border rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-6">Cost Breakdown</h3>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data.cost_data}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {data.cost_data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-3 mt-4">
              {data.cost_data.map(item => (
                <div key={item.name} className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{backgroundColor: item.color}} />
                    <span className="text-muted-foreground">{item.name} Services</span>
                  </div>
                  <span className="font-semibold">${item.value}.00</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Activity Feed */}
        <section className="bg-card border rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-6">Recent Activity</h3>
          <div className="space-y-4">
            {data.activity.map((item, i) => (
              <div key={`${item.type}-${i}`} className="flex items-center gap-4 p-3 rounded-xl hover:bg-secondary/50 transition-colors group">
                <div className={cn("w-1.5 h-1.5 rounded-full", item.color)} />
                <div className="flex-1">
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.meta}</p>
                </div>
                <button className="opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-background rounded-lg">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}

function StatCard({ title, value, trend, icon: Icon, color }: any) {
  return (
    <div className="bg-card border rounded-2xl p-6 shadow-sm hover:shadow-md transition-all group overflow-hidden relative">
      <div className="flex justify-between items-start relative z-10">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
          <h2 className="text-2xl font-bold">{value}</h2>
          <p className={cn(
            "text-xs mt-1 font-medium",
            trend.startsWith('+') ? "text-emerald-500" : "text-amber-500"
          )}>
            {trend} from last month
          </p>
        </div>
        <div className={cn(
          "p-2 rounded-xl transition-colors",
          color === 'blue' && "bg-blue-500/10 text-blue-500",
          color === 'purple' && "bg-purple-500/10 text-purple-500",
          color === 'emerald' && "bg-emerald-500/10 text-emerald-500",
          color === 'orange' && "bg-orange-500/10 text-orange-500",
        )}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <div className="absolute -bottom-6 -right-6 opacity-5 group-hover:opacity-10 transition-opacity">
        <Icon className="w-24 h-24" />
      </div>
    </div>
  );
}

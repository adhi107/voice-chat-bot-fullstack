"use client";

import React, { useEffect, useState } from 'react';
import { Sidebar } from '../../components/layout/Sidebar';
import { 
  Users, 
  UserPlus, 
  MoreVertical, 
  Mail, 
  Shield, 
  Search,
  CheckCircle2,
  Lock,
  ArrowUpRight,
  TrendingUp,
  Activity,
  History
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { apiRequest } from '../../lib/api/client';
import type { UserInsight, UserItem, UsersResponse } from '../../lib/api/types';

const teamMembers: UserItem[] = [
  { name: 'Durga Prasad', email: 'durga@ai.core', role: 'Owner', status: 'active', usage: '48.2k tokens' },
  { name: 'Sarah Miller', email: 'sarah@example.com', role: 'Developer', status: 'active', usage: '12.5k tokens' },
  { name: 'John Doe', email: 'john@example.com', role: 'Billing', status: 'pending', usage: '0 tokens' },
  { name: 'Elena Vance', email: 'elena@vance.io', role: 'Analyst', status: 'active', usage: '2.1k tokens' },
];

const defaultInsights: UserInsight[] = [
  { label: 'Total Members', value: '12', icon: 'Users', color: 'blue' },
  { label: 'Pending Invites', value: '2', icon: 'Mail', color: 'orange' },
  { label: 'Active Today', value: '8', icon: 'Activity', color: 'emerald' },
  { label: 'Role Types', value: '4', icon: 'Shield', color: 'purple' },
];

export default function UsersPage() {
  const [members, setMembers] = useState<UserItem[]>(teamMembers);
  const [insights, setInsights] = useState<UserInsight[]>(defaultInsights);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const response = await apiRequest<UsersResponse>('/api/v1/users');
        setMembers(response.members);
        setInsights(response.insights);
      } catch (error) {
        console.error('Failed to load users', error);
      }
    };

    void loadUsers();
  }, []);

  return (
    <div className="flex bg-background min-h-screen">
      <Sidebar />
      <main className="flex-1 px-8 py-10 space-y-8 max-w-7xl mx-auto">
        
        <header className="flex justify-between items-start">
           <div className="space-y-1">
             <h1 className="text-3xl font-bold tracking-tight">Team Management</h1>
             <p className="text-muted-foreground mt-1">Manage users, roles and shared workspace permissions.</p>
           </div>
           <div className="flex gap-4">
              <div className="relative w-64 group">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                 <input className="w-full pl-10 pr-4 py-2.5 rounded-xl border-none bg-card shadow-sm ring-1 ring-zinc-200 dark:ring-zinc-800 focus:ring-2 focus:ring-primary transition-all text-sm" placeholder="Find members..." />
              </div>
              <button className="bg-primary text-primary-foreground px-6 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 whitespace-nowrap">
                 <UserPlus className="w-4 h-4" /> Invite User
              </button>
           </div>
        </header>

        {/* Quick Insights */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
           {insights.map((insight) => (
             <InsightItem key={insight.label} label={insight.label} value={insight.value} icon={insight.icon === 'Mail' ? Mail : insight.icon === 'Activity' ? Activity : insight.icon === 'Shield' ? Shield : Users} color={insight.color} />
           ))}
        </div>

        {/* User Table Card */}
        <section className="bg-card border rounded-[2.5rem] shadow-sm overflow-hidden flex flex-col items-center justify-center min-h-[500px]">
           <div className="w-full bg-zinc-50/50 dark:bg-zinc-900/50 border-b p-8 flex items-center justify-between">
              <h3 className="text-xl font-black flex items-center gap-3"><Users className="w-6 h-6" /> Organization Workspace</h3>
              <div className="flex gap-2">
                 <button className="text-[10px] uppercase font-bold text-muted-foreground bg-secondary px-3 py-1.5 rounded-full border border-secondary hover:border-muted group flex items-center gap-1.5">
                   Export List <ArrowUpRight className="w-3 h-3 group-hover:scale-125 transition-transform" />
                 </button>
              </div>
           </div>
           
           <div className="w-full overflow-x-auto">
              <table className="w-full text-left text-sm">
                 <thead>
                    <tr className="border-b text-[10px] uppercase font-black tracking-widest text-muted-foreground opacity-40">
                       <th className="px-10 py-6">Member Name / ID</th>
                       <th className="px-10 py-6">Role</th>
                       <th className="px-10 py-6">Workspace Usage</th>
                       <th className="px-10 py-6">Status</th>
                       <th className="px-10 py-6 text-right">Settings</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y">
                    {members.map((m) => (
                      <tr key={m.email} className="group hover:bg-muted/30 transition-all duration-300">
                         <td className="px-10 py-6">
                            <div className="flex items-center gap-4">
                               <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary/10 to-primary/5 flex items-center justify-center font-black text-xl text-primary border shadow-sm group-hover:rotate-6 transition-transform">
                                  {m.name.charAt(0)}
                               </div>
                               <div>
                                  <p className="font-bold text-lg leading-none mb-1 group-hover:underline group-hover:text-primary transition-all cursor-pointer">{m.name}</p>
                                  <p className="text-xs text-muted-foreground opacity-60 font-medium">{m.email}</p>
                               </div>
                            </div>
                         </td>
                         <td className="px-10 py-6">
                            <div className={cn(
                               "inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-tighter",
                               m.role === 'Owner' ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground"
                            )}>
                               {m.role === 'Owner' && <Lock className="w-3 h-3" />}
                               {m.role}
                            </div>
                         </td>
                         <td className="px-10 py-6">
                            <div className="flex flex-col gap-1.5 w-40">
                               <div className="flex justify-between text-[10px] font-black uppercase tracking-tighter opacity-60 italic">
                                  <span>Monthly Usage</span>
                                  <span>{m.usage}</span>
                                </div>
                               <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                                  <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: `${Math.random() * 80 + 10}%` }} />
                               </div>
                            </div>
                         </td>
                         <td className="px-10 py-6">
                            <div className={cn(
                               "inline-flex items-center gap-1.5 font-bold text-xs uppercase tracking-widest",
                               m.status === 'active' ? "text-emerald-500" : "text-amber-500"
                            )}>
                               <div className={cn("w-1.5 h-1.5 rounded-full animate-pulse", m.status === 'active' ? "bg-emerald-500" : "bg-amber-500")} />
                               {m.status}
                            </div>
                         </td>
                         <td className="px-10 py-6 text-right">
                            <button className="p-3 hover:bg-secondary rounded-2xl text-muted-foreground transition-all active:scale-[0.8] hover:text-primary">
                               <MoreVertical className="w-5 h-5" />
                            </button>
                         </td>
                      </tr>
                    ))}
                 </tbody>
              </table>
           </div>
           
           <div className="w-full flex-1 p-10 flex items-center justify-center">
              <div className="max-w-sm text-center space-y-4 opacity-40 group hover:opacity-100 transition-opacity">
                 <div className="w-20 h-20 bg-muted rounded-full mx-auto flex items-center justify-center"><Shield className="w-8 h-8" /></div>
                 <h4 className="font-bold text-lg">Granular RBAC Enforced</h4>
                 <p className="text-xs font-medium leading-relaxed">Only workspace owners can modify global settings and invitation flows. Developers have access to credentials but cannot modify billing.</p>
              </div>
           </div>
        </section>

      </main>
    </div>
  );
}

function InsightItem({ label, value, icon: Icon, color }: any) {
  return (
    <div className="bg-card border rounded-3xl p-6 shadow-sm group hover:border-primary/20 transition-all flex items-center gap-4">
       <div className={cn(
         "w-12 h-12 rounded-2xl flex items-center justify-center",
         color === 'blue' && "bg-blue-500/10 text-blue-500",
         color === 'orange' && "bg-amber-500/10 text-amber-500",
         color === 'emerald' && "bg-emerald-500/10 text-emerald-500",
         color === 'purple' && "bg-purple-500/10 text-purple-500",
       )}>
         <Icon className="w-6 h-6 group-hover:scale-110 transition-transform" />
       </div>
       <div>
         <p className="text-[10px] font-bold text-muted-foreground uppercase opacity-60 tracking-widest">{label}</p>
         <p className="text-2xl font-black">{value}</p>
       </div>
    </div>
  );
}

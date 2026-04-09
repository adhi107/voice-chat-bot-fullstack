"use client";

import React, { useEffect, useState } from 'react';
import { Sidebar } from '../../components/layout/Sidebar';
import { 
  Plus, 
  Key, 
  Trash2, 
  Copy, 
  Eye, 
  EyeOff, 
  CheckCircle2, 
  AlertCircle,
  ExternalLink,
  ShieldHalf,
  Workflow
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { apiRequest } from '../../lib/api/client';
import type { ApiKeyItem, ApiKeysResponse } from '../../lib/api/types';

const initialKeys: ApiKeyItem[] = [
  { id: '1', provider: 'OpenAI', name: 'GPT-4 Production', key: 'sk-proj-********************4jK2', type: 'LLM', status: 'active', lastUsed: '2m ago' },
  { id: '2', provider: 'Deepgram', name: 'STT Realtime', key: 'dg-********************8xP9', type: 'STT', status: 'active', lastUsed: '1h ago' },
  { id: '3', provider: 'ElevenLabs', name: 'TTS Premium', key: 'el-********************0zL1', type: 'TTS', status: 'error', lastUsed: '3h ago' },
];

export default function APIKeysPage() {
  const [keys, setKeys] = useState(initialKeys);
  const [showKey, setShowKey] = useState<string | null>(null);
  const [providerCounts, setProviderCounts] = useState<Record<string, number>>({
    'LLM Providers': 8,
    'STT Providers': 4,
    'TTS Providers': 6,
  });

  useEffect(() => {
    const loadApiKeys = async () => {
      try {
        const response = await apiRequest<ApiKeysResponse>('/api/v1/api-keys');
        setKeys(response.keys.map((key) => ({ ...key, lastUsed: key.last_used ?? key.lastUsed ?? 'recently' })));
        setProviderCounts(response.provider_counts);
      } catch (error) {
        console.error('Failed to load api keys', error);
      }
    };

    void loadApiKeys();
  }, []);

  return (
    <div className="flex bg-background min-h-screen">
      <Sidebar />
      <main className="flex-1 px-8 py-10 space-y-8">
        
        <header className="flex justify-between items-start">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight">API Management</h1>
            <p className="text-muted-foreground">Connect and manage your AI provider credentials.</p>
          </div>
          <button className="bg-primary text-primary-foreground px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 hover:bg-primary/90 transition-all shadow-lg shadow-primary/10">
            <Plus className="w-4 h-4" /> Add New Key
          </button>
        </header>

        {/* Section Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ProviderCard category="LLM Providers" count={providerCounts['LLM Providers'] ?? 0} color="blue" />
          <ProviderCard category="STT Providers" count={providerCounts['STT Providers'] ?? 0} color="purple" />
          <ProviderCard category="TTS Providers" count={providerCounts['TTS Providers'] ?? 0} color="pink" />
        </div>

        {/* Keys Table Container */}
        <section className="bg-card border rounded-2xl shadow-sm overflow-hidden">
          <div className="p-6 border-b flex items-center justify-between bg-zinc-50/50 dark:bg-zinc-900/50">
            <h3 className="font-bold flex items-center gap-2">
              <Key className="w-4 h-4 text-primary" /> Active API Keys
            </h3>
            <div className="flex gap-2">
              <span className="text-xs bg-emerald-500/10 text-emerald-500 px-2.5 py-1 rounded-full font-medium flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> All Systems Operational
              </span>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b text-xs uppercase tracking-wider text-muted-foreground font-semibold bg-muted/30">
                  <th className="px-6 py-4">Provider / Name</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">API Key</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Last Used</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {keys.map((k) => (
                  <tr key={k.id} className="group hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center border font-bold text-xs text-primary">
                          {k.provider.substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm font-semibold">{k.name}</p>
                          <p className="text-xs text-muted-foreground">{k.provider}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className={cn(
                        "text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border",
                        k.type === 'LLM' && "bg-blue-500/5 text-blue-500 border-blue-500/20",
                        k.type === 'STT' && "bg-purple-500/5 text-purple-500 border-purple-500/20",
                        k.type === 'TTS' && "bg-pink-500/5 text-pink-500 border-pink-500/20",
                      )}>
                        {k.type}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground bg-secondary/50 px-3 py-1.5 rounded-lg border w-fit">
                        {showKey === k.id ? k.key : '••••••••••••••••••••••••'}
                        <button 
                          onClick={() => setShowKey(showKey === k.id ? null : (k.id ?? null))}
                          className="hover:text-foreground transition-colors ml-1"
                        >
                          {showKey === k.id ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-1.5">
                        {k.status === 'active' ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-amber-500" />
                        )}
                        <span className={cn(
                          "text-xs font-medium capitalize",
                          k.status === 'active' ? "text-emerald-600 dark:text-emerald-500" : "text-amber-600 dark:text-amber-500"
                        )}>
                          {k.status}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-xs text-muted-foreground">{k.lastUsed ?? k.last_used}</td>
                    <td className="px-6 py-5 text-right">
                      <div className="flex justify-end gap-1">
                        <button className="p-2 hover:bg-secondary rounded-lg text-muted-foreground transition-colors"><Copy className="w-4 h-4" /></button>
                        <button className="p-2 hover:bg-secondary rounded-lg text-muted-foreground transition-colors"><Trash2 className="w-4 h-4 hover:text-destructive" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Security Alert */}
        <div className="bg-amber-500/5 border border-amber-500/20 p-5 rounded-2xl flex gap-5 items-center max-w-4xl">
          <div className="bg-amber-500/20 p-3 rounded-2xl">
            <ShieldHalf className="w-6 h-6 text-amber-500" />
          </div>
          <div>
            <h4 className="font-bold text-amber-600 dark:text-amber-500">Security Best Practice</h4>
            <p className="text-sm text-amber-600/80 dark:text-amber-500/70">Never share your API keys or check them into source control. Use environment variables for production environments.</p>
          </div>
          <button className="ml-auto text-sm font-bold text-amber-600 dark:text-amber-500 flex items-center gap-1.5 hover:underline">
            Learn More <ExternalLink className="w-4 h-4" />
          </button>
        </div>

      </main>
    </div>
  );
}

function ProviderCard({ category, count, color }: any) {
  return (
    <div className="bg-card border rounded-2xl p-6 relative overflow-hidden group">
      <div className={cn(
        "absolute -right-4 -top-4 w-24 h-24 rounded-full transition-all group-hover:scale-125 opacity-10",
        color === 'blue' && "bg-blue-500",
        color === 'purple' && "bg-purple-500",
        color === 'pink' && "bg-pink-500",
      )} />
      <Workflow className="w-6 h-6 text-muted-foreground mb-4" />
      <h4 className="text-lg font-bold">{category}</h4>
      <p className="text-sm text-muted-foreground">{count} Providers Connected</p>
    </div>
  );
}

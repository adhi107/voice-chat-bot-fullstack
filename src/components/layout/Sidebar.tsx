"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Phone, 
  Key, 
  Play, 
  CreditCard, 
  Wallet, 
  Users, 
  Settings,
  ChevronLeft,
  ChevronRight,
  Zap
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAppStore } from '../../lib/store';

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { label: 'Chatbot', icon: MessageSquare, path: '/chatbot' },
  { label: 'Voicebot', icon: Phone, path: '/voicebot' },
  { label: 'API Keys', icon: Key, path: '/api-keys' },
  { label: 'Playground', icon: Play, path: '/playground' },
  { label: 'Billing', icon: CreditCard, path: '/billing' },
  { label: 'Payments', icon: Wallet, path: '/payments' },
  { label: 'Users', icon: Users, path: '/users' },
  { label: 'Configuration', icon: Settings, path: '/config' },
];

export function Sidebar() {
  const pathname = usePathname();
  const { isSidebarOpen, setSidebarOpen } = useAppStore();

  return (
    <aside className={cn(
      "h-screen bg-card border-r transition-all duration-300 flex flex-col items-center py-6",
      isSidebarOpen ? "w-64" : "w-20"
    )}>
      {/* Brand Header */}
      <div className="flex items-center gap-3 mb-10 px-4 w-full">
        <div className="bg-primary p-2 rounded-lg text-primary-foreground">
          <Zap className="w-5 h-5 fill-current" />
        </div>
        {isSidebarOpen && <span className="font-bold text-xl tracking-tight">AI Core</span>}
      </div>

      {/* Navigation */}
      <nav className="flex-1 w-full px-3 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className={cn(
              "flex items-center gap-3 px-3 py-2 rounded-md transition-colors group relative",
              pathname === item.path 
                ? "bg-secondary text-primary font-medium" 
                : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
            )}
          >
            <item.icon className={cn("w-5 h-5", pathname === item.path ? "text-primary" : "group-hover:text-foreground")} />
            {isSidebarOpen && <span>{item.label}</span>}
            {!isSidebarOpen && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-popover text-popover-foreground text-xs rounded border opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none shadow-md">
                {item.label}
              </div>
            )}
          </Link>
        ))}
      </nav>

      {/* Collapse Toggle */}
      <button 
        onClick={() => setSidebarOpen(!isSidebarOpen)}
        className="mt-auto mb-4 p-2 rounded-full hover:bg-secondary text-muted-foreground transition-colors"
      >
        {isSidebarOpen ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
      </button>

      {/* User Info */}
      <div className={cn(
        "bg-secondary/50 p-4 w-[calc(100%-1.5rem)] rounded-xl flex items-center gap-3",
        !isSidebarOpen && "justify-center p-2"
      )}>
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex-shrink-0" />
        {isSidebarOpen && (
          <div className="overflow-hidden">
            <p className="text-sm font-medium leading-none">Durga Prasad</p>
            <p className="text-xs text-muted-foreground truncate">durga@ai.core</p>
          </div>
        )}
      </div>
    </aside>
  );
}

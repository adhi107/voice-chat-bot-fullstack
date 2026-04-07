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
  Zap,
  Moon,
  Sun,
  LogOut,
  Sidebar as SidebarIcon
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
  const [isProfileMenuOpen, setProfileMenuOpen] = React.useState(false);

  const toggleTheme = (theme: 'dark' | 'light') => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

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
      <div className="relative">
        <button
          onClick={() => setProfileMenuOpen(!isProfileMenuOpen)}
          className={cn(
            "bg-secondary/50 p-4 w-[calc(100%-1.5rem)] mx-3 mb-4 rounded-xl flex items-center gap-3 transition-colors hover:bg-secondary",
            !isSidebarOpen && "justify-center p-2 mx-auto w-12"
          )}
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex-shrink-0" />
          {isSidebarOpen && (
            <div className="overflow-hidden text-left flex-1">
              <p className="text-sm font-medium leading-none">Durga Prasad</p>
              <p className="text-xs text-muted-foreground truncate mt-1">durga@ai.core</p>
            </div>
          )}
        </button>

        {/* Profile Menu Popup */}
        {isProfileMenuOpen && (
          <div className="absolute bottom-full left-3 w-64 mb-2 bg-card border rounded-xl shadow-xl z-50 p-2 transform transition-all animate-in fade-in slide-in-from-bottom-2">
            <div className="px-3 py-2 border-b mb-2">
              <p className="text-sm font-bold">Preferences</p>
            </div>
            
            <button 
              className="w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg hover:bg-secondary transition-colors"
              onClick={() => { setSidebarOpen(!isSidebarOpen); setProfileMenuOpen(false); }}
            >
              <SidebarIcon className="w-4 h-4 text-muted-foreground" />
              Toggle Sidebar
            </button>

            <button 
              className="w-full flex items-center justify-between px-3 py-2 text-sm rounded-lg hover:bg-secondary transition-colors"
              onClick={() => { toggleTheme('light'); setProfileMenuOpen(false); }}
            >
              <div className="flex items-center gap-3"><Sun className="w-4 h-4 text-amber-500" /> Light Mode</div>
            </button>
            
            <button 
              className="w-full flex items-center justify-between px-3 py-2 text-sm rounded-lg hover:bg-secondary transition-colors"
              onClick={() => { toggleTheme('dark'); setProfileMenuOpen(false); }}
            >
              <div className="flex items-center gap-3"><Moon className="w-4 h-4 text-indigo-400" /> Dark Mode</div>
            </button>

            <div className="h-px bg-border my-2 mx-2" />

            <button 
              className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-500 hover:text-red-600 hover:bg-red-500/10 rounded-lg transition-colors"
              onClick={() => setProfileMenuOpen(false)}
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}

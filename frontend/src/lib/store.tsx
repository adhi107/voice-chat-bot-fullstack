import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AppState {
  isSidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  activePath: string;
  setActivePath: (path: string) => void;
  isCallActive: boolean;
  setCallActive: (active: boolean) => void;
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      isSidebarOpen: true,
      setSidebarOpen: (open) => set({ isSidebarOpen: open }),
      activePath: '/',
      setActivePath: (path) => set({ activePath: path }),
      isCallActive: false,
      setCallActive: (active) => set({ isCallActive: active }),
      theme: 'dark',
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'a-theme-storage',
    }
  )
);

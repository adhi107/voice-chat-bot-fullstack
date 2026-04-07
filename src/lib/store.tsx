import { create } from 'zustand';

interface AppState {
  isSidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  activePath: string;
  setActivePath: (path: string) => void;
  isCallActive: boolean;
  setCallActive: (active: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  isSidebarOpen: true,
  setSidebarOpen: (open) => set({ isSidebarOpen: open }),
  activePath: '/',
  setActivePath: (path) => set({ activePath: path }),
  isCallActive: false,
  setCallActive: (active) => set({ isCallActive: active }),
}));

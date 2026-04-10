import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem('hch_user') || 'null'),
  token: localStorage.getItem('hch_token') || null,
  role: localStorage.getItem('hch_role') || null,

  login: (user, token, role) => {
    localStorage.setItem('hch_token', token);
    localStorage.setItem('hch_user', JSON.stringify(user));
    localStorage.setItem('hch_role', role);
    set({ user, token, role });
  },

  logout: () => {
    localStorage.removeItem('hch_token');
    localStorage.removeItem('hch_user');
    localStorage.removeItem('hch_role');
    set({ user: null, token: null, role: null });
  },
}));

export const useUIStore = create((set) => ({
  sidebarOpen: true,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  activeModal: null,
  openModal: (name) => set({ activeModal: name }),
  closeModal: () => set({ activeModal: null }),
}));

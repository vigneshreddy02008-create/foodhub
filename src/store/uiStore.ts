import { create } from 'zustand';

interface UIState {
  isDarkMode: boolean;
  isMobileMenuOpen: boolean;
  isSearchOpen: boolean;
  activeModal: string | null;
  toggleDarkMode: () => void;
  setDarkMode: (dark: boolean) => void;
  toggleMobileMenu: () => void;
  setMobileMenuOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setActiveModal: (modal: string | null) => void;
}

export const useUIStore = create<UIState>((set) => ({
  isDarkMode: false,
  isMobileMenuOpen: false,
  isSearchOpen: false,
  activeModal: null,

  toggleDarkMode: () =>
    set((state) => {
      const newDark = !state.isDarkMode;
      if (typeof window !== 'undefined') {
        document.documentElement.classList.toggle('dark', newDark);
        localStorage.setItem('theme', newDark ? 'dark' : 'light');
      }
      return { isDarkMode: newDark };
    }),

  setDarkMode: (dark) => {
    if (typeof window !== 'undefined') {
      document.documentElement.classList.toggle('dark', dark);
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    }
    set({ isDarkMode: dark });
  },

  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
  setSearchOpen: (open) => set({ isSearchOpen: open }),
  setActiveModal: (modal) => set({ activeModal: modal }),
}));

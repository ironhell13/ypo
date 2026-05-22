import { create } from 'zustand';
import { supabase } from '@/lib/supabaseClient';

export interface ModalInput {
  id: string;
  name: string;
  amount: number;
  date: string;
}

export interface Donation {
  id: string;
  name: string;
  amount: number;
  date: string;
  source: 'modal' | 'langsung';
}

interface DonationState {
  modals: ModalInput[];
  donations: Donation[];
  isDarkMode: boolean;
  isLoading: boolean;
  fetchData: () => Promise<void>;
  addModal: (modal: Omit<ModalInput, 'id'>) => Promise<void>;
  addDonation: (donation: Omit<Donation, 'id' | 'source'>) => Promise<void>;
  deleteDonation: (id: string) => Promise<void>;
  deleteModal: (id: string) => Promise<void>;
  editModal: (id: string, updatedModal: Partial<Omit<ModalInput, 'id'>>) => Promise<void>;
  toggleDarkMode: () => void;
  setDarkMode: (isDark: boolean) => void;
  importData: (data: { modals: ModalInput[]; donations: Donation[] }) => Promise<void>;
}

export const useDonationStore = create<DonationState>()(
  (set, get) => ({
    modals: [],
    donations: [],
    isDarkMode: false,
    isLoading: true,

    fetchData: async () => {
      set({ isLoading: true });
      const [modalsRes, donationsRes] = await Promise.all([
        supabase.from('modals').select('*').order('date', { ascending: false }),
        supabase.from('donations').select('*').order('date', { ascending: false })
      ]);
      
      set({ 
        modals: modalsRes.data || [], 
        donations: donationsRes.data || [],
        isLoading: false
      });
    },

    addModal: async (modalInput) => {
      const { data, error } = await supabase.from('modals').insert([modalInput]).select().single();
      if (!error && data) {
        set((state) => ({ modals: [data, ...state.modals] }));
      } else if (error) {
        console.error(error);
      }
    },

    addDonation: async (donationInput) => {
      const state = get();
      
      // Calculate Sisa Modal
      const totalModal = state.modals.reduce((sum, m) => sum + m.amount, 0);
      const totalDonasiDariModal = state.donations
        .filter((d) => d.source === 'modal')
        .reduce((sum, d) => sum + d.amount, 0);
      
      const sisaModal = totalModal - totalDonasiDariModal;
      
      // Determine source
      const source: 'modal' | 'langsung' = sisaModal > 0 ? 'modal' : 'langsung';

      const { data, error } = await supabase.from('donations').insert([{ ...donationInput, source }]).select().single();
      
      if (!error && data) {
        set((state) => ({ donations: [data, ...state.donations] }));
      } else if (error) {
        console.error(error);
      }
    },

    deleteDonation: async (id) => {
      const { error } = await supabase.from('donations').delete().eq('id', id);
      if (!error) {
        set((state) => ({
          donations: state.donations.filter((d) => d.id !== id),
        }));
      }
    },

    deleteModal: async (id) => {
      const { error } = await supabase.from('modals').delete().eq('id', id);
      if (!error) {
        set((state) => ({
          modals: state.modals.filter((m) => m.id !== id),
        }));
      }
    },

    editModal: async (id, updatedModal) => {
      const { data, error } = await supabase.from('modals').update(updatedModal).eq('id', id).select().single();
      if (!error && data) {
        set((state) => ({
          modals: state.modals.map((m) => 
            m.id === id ? data : m
          ),
        }));
      }
    },

    setDarkMode: (isDark) => {
      set({ isDarkMode: isDark });
    },

    toggleDarkMode: () => {
      set((state) => {
        const newDarkMode = !state.isDarkMode;
        if (typeof window !== 'undefined') {
          if (newDarkMode) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
          } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
          }
        }
        return { isDarkMode: newDarkMode };
      });
    },

    importData: async (data) => {
      set({ isLoading: true });
      if (data.modals && data.modals.length > 0) {
        const modalsToInsert = data.modals.map(({ id, ...rest }) => rest);
        await supabase.from('modals').insert(modalsToInsert);
      }
      if (data.donations && data.donations.length > 0) {
        const donationsToInsert = data.donations.map(({ id, ...rest }) => rest);
        await supabase.from('donations').insert(donationsToInsert);
      }
      await get().fetchData();
    },
  })
);

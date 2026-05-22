import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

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
  addModal: (modal: Omit<ModalInput, 'id'>) => void;
  addDonation: (donation: Omit<Donation, 'id' | 'source'>) => void;
  deleteDonation: (id: string) => void;
  deleteModal: (id: string) => void;
  editModal: (id: string, updatedModal: Partial<Omit<ModalInput, 'id'>>) => void;
  toggleDarkMode: () => void;
  importData: (data: { modals: ModalInput[]; donations: Donation[] }) => void;
}

export const useDonationStore = create<DonationState>()(
  persist(
    (set, get) => ({
      modals: [],
      donations: [],
      isDarkMode: false,

      addModal: (modalInput) => {
        const newModal: ModalInput = {
          ...modalInput,
          id: crypto.randomUUID(),
        };
        set((state) => ({ modals: [...state.modals, newModal] }));
      },

      addDonation: (donationInput) => {
        const state = get();
        
        // Calculate Sisa Modal
        const totalModal = state.modals.reduce((sum, m) => sum + m.amount, 0);
        const totalDonasiDariModal = state.donations
          .filter((d) => d.source === 'modal')
          .reduce((sum, d) => sum + d.amount, 0);
        
        const sisaModal = totalModal - totalDonasiDariModal;
        
        // Determine source
        const source: 'modal' | 'langsung' = sisaModal > 0 ? 'modal' : 'langsung';

        const newDonation: Donation = {
          ...donationInput,
          id: crypto.randomUUID(),
          source,
        };

        set((state) => ({ donations: [...state.donations, newDonation] }));
      },

      deleteDonation: (id) => {
        set((state) => ({
          donations: state.donations.filter((d) => d.id !== id),
        }));
      },

      deleteModal: (id) => {
        set((state) => ({
          modals: state.modals.filter((m) => m.id !== id),
        }));
      },

      editModal: (id, updatedModal) => {
        set((state) => ({
          modals: state.modals.map((m) => 
            m.id === id ? { ...m, ...updatedModal } : m
          ),
        }));
      },

      toggleDarkMode: () => {
        set((state) => ({ isDarkMode: !state.isDarkMode }));
      },

      importData: (data) => {
        set({ modals: data.modals || [], donations: data.donations || [] });
      },
    }),
    {
      name: 'ypo-donation-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

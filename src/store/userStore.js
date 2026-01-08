import { create } from 'zustand';

export const useUserStore = create(() => ({
  userId: null,
  language: 'EN',
  location: null,
  serviceType: null, // SALON | BEAUTY
}));

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getLanguageOrDefault } from "@/data/languages";
import { Language } from "@/types/learning";

export interface LanguageState {
  selectedLanguageId: string | null;
  selectedLanguage: Language | null;
  hasHydrated: boolean;
  setSelectedLanguage: (languageId: string) => void;
  clearLanguage: () => Promise<void>;
  setHasHydrated: (status: boolean) => void;
}

/**
 * SSR-safe storage adapter for Zustand.
 * Prevents "ReferenceError: window is not defined" when rendering with Expo Router on Node.js server.
 */
export const safeAsyncStorage = {
  getItem: async (name: string): Promise<string | null> => {
    if (typeof window === "undefined") {
      return null;
    }
    return AsyncStorage.getItem(name);
  },
  setItem: async (name: string, value: string): Promise<void> => {
    if (typeof window === "undefined") {
      return;
    }
    await AsyncStorage.setItem(name, value);
  },
  removeItem: async (name: string): Promise<void> => {
    if (typeof window === "undefined") {
      return;
    }
    await AsyncStorage.removeItem(name);
  },
  clear: async (): Promise<void> => {
    if (typeof window === "undefined") {
      return;
    }
    await AsyncStorage.clear();
  },
};

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      selectedLanguageId: null,
      selectedLanguage: null,
      hasHydrated: false,
      setHasHydrated: (status: boolean) => set({ hasHydrated: status }),
      setSelectedLanguage: (languageId: string) => {
        const lang = getLanguageOrDefault(languageId);
        set({
          selectedLanguageId: lang.id,
          selectedLanguage: lang,
        });
      },
      clearLanguage: async () => {
        set({
          selectedLanguageId: null,
          selectedLanguage: null,
        });
        try {
          await safeAsyncStorage.clear();
        } catch (error) {
          console.error("Failed to clear AsyncStorage:", error);
        }
      },
    }),
    {
      name: "language-storage",
      storage: createJSONStorage(() => safeAsyncStorage),
      partialize: (state) => ({
        selectedLanguageId: state.selectedLanguageId,
      }),
      onRehydrateStorage: () => (hydratedState) => {
        if (hydratedState?.selectedLanguageId) {
          useLanguageStore.setState({
            selectedLanguage: getLanguageOrDefault(
              hydratedState.selectedLanguageId
            ),
            hasHydrated: true,
          });
        } else {
          useLanguageStore.setState({
            hasHydrated: true,
          });
        }
      },
    }
  )
);

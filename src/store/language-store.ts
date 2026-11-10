import { create } from "zustand";
import {
  DEFAULT_LANGUAGE_ID,
  getLanguageOrDefault,
} from "@/data/languages";
import { Language } from "@/types/learning";

interface LanguageState {
  selectedLanguageId: string;
  selectedLanguage: Language;
  setSelectedLanguage: (languageId: string) => void;
}

export const useLanguageStore = create<LanguageState>((set) => ({
  selectedLanguageId: DEFAULT_LANGUAGE_ID,
  selectedLanguage: getLanguageOrDefault(DEFAULT_LANGUAGE_ID),
  setSelectedLanguage: (languageId: string) => {
    const lang = getLanguageOrDefault(languageId);
    set({
      selectedLanguageId: lang.id,
      selectedLanguage: lang,
    });
  },
}));

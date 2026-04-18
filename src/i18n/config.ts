import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en.json';
import cs from './locales/cs.json';
import vi from './locales/vi.json';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      cs: { translation: cs },
      vi: { translation: vi }
    },
    lng: 'vi', // Default language is Vietnamese
    fallbackLng: 'cs',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'fr',
    resources: {
      en: {
        translation: {
          'nav.home': 'Home',
          'nav.offers': 'Offers',
          'nav.solutions': 'Solutions',
          'nav.audit': 'Audit',
          'nav.formation': 'Training',
          'nav.contact': 'Contact Us',
          'theme.light': 'Light Mode',
          'theme.dark': 'Dark Mode',
        }
      },
      fr: {
        translation: {
          'nav.home': 'Accueil',
          'nav.offers': 'Offres',
          'nav.solutions': 'Solutions',
          'nav.audit': 'Audit',
          'nav.formation': 'Formation',
          'nav.contact': 'Contactez-nous',
          'theme.light': 'Mode Clair',
          'theme.dark': 'Mode Sombre',
        }
      }
    },
    interpolation: {
      escapeValue: false,
    }
  });

export default i18n;

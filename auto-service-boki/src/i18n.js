import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import mne from './translations/mne.json?raw';
import en from './translations/en.json?raw';
import rus from './translations/rus.json?raw';
import alb from './translations/alb.json?raw';

const parsedMe = JSON.parse(mne);
const parsedEn = JSON.parse(en);
const parsedRu = JSON.parse(rus);
const parsedAlb = JSON.parse(alb);
// const parsedSq = JSON.parse(sq);

i18n
  .use(initReactI18next)
  .init({
    resources: {
      mne: { translation: parsedMe },
      en: { translation: parsedEn },
      rus: { translation: parsedRu },
      alb:{ translation: parsedAlb}
      // sq: { translation: parsedSq },
    },
    lng: 'mne',
    fallbackLng: 'mne',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
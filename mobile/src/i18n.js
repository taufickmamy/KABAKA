import React, { createContext, useContext, useMemo, useState } from 'react';

const messages = {
  fr: {
    homeEyebrow: 'KABAKA • VOTRE MAISON, VOTRE RYTHME', hello: 'Bonjour, Aina 👋', homeSubtitle: 'On prend soin des repas de la semaine ?', thisWeek: 'CETTE SEMAINE', easyMeals: 'De bons repas,\nsans le stress.', organized: 'Votre organisation est déjà bien lancée.', seePlanning: 'Voir mon planning  →', overview: 'En un coup d’œil', planned: 'repas planifiés', shoppingToDo: 'courses à prévoir', todayMenu: 'Au menu aujourd’hui', all: 'Tout voir', filterAll: 'Tout', lunch: 'DÉJEUNER · 30 MIN', rice: 'Riz coco & légumes du soleil', easyForFour: 'Facile · Pour 4 personnes', tip: 'Petit conseil', tipText: 'Préparez le riz en avance pour gagner du temps ce soir.',
    organization: 'ORGANISATION', planning: 'Mon planning', planningSubtitle: 'Une semaine sereine commence ici.', june: 'JUIN 2025', monday: 'Lundi 12', add: '＋ Ajouter', lunchTitle: 'Déjeuner', riceVeg: 'Riz coco & légumes', dinner: 'Dîner', soup: 'Soupe de patate douce', thisWeekProgress: 'Votre semaine prend forme', plannedFour: '4 repas sur 7 sont planifiés',
    inspiration: 'INSPIRATION GOURMANDE', recipes: 'Mes recettes', recipesSubtitle: 'Des idées simples à partager en famille.', search: 'Un ingrédient, une envie…', quick: 'Rapide', vegetarian: 'Végétarien', favorites: 'Favoris', cookSoon: 'À cuisiner bientôt', recipesCount: '12 recettes', chicken: 'Poulet mijoté aux épices', chickenTag: 'PLAT FAMILIAL', salad: 'Salade fraîche avocat & maïs', saladTag: 'LÉGER & FRAIS', pancakes: 'Pancakes moelleux à la banane', breakfast: 'PETIT-DÉJEUNER', veryEasy: 'Très facile',
    shoppingEyebrow: 'ON N’OUBLIE RIEN', shopping: 'Mes courses', shoppingSubtitle: 'La liste de la famille, toujours à portée.', weekArticles: 'CETTE SEMAINE', articlesToBuy: '8 articles à prendre', list: 'Votre liste', fruits: 'FRUITS & LÉGUMES', grocery: 'ÉPICERIE', tomatoes: 'Tomates', avocados: 'Avocats', onions: 'Oignons rouges', riceBasmati: 'Riz basmati', coconutMilk: 'Lait de coco', pieces: 'pièces', boxes: 'boîtes', shoppingNote: 'Cette liste est préparée à partir de vos repas planifiés.',
    profileEyebrow: 'VOTRE ESPACE', profile: 'Mon profil', profileSubtitle: 'Les petits détails qui vous ressemblent.', family: 'Ma famille', members: '4 membres', preferences: 'Préférences', foodPreferences: 'Préférences alimentaires', noAllergens: 'Aucun allergène ajouté', notifications: 'Notifications', reminders: 'Rappels des repas', help: 'Aide & support', question: 'Une question ?', yourTribe: 'VOTRE TRIBU', familyName: 'La famille Rakoto', edit: 'Modifier', language: 'Langue', languageHint: 'Choisissez la langue de l’application', french: 'Français', malagasy: 'Malagasy', version: 'KABAKA  ·  VERSION 1.0.0',
    tabHome: 'Accueil', tabPlanning: 'Planning', tabRecipes: 'Recettes', tabShopping: 'Courses', tabProfile: 'Profil',
  },
  mg: {
    homeEyebrow: 'KABAKA • NY TOKANTRANONAO, NY FANDAMINANAO', hello: 'Manahoana, Aina 👋', homeSubtitle: 'Andao halamina ny sakafon’ny herinandro?', thisWeek: 'ITÝ HERINANDRO ITÝ', easyMeals: 'Sakafo matsiro,\ntsy misy tebiteby.', organized: 'Efa mandeha tsara ny fandaminanao.', seePlanning: 'Hijery ny fandaharam-pisakafoana  →', overview: 'Topimaso', planned: 'sakafo voalamina', shoppingToDo: 'entana hovidiana', todayMenu: 'Sakafo anio', all: 'Hijery azy rehetra', filterAll: 'Rehetra', lunch: 'ATOANDRO · 30 MIN', rice: 'Vary amin’ny ronono voanio sy legioma', easyForFour: 'Mora · Olona 4', tip: 'Torohevitra kely', tipText: 'Andrahoina mialoha ny vary mba hitsitsiana fotoana anio hariva.',
    organization: 'FANDAMINANA', planning: 'Fandaharam-pisakafoana', planningSubtitle: 'Manomboka eto ny herinandro milamina.', june: 'JONA 2025', monday: 'Alatsinainy 12', add: '＋ Hanampy', lunchTitle: 'Sakafo atoandro', riceVeg: 'Vary voanio sy legioma', dinner: 'Sakafo hariva', soup: 'Lasopy vomanga', thisWeekProgress: 'Miroso tsara ny herinandronao', plannedFour: 'Sakafo 4 amin’ny 7 no voalamina',
    inspiration: 'HEVITRA MAHAFINARITRA', recipes: 'Sakafo azo andrahoina', recipesSubtitle: 'Hevitra tsotra iarahana amin’ny fianakaviana.', search: 'Akora iray, faniriana iray…', quick: 'Haingana', vegetarian: 'Legioma', favorites: 'Tiana', cookSoon: 'Andramo tsy ho ela', recipesCount: 'Sakafo 12', chicken: 'Akoho ritra nasiana zava-manitra', chickenTag: 'SAKAFO IOMBONANA', salad: 'Salady zavoka sy katsaka', saladTag: 'MAIVANA', pancakes: 'Mofo fisaka akondro', breakfast: 'SAKAFO MARAINA', veryEasy: 'Mora be',
    shoppingEyebrow: 'TSY MISY ADINO', shopping: 'Entana hovidiana', shoppingSubtitle: 'Eto foana ny lisitry ny fianakaviana.', weekArticles: 'ITÝ HERINANDRO ITÝ', articlesToBuy: 'Entana 8 hovidiana', list: 'Ny lisitrao', fruits: 'VOANKAZO & ANANA', grocery: 'ENTANA FOTOTRA', tomatoes: 'Voatabia', avocados: 'Zavoka', onions: 'Tongolo mena', riceBasmati: 'Vary basmati', coconutMilk: 'Ronono voanio', pieces: 'isa', boxes: 'boaty', shoppingNote: 'Nomanina araka ny sakafo voalahatra ity lisitra ity.',
    profileEyebrow: 'NY TOERANAO', profile: 'Ny mombamomba ahy', profileSubtitle: 'Fikirana mifanaraka aminao.', family: 'Ny fianakaviako', members: 'Olona 4', preferences: 'Safidy', foodPreferences: 'Safidy momba ny sakafo', noAllergens: 'Tsy mbola misy tsy azo hanina', notifications: 'Fampandrenesana', reminders: 'Fampahatsiahivana sakafo', help: 'Fanampiana', question: 'Misy fanontaniana?', yourTribe: 'NY FIANAKAVIANAO', familyName: 'Ny fianakaviana Rakoto', edit: 'Hanova', language: 'Fiteny', languageHint: 'Safidio ny fitenin’ny rindranasa', french: 'Frantsay', malagasy: 'Malagasy', version: 'KABAKA  ·  DIKA 1.0.0',
    tabHome: 'Fandraisana', tabPlanning: 'Drafitra', tabRecipes: 'Sakafo', tabShopping: 'Entana', tabProfile: 'Mombamomba',
  },
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('fr');
  const value = useMemo(() => ({ language, setLanguage, t: (key) => messages[language][key] || key }), [language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider');
  return context;
}

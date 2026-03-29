import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'en' | 'hi' | 'es' | 'fr' | 'nl';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    welcome: 'Welcome',
    goodMorning: 'Good morning',
    goodAfternoon: 'Good afternoon',
    goodEvening: 'Good evening',
    classifier: 'Ecosystem Classifier',
    farmingAdvisor: 'Farming Advisor',
    profile: 'Profile',
    about: 'About',
    logout: 'Logout',
    login: 'Login',
    signup: 'Sign Up',
    enterText: 'Enter ecological interaction sentence',
    submit: 'Submit',
    loading: 'Loading...',
    interactionType: 'Interaction Type',
    confidence: 'Confidence',
    explanation: 'AI Explanation',
  },
  hi: {
    welcome: 'स्वागत',
    goodMorning: 'सुप्रभात',
    goodAfternoon: 'शुभ दोपहर',
    goodEvening: 'शुभ संध्या',
    classifier: 'पारिस्थितिकी वर्गीकरण',
    farmingAdvisor: 'कृषि सलाहकार',
    profile: 'प्रोफ़ाइल',
    about: 'के बारे में',
    logout: 'लॉग आउट',
    login: 'लॉग इन',
    signup: 'साइन अप',
    enterText: 'पारिस्थितिक परस्पर क्रिया वाक्य दर्ज करें',
    submit: 'जमा करें',
    loading: 'लोड हो रहा है...',
    interactionType: 'परस्पर क्रिया प्रकार',
    confidence: 'आत्मविश्वास',
    explanation: 'एआई स्पष्टीकरण',
  },
  es: {
    welcome: 'Bienvenido',
    goodMorning: 'Buenos días',
    goodAfternoon: 'Buenas tardes',
    goodEvening: 'Buenas noches',
    classifier: 'Clasificador de Ecosistema',
    farmingAdvisor: 'Asesor Agrícola',
    profile: 'Perfil',
    about: 'Acerca de',
    logout: 'Cerrar sesión',
    login: 'Iniciar sesión',
    signup: 'Registrarse',
    enterText: 'Ingrese la oración de interacción ecológica',
    submit: 'Enviar',
    loading: 'Cargando...',
    interactionType: 'Tipo de Interacción',
    confidence: 'Confianza',
    explanation: 'Explicación de IA',
  },
  fr: {
    welcome: 'Bienvenue',
    goodMorning: 'Bonjour',
    goodAfternoon: 'Bon après-midi',
    goodEvening: 'Bonsoir',
    classifier: 'Classificateur d\'écosystème',
    farmingAdvisor: 'Conseiller Agricole',
    profile: 'Profil',
    about: 'À propos',
    logout: 'Se déconnecter',
    login: 'Se connecter',
    signup: 'S\'inscrire',
    enterText: 'Entrez la phrase d\'interaction écologique',
    submit: 'Soumettre',
    loading: 'Chargement...',
    interactionType: 'Type d\'Interaction',
    confidence: 'Confiance',
    explanation: 'Explication IA',
  },
  nl: {
    welcome: 'Welkom',
    goodMorning: 'Goedemorgen',
    goodAfternoon: 'Goedemiddag',
    goodEvening: 'Goedenavond',
    classifier: 'Ecosysteem Classificatie',
    farmingAdvisor: 'Landbouw Adviseur',
    profile: 'Profiel',
    about: 'Over',
    logout: 'Uitloggen',
    login: 'Inloggen',
    signup: 'Aanmelden',
    enterText: 'Voer ecologische interactiezin in',
    submit: 'Indienen',
    loading: 'Laden...',
    interactionType: 'Interactietype',
    confidence: 'Vertrouwen',
    explanation: 'AI Uitleg',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const stored = localStorage.getItem('language') as Language;
    if (stored && translations[stored]) {
      setLanguageState(stored);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

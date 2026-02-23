import {I18n} from 'i18n-js';
import {getLocales} from 'react-native-localize';

const translations = {
  en: {
    welcome: 'Welcome to S Raithara Bandu',
    login: 'Login',
    register: 'Register',
    email: 'Email',
    password: 'Password',
    phone: 'Phone Number',
    fullName: 'Full Name',
    farmer: 'Farmer',
    serviceProvider: 'Service Provider',
    marketplace: 'Marketplace',
    services: 'Services',
    tools: 'Tools',
    profile: 'Profile',
    home: 'Home',
    postListing: 'Post Listing',
    nearbyServices: 'Nearby Services',
    expenseTracker: 'Expense Tracker',
    calculator: 'Calculator',
    logout: 'Logout',
    settings: 'Settings',
    language: 'Language',
  },
  kn: {
    welcome: 'ಎಸ್ ರೈತರ ಬಂಧುಗೆ ಸ್ವಾಗತ',
    login: 'ಲಾಗಿನ್',
    register: 'ನೋಂದಣಿ',
    email: 'ಇಮೇಲ್',
    password: 'ಪಾಸ್‌ವರ್ಡ್',
    phone: 'ದೂರವಾಣಿ ಸಂಖ್ಯೆ',
    fullName: 'ಪೂರ್ಣ ಹೆಸರು',
    farmer: 'ರೈತ',
    serviceProvider: 'ಸೇವೆ ಒದಗಿಸುವವರು',
    marketplace: 'ಮಾರುಕಟ್ಟೆ',
    services: 'ಸೇವೆಗಳು',
    tools: 'ಉಪಕರಣಗಳು',
    profile: 'ಪ್ರೊಫೈಲ್',
    home: 'ಮುಖಪುಟ',
    postListing: 'ಪಟ್ಟಿ ಪೋಸ್ಟ್ ಮಾಡಿ',
    nearbyServices: 'ಹತ್ತಿರದ ಸೇವೆಗಳು',
    expenseTracker: 'ಖರ್ಚು ಟ್ರ್ಯಾಕರ್',
    calculator: 'ಕ್ಯಾಲ್ಕುಲೇಟರ್',
    logout: 'ಲಾಗ್ಔಟ್',
    settings: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    language: 'ಭಾಷೆ',
  },
};

const deviceLanguage = getLocales()[0]?.languageCode || 'en';

const i18n = new I18n(translations);
i18n.locale = deviceLanguage;
i18n.enableFallback = true;

export default i18n;

// Application Constants

export const APP_NAME = 'Anniversaires Église';
export const APP_VERSION = '1.0.0';

// Birthday Categories
export const CATEGORIES = ['Jeunes', 'Pasteurs', 'Membres', 'Enfants', 'Autres'] as const;

// Notification Settings
export const DEFAULT_NOTIFICATION_TIME = '09:00';
export const NOTIFICATION_TYPES = {
  DAY_OF: 'Le jour J',
  DAY_BEFORE: '1 jour avant',
  WEEK_BEFORE: '1 semaine avant'
} as const;

// Date Formats
export const DATE_FORMAT = 'dd/MM/yyyy';
export const DATE_FORMAT_LONG = 'dd MMMM yyyy';
export const TIME_FORMAT = 'HH:mm';

// Messages
export const MESSAGES = {
  // Success
  SUCCESS_LOGIN: 'Connexion réussie !',
  SUCCESS_LOGOUT: 'Déconnexion réussie',
  SUCCESS_REGISTER: 'Compte créé avec succès !',
  SUCCESS_BIRTHDAY_ADDED: 'Anniversaire ajouté',
  SUCCESS_BIRTHDAY_UPDATED: 'Anniversaire modifié',
  SUCCESS_BIRTHDAY_DELETED: 'Anniversaire supprimé',
  SUCCESS_SETTINGS_SAVED: 'Paramètres enregistrés',
  SUCCESS_NOTIFICATIONS_ENABLED: 'Notifications activées !',
  SUCCESS_EXPORT: 'Export réussi',
  SUCCESS_IMPORT: 'Import réussi',

  // Errors
  ERROR_LOGIN: 'Email ou mot de passe incorrect',
  ERROR_LOGOUT: 'Erreur lors de la déconnexion',
  ERROR_REGISTER: 'Erreur lors de la création du compte',
  ERROR_EMAIL_IN_USE: 'Cet email est déjà utilisé',
  ERROR_WEAK_PASSWORD: 'Le mot de passe doit contenir au moins 6 caractères',
  ERROR_PASSWORD_MISMATCH: 'Les mots de passe ne correspondent pas',
  ERROR_FILL_FIELDS: 'Veuillez remplir tous les champs',
  ERROR_BIRTHDAY_LOAD: 'Erreur lors du chargement',
  ERROR_BIRTHDAY_SAVE: 'Erreur lors de l\'enregistrement',
  ERROR_BIRTHDAY_DELETE: 'Erreur lors de la suppression',
  ERROR_SETTINGS_SAVE: 'Erreur lors de l\'enregistrement',
  ERROR_NOTIFICATIONS: 'Impossible d\'activer les notifications',
  ERROR_IMPORT: 'Erreur lors de l\'import',
  ERROR_IMPORT_FORMAT: 'Le fichier doit contenir un tableau d\'anniversaires',
  ERROR_IMPORT_READ: 'Erreur lors de la lecture du fichier',

  // Confirmations
  CONFIRM_DELETE: 'Êtes-vous sûr de vouloir supprimer cet anniversaire ?',

  // Info
  INFO_NO_BIRTHDAYS: 'Aucun anniversaire trouvé',
  INFO_NO_BIRTHDAYS_UPCOMING: 'Aucun anniversaire à venir',
  INFO_NO_DATA: 'Aucune donnée à afficher',
  INFO_ADD_FIRST: 'Commencez par ajouter des anniversaires à votre liste',
  INFO_LOADING: 'Chargement...',
} as const;

// UI
export const COLORS = {
  CATEGORIES: {
    Jeunes: 'bg-blue-100 text-blue-800',
    Pasteurs: 'bg-purple-100 text-purple-800',
    Membres: 'bg-green-100 text-green-800',
    Enfants: 'bg-yellow-100 text-yellow-800',
    Autres: 'bg-gray-100 text-gray-800'
  },
  CHART: ['#3B82F6', '#8B5CF6', '#10B981', '#F59E0B', '#6B7280']
} as const;

// Limits
export const LIMITS = {
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  UPCOMING_DAYS_DEFAULT: 30,
  UPCOMING_DAYS_WEEK: 7
} as const;

// Routes
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  LIST: '/list',
  ADD: '/add',
  EDIT: (id: string) => `/edit/${id}`,
  STATS: '/stats',
  SETTINGS: '/settings'
} as const;

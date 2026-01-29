import { Birthday, UserProfile } from '../types';

// Données de démonstration pour l'utilisateur
export const mockUser = {
  uid: 'demo-user-123',
  email: 'demo@example.com',
  displayName: 'Utilisateur Démo',
  photoURL: null,
  emailVerified: true
};

export const mockUserProfile: UserProfile = {
  uid: 'demo-user-123',
  email: 'demo@example.com',
  displayName: 'Utilisateur Démo',
  createdAt: new Date('2024-01-01'),
  notificationSettings: {
    enabled: true,
    dayOfBirthday: true,
    oneDayBefore: true,
    oneWeekBefore: true
  }
};

// Génération de dates pour les démonstrations
const today = new Date();
const getDateInDays = (days: number) => {
  const date = new Date(today);
  date.setDate(date.getDate() + days);
  return date;
};

// Anniversaires de démonstration
export const mockBirthdays: Birthday[] = [
  {
    id: '1',
    userId: 'demo-user-123',
    name: 'Marie Dupont',
    birthDate: getDateInDays(0), // Aujourd'hui
    category: 'Jeunes',
    photoURL: null,
    notes: 'Responsable groupe de jeunes',
    reminderDayBefore: true,
    reminderWeekBefore: false,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: '2',
    userId: 'demo-user-123',
    name: 'Jean Martin',
    birthDate: getDateInDays(1), // Demain
    category: 'Jeunes',
    photoURL: null,
    notes: 'Groupe de louange',
    reminderDayBefore: true,
    reminderWeekBefore: true,
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10')
  },
  {
    id: '3',
    userId: 'demo-user-123',
    name: 'Pasteur Pierre',
    birthDate: getDateInDays(3), // Dans 3 jours
    category: 'Pasteurs',
    photoURL: null,
    notes: 'Pasteur principal',
    reminderDayBefore: true,
    reminderWeekBefore: true,
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05')
  },
  {
    id: '4',
    userId: 'demo-user-123',
    name: 'Sophie Lefebvre',
    birthDate: getDateInDays(5), // Dans 5 jours
    category: 'Jeunes',
    photoURL: null,
    notes: 'Chorale des jeunes',
    reminderDayBefore: true,
    reminderWeekBefore: false,
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-02-01')
  },
  {
    id: '5',
    userId: 'demo-user-123',
    name: 'Thomas Bernard',
    birthDate: getDateInDays(7), // Dans 7 jours
    category: 'Jeunes',
    photoURL: null,
    notes: 'Équipe technique',
    reminderDayBefore: true,
    reminderWeekBefore: true,
    createdAt: new Date('2024-02-10'),
    updatedAt: new Date('2024-02-10')
  },
  {
    id: '6',
    userId: 'demo-user-123',
    name: 'Madame Claire',
    birthDate: getDateInDays(10), // Dans 10 jours
    category: 'Membres',
    photoURL: null,
    notes: 'Responsable des enfants',
    reminderDayBefore: true,
    reminderWeekBefore: false,
    createdAt: new Date('2024-03-01'),
    updatedAt: new Date('2024-03-01')
  },
  {
    id: '7',
    userId: 'demo-user-123',
    name: 'Lucas Petit',
    birthDate: getDateInDays(15), // Dans 15 jours
    category: 'Jeunes',
    photoURL: null,
    notes: 'Groupe de prière',
    reminderDayBefore: true,
    reminderWeekBefore: true,
    createdAt: new Date('2024-03-05'),
    updatedAt: new Date('2024-03-05')
  },
  {
    id: '8',
    userId: 'demo-user-123',
    name: 'Emma Moreau',
    birthDate: getDateInDays(20), // Dans 20 jours
    category: 'Jeunes',
    photoURL: null,
    notes: 'Groupe de danse',
    reminderDayBefore: false,
    reminderWeekBefore: false,
    createdAt: new Date('2024-03-10'),
    updatedAt: new Date('2024-03-10')
  }
];

// Stockage local pour les modifications en mode démo
let localBirthdays = [...mockBirthdays];

export const getMockBirthdays = () => {
  return [...localBirthdays];
};

export const addMockBirthday = (birthday: Omit<Birthday, 'id' | 'createdAt' | 'updatedAt'>) => {
  const newBirthday: Birthday = {
    ...birthday,
    id: `mock-${Date.now()}`,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  localBirthdays.push(newBirthday);
  return newBirthday;
};

export const updateMockBirthday = (id: string, updates: Partial<Birthday>) => {
  const index = localBirthdays.findIndex(b => b.id === id);
  if (index !== -1) {
    localBirthdays[index] = {
      ...localBirthdays[index],
      ...updates,
      updatedAt: new Date()
    };
    return localBirthdays[index];
  }
  return null;
};

export const deleteMockBirthday = (id: string) => {
  localBirthdays = localBirthdays.filter(b => b.id !== id);
};

export const resetMockData = () => {
  localBirthdays = [...mockBirthdays];
};

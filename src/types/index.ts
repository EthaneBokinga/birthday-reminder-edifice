export type BirthdayCategory = 'Jeunes' | 'Pasteurs' | 'Membres' | 'Enfants' | 'Autres';

export interface Birthday {
  id: string;
  name: string;
  birthDate: Date;
  category: BirthdayCategory;
  photoURL?: string | null;
  notes?: string;
  reminderDayBefore?: boolean;
  reminderWeekBefore?: boolean;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
}

export interface NotificationSettings {
  enabled: boolean;
  dayOfBirthday: boolean;
  oneDayBefore: boolean;
  oneWeekBefore: boolean;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  notificationSettings: NotificationSettings;
  createdAt: Date;
}
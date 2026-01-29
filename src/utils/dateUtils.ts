import { format, differenceInYears, isSameDay, addDays } from 'date-fns';
import { fr } from 'date-fns/locale';

export const formatDate = (date: Date, formatStr: string = 'dd/MM/yyyy'): string => {
  return format(date, formatStr, { locale: fr });
};

export const calculateAge = (birthDate: Date): number => {
  return differenceInYears(new Date(), birthDate);
};

export const getNextBirthday = (birthDate: Date): Date => {
  const today = new Date();
  const currentYear = today.getFullYear();
  
  let nextBirthday = new Date(
    currentYear,
    birthDate.getMonth(),
    birthDate.getDate()
  );
  
  if (nextBirthday < today) {
    nextBirthday.setFullYear(currentYear + 1);
  }
  
  return nextBirthday;
};

export const getDaysUntilBirthday = (birthDate: Date): number => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const nextBirthday = getNextBirthday(birthDate);
  nextBirthday.setHours(0, 0, 0, 0);
  
  const diffTime = nextBirthday.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return diffDays;
};

export const isBirthdayToday = (birthDate: Date): boolean => {
  const today = new Date();
  return (
    today.getDate() === birthDate.getDate() &&
    today.getMonth() === birthDate.getMonth()
  );
};

export const isBirthdayTomorrow = (birthDate: Date): boolean => {
  const tomorrow = addDays(new Date(), 1);
  return (
    tomorrow.getDate() === birthDate.getDate() &&
    tomorrow.getMonth() === birthDate.getMonth()
  );
};

export const getMonthName = (monthIndex: number): string => {
  const months = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
  ];
  return months[monthIndex];
};

export const groupBirthdaysByMonth = <T extends { birthDate: Date }>(birthdays: T[]): Record<number, T[]> => {
  return birthdays.reduce((acc, birthday) => {
    const month = birthday.birthDate.getMonth();
    if (!acc[month]) {
      acc[month] = [];
    }
    acc[month].push(birthday);
    return acc;
  }, {} as Record<number, T[]>);
};

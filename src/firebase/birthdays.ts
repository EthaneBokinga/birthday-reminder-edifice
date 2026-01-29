import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  deleteDoc,
  query,
  where,
  orderBy,
  Timestamp,
  DocumentData
} from 'firebase/firestore';
import { db, DEMO_MODE } from './config';
import { Birthday, BirthdayCategory } from '../types';
import { 
  getMockBirthdays, 
  addMockBirthday, 
  updateMockBirthday, 
  deleteMockBirthday 
} from '../utils/mockData';

const COLLECTION_NAME = 'birthdays';

// Convert Firestore document to Birthday object
const convertToBirthday = (id: string, data: DocumentData): Birthday => {
  return {
    id,
    name: data.name,
    userId: data.userId,
    birthDate: data.birthDate.toDate(),
    category: data.category,
    photoURL: data.photoURL,
    notes: data.notes,
    reminderDayBefore: data.reminderDayBefore,
    reminderWeekBefore: data.reminderWeekBefore,
    createdAt: data.createdAt.toDate(),
    updatedAt: data.updatedAt.toDate()
  };
};

// Convert Birthday object to Firestore data
const convertToFirestoreData = (birthday: Omit<Birthday, 'id'>) => {
  return {
    name: birthday.name,
    userId: birthday.userId,
    birthDate: Timestamp.fromDate(birthday.birthDate),
    category: birthday.category,
    photoURL: birthday.photoURL || null,
    notes: birthday.notes || null,
    reminderDayBefore: birthday.reminderDayBefore ?? true,
    reminderWeekBefore: birthday.reminderWeekBefore ?? false,
    createdAt: Timestamp.fromDate(birthday.createdAt),
    updatedAt: Timestamp.fromDate(birthday.updatedAt)
  };
};

export const addBirthday = async (birthday: Omit<Birthday, 'id'>): Promise<string> => {
  if (DEMO_MODE) {
    const newBirthday = addMockBirthday(birthday);
    return newBirthday.id;
  }
  
  const docRef = doc(collection(db, COLLECTION_NAME));
  await setDoc(docRef, convertToFirestoreData(birthday));
  return docRef.id;
};

export const updateBirthday = async (id: string, birthday: Partial<Birthday>) => {
  if (DEMO_MODE) {
    updateMockBirthday(id, birthday);
    return;
  }
  
  const docRef = doc(db, COLLECTION_NAME, id);
  const updateData: any = {
    ...birthday,
    updatedAt: Timestamp.fromDate(new Date())
  };
  
  if (birthday.birthDate) {
    updateData.birthDate = Timestamp.fromDate(birthday.birthDate);
  }
  
  await setDoc(docRef, updateData, { merge: true });
};

export const deleteBirthday = async (id: string) => {
  if (DEMO_MODE) {
    deleteMockBirthday(id);
    return;
  }
  
  const docRef = doc(db, COLLECTION_NAME, id);
  await deleteDoc(docRef);
};

export const getBirthday = async (id: string): Promise<Birthday | null> => {
  if (DEMO_MODE) {
    const birthdays = getMockBirthdays();
    return birthdays.find(b => b.id === id) || null;
  }
  
  const docRef = doc(db, COLLECTION_NAME, id);
  const docSnap = await getDoc(docRef);
  
  if (docSnap.exists()) {
    return convertToBirthday(docSnap.id, docSnap.data());
  }
  
  return null;
};

export const getUserBirthdays = async (userId: string): Promise<Birthday[]> => {
  if (DEMO_MODE) {
    return getMockBirthdays();
  }
  
  const q = query(
    collection(db, COLLECTION_NAME),
    where('userId', '==', userId),
    orderBy('birthDate', 'asc')
  );
  
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => convertToBirthday(doc.id, doc.data()));
};

export const getBirthdaysByCategory = async (
  userId: string,
  category: BirthdayCategory
): Promise<Birthday[]> => {
  if (DEMO_MODE) {
    return getMockBirthdays().filter(b => b.category === category);
  }
  
  const q = query(
    collection(db, COLLECTION_NAME),
    where('userId', '==', userId),
    where('category', '==', category),
    orderBy('birthDate', 'asc')
  );
  
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => convertToBirthday(doc.id, doc.data()));
};

// Get birthdays for current month
export const getMonthBirthdays = async (userId: string, month: number, year: number): Promise<Birthday[]> => {
  const allBirthdays = await getUserBirthdays(userId);
  
  return allBirthdays.filter(birthday => {
    const birthMonth = birthday.birthDate.getMonth();
    return birthMonth === month;
  });
};

// Get upcoming birthdays (next N days)
export const getUpcomingBirthdays = async (userId: string, days: number = 7): Promise<Birthday[]> => {
  const allBirthdays = await getUserBirthdays(userId);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const currentYear = today.getFullYear();
  
  return allBirthdays
    .map(birthday => {
      // Calculate next occurrence
      const nextBirthday = new Date(
        currentYear,
        birthday.birthDate.getMonth(),
        birthday.birthDate.getDate()
      );
      
      // If birthday already passed this year, use next year
      if (nextBirthday < today) {
        nextBirthday.setFullYear(currentYear + 1);
      }
      
      const daysUntil = Math.floor((nextBirthday.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      
      return { ...birthday, nextBirthday, daysUntil };
    })
    .filter(b => b.daysUntil <= days)
    .sort((a, b) => a.daysUntil - b.daysUntil);
};
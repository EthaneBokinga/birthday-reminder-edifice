import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { storage, DEMO_MODE } from './config';

export const uploadBirthdayPhoto = async (
  userId: string,
  birthdayId: string,
  file: File
): Promise<string> => {
  // En mode démo, retourner une URL de données base64
  if (DEMO_MODE) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        resolve(reader.result as string);
      };
      reader.readAsDataURL(file);
    });
  }
  
  const fileExtension = file.name.split('.').pop();
  const fileName = `${birthdayId}.${fileExtension}`;
  const storageRef = ref(storage, `birthdays/${userId}/${fileName}`);
  
  await uploadBytes(storageRef, file);
  const downloadURL = await getDownloadURL(storageRef);
  
  return downloadURL;
};

export const deleteBirthdayPhoto = async (photoUrl: string) => {
  if (DEMO_MODE) {
    // En mode démo, ne rien faire
    return;
  }
  
  try {
    const photoRef = ref(storage, photoUrl);
    await deleteObject(photoRef);
  } catch (error) {
    console.error('Error deleting photo:', error);
  }
};

export const uploadProfilePhoto = async (userId: string, file: File): Promise<string> => {
  // En mode démo, retourner une URL de données base64
  if (DEMO_MODE) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        resolve(reader.result as string);
      };
      reader.readAsDataURL(file);
    });
  }
  
  const fileExtension = file.name.split('.').pop();
  const fileName = `profile.${fileExtension}`;
  const storageRef = ref(storage, `users/${userId}/${fileName}`);
  
  await uploadBytes(storageRef, file);
  const downloadURL = await getDownloadURL(storageRef);
  
  return downloadURL;
};
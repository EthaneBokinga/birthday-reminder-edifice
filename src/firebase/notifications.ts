import { getToken, onMessage } from 'firebase/messaging';
import { messaging } from './config';
import { doc, setDoc } from 'firebase/firestore';
import { db } from './config';

// 🔧 VAPID Key - À obtenir depuis Firebase Console
// Firebase Console > Project Settings > Cloud Messaging > Web Push certificates
const VAPID_KEY = "YOUR_VAPID_KEY_HERE";

export const requestNotificationPermission = async (userId: string): Promise<string | null> => {
  try {
    if (!messaging) {
      console.warn('Messaging not supported');
      return null;
    }

    const permission = await Notification.requestPermission();
    
    if (permission === 'granted') {
      const token = await getToken(messaging, { vapidKey: VAPID_KEY });
      
      // Save token to Firestore
      await setDoc(doc(db, 'fcmTokens', userId), {
        token,
        updatedAt: new Date()
      });
      
      return token;
    }
    
    return null;
  } catch (error) {
    console.error('Error getting notification permission:', error);
    return null;
  }
};

export const setupNotificationListener = (callback: (payload: any) => void) => {
  if (!messaging) return;
  
  onMessage(messaging, (payload) => {
    console.log('Message received:', payload);
    callback(payload);
  });
};

// Local notification (fallback for browsers that don't support FCM)
export const showLocalNotification = (title: string, options?: NotificationOptions) => {
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification(title, options);
  }
};

// Check if notifications are supported
export const isNotificationSupported = (): boolean => {
  return 'Notification' in window;
};

// Check notification permission status
export const getNotificationPermissionStatus = (): NotificationPermission => {
  if (!isNotificationSupported()) return 'denied';
  return Notification.permission;
};

import { useEffect } from 'react';
import { RouterProvider } from 'react-router';
import { AuthProvider } from './contexts/AuthContext';
import { router } from './routes';
import { Toaster } from 'sonner@2.0.3';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, DEMO_MODE } from './firebase/config';

function App() {
  useEffect(() => {
    // En mode démo, ne pas enregistrer les service workers
    if (DEMO_MODE) {
      console.log('🎯 Mode Démonstration activé');
      return;
    }

    // Register service worker for PWA
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/service-worker.js')
        .then((registration) => {
          console.log('Service Worker registered:', registration);
        })
        .catch((error) => {
          console.error('Service Worker registration failed:', error);
        });

      // Register Firebase messaging service worker
      navigator.serviceWorker
        .register('/firebase-messaging-sw.js')
        .then((registration) => {
          console.log('Firebase Messaging SW registered:', registration);
        })
        .catch((error) => {
          console.error('Firebase Messaging SW registration failed:', error);
        });
    }

    // Track auth state for route protection
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      (window as any).currentUser = user;
    });

    return () => unsubscribe();
  }, []);

  return (
    <AuthProvider>
      <RouterProvider router={router} />
      <Toaster position="top-center" richColors />
    </AuthProvider>
  );
}

export default App;
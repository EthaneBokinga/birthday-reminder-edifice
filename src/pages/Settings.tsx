import React, { useState, useRef } from 'react';
import { Layout } from '../components/Layout';
import { useAuth } from '../contexts/AuthContext';
import { updateUserProfile } from '../firebase/auth';
import { requestNotificationPermission, getNotificationPermissionStatus, isNotificationSupported } from '../firebase/notifications';
import { importBirthdays } from '../utils/exportImport';
import { addBirthday } from '../firebase/birthdays';
import { DEMO_MODE } from '../firebase/config';
import { Bell, Upload, Save, Loader2, Check, X, Info } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export const Settings: React.FC = () => {
  const { user, userProfile } = useAuth();
  const [loading, setLoading] = useState(false);
  const [importing, setImporting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [notificationSettings, setNotificationSettings] = useState({
    enabled: userProfile?.notificationSettings.enabled ?? true,
    dayOfBirthday: userProfile?.notificationSettings.dayOfBirthday ?? true,
    oneDayBefore: userProfile?.notificationSettings.oneDayBefore ?? true,
    oneWeekBefore: userProfile?.notificationSettings.oneWeekBefore ?? false
  });

  const notificationStatus = DEMO_MODE ? 'denied' : getNotificationPermissionStatus();
  const notificationSupported = DEMO_MODE ? false : isNotificationSupported();

  const handleRequestNotificationPermission = async () => {
    if (DEMO_MODE) {
      toast.info('Mode démo : les notifications ne sont pas disponibles');
      return;
    }
    
    if (!user) return;

    try {
      const token = await requestNotificationPermission(user.uid);
      if (token) {
        toast.success('Notifications activées !');
        setNotificationSettings({ ...notificationSettings, enabled: true });
      } else {
        toast.error('Impossible d\'activer les notifications');
      }
    } catch (error) {
      console.error('Error requesting notification permission:', error);
      toast.error('Erreur lors de l\'activation des notifications');
    }
  };

  const handleSaveSettings = async () => {
    if (DEMO_MODE) {
      toast.success('Paramètres enregistrés (mode démo)');
      return;
    }
    
    if (!user) return;

    setLoading(true);
    try {
      await updateUserProfile(user.uid, {
        notificationSettings
      });
      toast.success('Paramètres enregistrés');
    } catch (error) {
      console.error('Error saving settings:', error);
      toast.error('Erreur lors de l\'enregistrement');
    } finally {
      setLoading(false);
    }
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    setImporting(true);
    try {
      const birthdays = await importBirthdays(file);
      
      // Add each birthday
      let successCount = 0;
      for (const birthday of birthdays) {
        try {
          await addBirthday({
            ...birthday,
            userId: user.uid,
            createdAt: new Date(),
            updatedAt: new Date()
          } as any);
          successCount++;
        } catch (error) {
          console.error('Error adding birthday:', error);
        }
      }
      
      toast.success(`${successCount} anniversaire(s) importé(s)`);
      
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error: any) {
      console.error('Error importing:', error);
      toast.error(error.message || 'Erreur lors de l\'import');
    } finally {
      setImporting(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto space-y-6">
        <h2 className="text-2xl font-bold text-gray-900">Réglages</h2>

        {/* Demo Mode Info */}
        {DEMO_MODE && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-blue-900 mb-1">Mode Démonstration</p>
                <p className="text-blue-700">
                  Les notifications ne sont pas disponibles en mode démo. 
                  Configurez Firebase pour activer cette fonctionnalité.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Notifications */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3 mb-4">
            <Bell className="w-6 h-6 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">Notifications</h3>
          </div>

          {!notificationSupported ? (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-sm text-yellow-800">
                Les notifications ne sont pas supportées par votre navigateur.
              </p>
            </div>
          ) : notificationStatus === 'denied' ? (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-sm text-red-800 mb-2">
                Les notifications sont bloquées. Veuillez autoriser les notifications dans les paramètres de votre navigateur.
              </p>
            </div>
          ) : notificationStatus === 'default' ? (
            <div className="space-y-4">
              <p className="text-sm text-gray-600">
                Recevez des rappels pour ne jamais oublier un anniversaire.
              </p>
              <button
                onClick={handleRequestNotificationPermission}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <Bell className="w-5 h-5" />
                Activer les notifications
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <span className="text-sm font-medium text-green-800">Notifications activées</span>
                <Check className="w-5 h-5 text-green-600" />
              </div>

              <div className="space-y-3">
                <label className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">Le jour J</span>
                  <input
                    type="checkbox"
                    checked={notificationSettings.dayOfBirthday}
                    onChange={(e) => setNotificationSettings({ ...notificationSettings, dayOfBirthday: e.target.checked })}
                    className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                  />
                </label>

                <label className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">1 jour avant</span>
                  <input
                    type="checkbox"
                    checked={notificationSettings.oneDayBefore}
                    onChange={(e) => setNotificationSettings({ ...notificationSettings, oneDayBefore: e.target.checked })}
                    className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                  />
                </label>

                <label className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">1 semaine avant</span>
                  <input
                    type="checkbox"
                    checked={notificationSettings.oneWeekBefore}
                    onChange={(e) => setNotificationSettings({ ...notificationSettings, oneWeekBefore: e.target.checked })}
                    className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                  />
                </label>
              </div>

              <button
                onClick={handleSaveSettings}
                disabled={loading}
                className="w-full bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Enregistrement...
                  </>
                ) : (
                  <>
                    <Save className="w-5 h-5" />
                    Enregistrer
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Import Data */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3 mb-4">
            <Upload className="w-6 h-6 text-purple-600" />
            <h3 className="text-lg font-semibold text-gray-900">Importer des données</h3>
          </div>

          <p className="text-sm text-gray-600 mb-4">
            Importez vos anniversaires depuis un fichier JSON exporté précédemment.
          </p>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleImport}
            className="hidden"
          />

          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={importing}
            className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {importing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Import en cours...
              </>
            ) : (
              <>
                <Upload className="w-5 h-5" />
                Choisir un fichier
              </>
            )}
          </button>
        </div>

        {/* About */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">À propos</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <p><strong>Version :</strong> 1.0.0</p>
            <p><strong>Développé avec :</strong> React + Firebase + PWA</p>
            <p className="text-xs text-gray-500 mt-4">
              💡 <strong>Astuce :</strong> Installez cette application sur votre écran d'accueil pour une meilleure expérience mobile !
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};
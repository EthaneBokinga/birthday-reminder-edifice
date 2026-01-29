import React, { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useParams } from 'react-router';
import { addBirthday, updateBirthday, getBirthday } from '../firebase/birthdays';
import { uploadBirthdayPhoto } from '../firebase/storage';
import { BirthdayCategory } from '../types';
import { Save, Upload, Loader2, Camera } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

const categories: BirthdayCategory[] = ['Jeunes', 'Pasteurs', 'Membres', 'Enfants', 'Autres'];

export const AddEditBirthday: React.FC = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [formData, setFormData] = useState({
    name: '',
    birthDate: '',
    category: 'Jeunes' as BirthdayCategory,
    notes: '',
    reminderDayBefore: true,
    reminderWeekBefore: false
  });
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(isEdit);

  useEffect(() => {
    if (isEdit && id) {
      loadBirthday(id);
    }
  }, [id, isEdit]);

  const loadBirthday = async (birthdayId: string) => {
    try {
      const birthday = await getBirthday(birthdayId);
      if (birthday) {
        setFormData({
          name: birthday.name,
          birthDate: birthday.birthDate.toISOString().split('T')[0],
          category: birthday.category,
          notes: birthday.notes || '',
          reminderDayBefore: birthday.reminderDayBefore ?? true,
          reminderWeekBefore: birthday.reminderWeekBefore ?? false
        });
        if (birthday.photoURL) {
          setPhotoPreview(birthday.photoURL);
        }
      }
    } catch (error) {
      console.error('Error loading birthday:', error);
      toast.error('Erreur lors du chargement');
    } finally {
      setInitialLoading(false);
    }
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhotoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast.error('Vous devez être connecté');
      return;
    }

    if (!formData.name || !formData.birthDate) {
      toast.error('Veuillez remplir les champs obligatoires');
      return;
    }

    setLoading(true);
    try {
      let photoURL = photoPreview;

      // Upload photo if new file selected
      if (photoFile) {
        const tempId = id || `temp_${Date.now()}`;
        photoURL = await uploadBirthdayPhoto(user.uid, tempId, photoFile);
      }

      const birthdayData = {
        name: formData.name,
        birthDate: new Date(formData.birthDate),
        category: formData.category,
        notes: formData.notes || undefined,
        reminderDayBefore: formData.reminderDayBefore,
        reminderWeekBefore: formData.reminderWeekBefore,
        photoURL: photoURL || undefined,
        userId: user.uid,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      if (isEdit && id) {
        await updateBirthday(id, birthdayData);
        toast.success('Anniversaire modifié');
      } else {
        await addBirthday(birthdayData);
        toast.success('Anniversaire ajouté');
      }

      navigate('/list');
    } catch (error) {
      console.error('Error saving birthday:', error);
      toast.error('Erreur lors de l\'enregistrement');
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <Layout>
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          {isEdit ? 'Modifier un anniversaire' : 'Ajouter un anniversaire'}
        </h2>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm p-6 space-y-6">
          {/* Photo Upload */}
          <div className="flex flex-col items-center">
            <div className="relative">
              {photoPreview ? (
                <img 
                  src={photoPreview} 
                  alt="Preview" 
                  className="w-32 h-32 rounded-full object-cover"
                />
              ) : (
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                  <Camera className="w-12 h-12 text-white" />
                </div>
              )}
              <label className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full cursor-pointer hover:bg-blue-700 transition-colors">
                <Upload className="w-5 h-5" />
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
              </label>
            </div>
            <p className="text-sm text-gray-500 mt-2">Photo (optionnelle)</p>
          </div>

          {/* Name Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nom complet <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Jean Dupont"
              required
            />
          </div>

          {/* Birth Date and Category */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date de naissance <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={formData.birthDate}
                onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Catégorie <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as BirthdayCategory })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Reminder Settings */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">
              Rappels
            </label>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.reminderDayBefore}
                  onChange={(e) => setFormData({ ...formData, reminderDayBefore: e.target.checked })}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">1 jour avant</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.reminderWeekBefore}
                  onChange={(e) => setFormData({ ...formData, reminderWeekBefore: e.target.checked })}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">1 semaine avant</span>
              </label>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Notes
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={3}
              placeholder="Informations supplémentaires..."
            />
          </div>

          {/* Submit Button */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => navigate('/list')}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Enregistrement...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  {isEdit ? 'Enregistrer' : 'Ajouter'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
};
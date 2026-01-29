import { useState, useEffect } from 'react';
import { Birthday, BirthdayCategory } from '../types';
import { getUserBirthdays, getBirthdaysByCategory } from '../firebase/birthdays';
import { useAuth } from '../contexts/AuthContext';

export const useBirthdays = () => {
  const { user } = useAuth();
  const [birthdays, setBirthdays] = useState<Birthday[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadBirthdays = async () => {
    if (!user) {
      setBirthdays([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await getUserBirthdays(user.uid);
      setBirthdays(data);
    } catch (err: any) {
      setError(err.message || 'Erreur lors du chargement des anniversaires');
      console.error('Error loading birthdays:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBirthdays();
  }, [user]);

  return { birthdays, loading, error, reload: loadBirthdays };
};

export const useBirthdaysByCategory = (category: BirthdayCategory) => {
  const { user } = useAuth();
  const [birthdays, setBirthdays] = useState<Birthday[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setBirthdays([]);
      setLoading(false);
      return;
    }

    const loadBirthdays = async () => {
      try {
        setLoading(true);
        const data = await getBirthdaysByCategory(user.uid, category);
        setBirthdays(data);
      } catch (error) {
        console.error('Error loading birthdays by category:', error);
      } finally {
        setLoading(false);
      }
    };

    loadBirthdays();
  }, [user, category]);

  return { birthdays, loading };
};

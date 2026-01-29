import React, { useEffect, useState } from 'react';
import { Layout } from '../components/Layout';
import { BirthdayCard } from '../components/BirthdayCard';
import { useAuth } from '../contexts/AuthContext';
import { getUpcomingBirthdays, deleteBirthday } from '../firebase/birthdays';
import { Birthday } from '../types';
import { Sparkles, Loader2, Calendar, Bell } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { useNavigate } from 'react-router';
import { isBirthdayToday } from '../utils/dateUtils';
import { DEMO_MODE } from '../firebase/config';

export const Home: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [upcomingBirthdays, setUpcomingBirthdays] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadUpcomingBirthdays = async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      const birthdays = await getUpcomingBirthdays(user.uid, 30);
      setUpcomingBirthdays(birthdays);
    } catch (error) {
      console.error('Error loading birthdays:', error);
      toast.error('Erreur lors du chargement des anniversaires');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUpcomingBirthdays();
  }, [user]);

  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cet anniversaire ?')) {
      return;
    }

    try {
      await deleteBirthday(id);
      toast.success('Anniversaire supprimé');
      loadUpcomingBirthdays();
    } catch (error) {
      console.error('Error deleting birthday:', error);
      toast.error('Erreur lors de la suppression');
    }
  };

  const todayBirthdays = upcomingBirthdays.filter(b => b.daysUntil === 0);
  const thisWeekBirthdays = upcomingBirthdays.filter(b => b.daysUntil > 0 && b.daysUntil <= 7);
  const thisMonthBirthdays = upcomingBirthdays.filter(b => b.daysUntil > 7);

  return (
    <Layout>
      <div className="space-y-8">
        {/* Demo Mode Info */}
        {DEMO_MODE && (
          <div className="bg-gradient-to-r from-secondary/50 to-accent border border-primary/20 rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-primary/10 rounded-xl">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-foreground mb-1">
                  ✨ Application prête à l'emploi !
                </p>
                <p className="text-sm text-muted-foreground">
                  Vous pouvez naviguer dans toutes les pages, ajouter, modifier et supprimer des anniversaires. 
                  Toutes les fonctionnalités sont disponibles en mode démonstration.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Welcome Section */}
        <div className="bg-gradient-to-br from-primary to-primary/80 text-white rounded-3xl p-8 md:p-10 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-white/20 rounded-2xl backdrop-blur-sm">
              <Sparkles className="w-7 h-7" />
            </div>
            <h2 className="text-3xl">Bienvenue !</h2>
          </div>
          <p className="text-white/90 mb-8 text-lg">
            Gérez facilement les anniversaires de votre communauté
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-5 border border-white/20">
              <div className="text-4xl mb-1">{upcomingBirthdays.length}</div>
              <div className="text-sm text-white/80">Ce mois-ci</div>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-5 border border-white/20">
              <div className="text-4xl mb-1">{todayBirthdays.length}</div>
              <div className="text-sm text-white/80">Aujourd'hui</div>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-5 border border-white/20 col-span-2 md:col-span-1">
              <div className="text-4xl mb-1">{thisWeekBirthdays.length}</div>
              <div className="text-sm text-white/80">Cette semaine</div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
          </div>
        ) : (
          <>
            {/* Today's Birthdays */}
            {todayBirthdays.length > 0 && (
              <section>
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2 bg-yellow-100 rounded-xl">
                    <Sparkles className="w-5 h-5 text-yellow-600" />
                  </div>
                  <h3 className="text-xl text-foreground">Aujourd'hui 🎉</h3>
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  {todayBirthdays.map((birthday) => (
                    <BirthdayCard 
                      key={birthday.id} 
                      birthday={birthday}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* This Week */}
            {thisWeekBirthdays.length > 0 && (
              <section>
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2 bg-primary/10 rounded-xl">
                    <Calendar className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-xl text-foreground">Cette semaine</h3>
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  {thisWeekBirthdays.map((birthday) => (
                    <BirthdayCard 
                      key={birthday.id} 
                      birthday={birthday}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* This Month */}
            {thisMonthBirthdays.length > 0 && (
              <section>
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2 bg-accent rounded-xl">
                    <Bell className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-xl text-foreground">Ce mois-ci</h3>
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  {thisMonthBirthdays.map((birthday) => (
                    <BirthdayCard 
                      key={birthday.id} 
                      birthday={birthday}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              </section>
            )}

            {upcomingBirthdays.length === 0 && (
              <div className="text-center py-16">
                <div className="w-20 h-20 bg-muted rounded-3xl flex items-center justify-center mx-auto mb-5">
                  <Sparkles className="w-10 h-10 text-muted-foreground" />
                </div>
                <h3 className="text-lg text-foreground mb-2">
                  Aucun anniversaire à venir
                </h3>
                <p className="text-muted-foreground mb-6">
                  Commencez par ajouter des anniversaires à votre liste
                </p>
                <button
                  onClick={() => navigate('/add')}
                  className="bg-primary text-white px-6 py-3 rounded-xl hover:bg-primary/90 transition-all shadow-sm"
                >
                  Ajouter un anniversaire
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </Layout>
  );
};
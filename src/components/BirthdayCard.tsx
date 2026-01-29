import React from 'react';
import { Birthday } from '../types';
import { calculateAge, getDaysUntilBirthday, formatDate, isBirthdayToday } from '../utils/dateUtils';
import { Sparkles, Phone, Mail, Calendar, Edit2, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router';

interface BirthdayCardProps {
  birthday: Birthday;
  onDelete?: (id: string) => void;
  showActions?: boolean;
}

export const BirthdayCard: React.FC<BirthdayCardProps> = ({ 
  birthday, 
  onDelete,
  showActions = true 
}) => {
  const navigate = useNavigate();
  const daysUntil = getDaysUntilBirthday(birthday.birthDate);
  const age = calculateAge(birthday.birthDate);
  const isToday = isBirthdayToday(birthday.birthDate);

  const getDaysText = () => {
    if (daysUntil === 0) return "Aujourd'hui ! 🎉";
    if (daysUntil === 1) return "Demain";
    if (daysUntil <= 7) return `Dans ${daysUntil} jours`;
    return `Dans ${daysUntil} jours`;
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Jeunes': 'bg-blue-50 text-blue-700 border-blue-100',
      'Pasteurs': 'bg-purple-50 text-purple-700 border-purple-100',
      'Membres': 'bg-green-50 text-green-700 border-green-100',
      'Enfants': 'bg-yellow-50 text-yellow-700 border-yellow-100',
      'Autres': 'bg-gray-50 text-gray-700 border-gray-100'
    };
    return colors[category] || colors['Autres'];
  };

  // Get initials from name
  const getInitials = (name: string) => {
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <div className={`bg-card rounded-2xl shadow-sm border p-5 transition-all hover:shadow-md ${isToday ? 'border-yellow-300 bg-yellow-50/30' : 'border-border'}`}>
      <div className="flex items-start gap-4">
        {/* Photo */}
        <div className="flex-shrink-0">
          {birthday.photoURL ? (
            <img 
              src={birthday.photoURL} 
              alt={birthday.name}
              className="w-16 h-16 rounded-2xl object-cover"
            />
          ) : (
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center text-primary text-lg border border-primary/20">
              {getInitials(birthday.name)}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-3">
            <div>
              <h3 className="text-lg text-foreground mb-2">
                {birthday.name}
              </h3>
              <span className={`inline-block px-3 py-1 rounded-xl text-xs border ${getCategoryColor(birthday.category)}`}>
                {birthday.category}
              </span>
            </div>
            {showActions && (
              <div className="flex gap-1">
                <button
                  onClick={() => navigate(`/edit/${birthday.id}`)}
                  className="p-2 text-muted-foreground hover:text-primary hover:bg-primary/5 rounded-xl transition-all"
                  aria-label="Modifier"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onDelete && onDelete(birthday.id)}
                  className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/5 rounded-xl transition-all"
                  aria-label="Supprimer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Details */}
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span>{formatDate(birthday.birthDate)} ({age} ans)</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span className={isToday ? 'text-yellow-600' : ''}>
                {getDaysText()}
              </span>
            </div>
          </div>

          {birthday.notes && (
            <p className="mt-3 text-sm text-muted-foreground bg-muted/30 rounded-xl px-3 py-2">
              {birthday.notes}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
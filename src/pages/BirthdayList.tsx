import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { BirthdayCard } from '../components/BirthdayCard';
import { useBirthdays } from '../hooks/useBirthdays';
import { deleteBirthday } from '../firebase/birthdays';
import { BirthdayCategory } from '../types';
import { Search, Filter, Loader2, Download } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { exportBirthdays, exportToCSV } from '../utils/exportImport';

const categories: BirthdayCategory[] = ['Jeunes', 'Pasteurs', 'Membres', 'Enfants', 'Autres'];

export const BirthdayList: React.FC = () => {
  const { birthdays, loading, reload } = useBirthdays();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<BirthdayCategory | 'Tous'>('Tous');
  const [showExportMenu, setShowExportMenu] = useState(false);

  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cet anniversaire ?')) {
      return;
    }

    try {
      await deleteBirthday(id);
      toast.success('Anniversaire supprimé');
      reload();
    } catch (error) {
      console.error('Error deleting birthday:', error);
      toast.error('Erreur lors de la suppression');
    }
  };

  const handleExportJSON = () => {
    exportBirthdays(filteredBirthdays);
    toast.success('Export JSON réussi');
    setShowExportMenu(false);
  };

  const handleExportCSV = () => {
    exportToCSV(filteredBirthdays);
    toast.success('Export CSV réussi');
    setShowExportMenu(false);
  };

  // Filter birthdays
  const filteredBirthdays = birthdays.filter(birthday => {
    const matchesSearch = 
      birthday.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      birthday.notes?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = 
      selectedCategory === 'Tous' || birthday.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Liste complète</h2>
            <p className="text-gray-600">
              {filteredBirthdays.length} anniversaire{filteredBirthdays.length !== 1 ? 's' : ''}
            </p>
          </div>
          <div className="relative">
            <button
              onClick={() => setShowExportMenu(!showExportMenu)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Download className="w-5 h-5" />
              Exporter
            </button>
            {showExportMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-10">
                <button
                  onClick={handleExportJSON}
                  className="w-full px-4 py-2 text-left hover:bg-gray-50 transition-colors"
                >
                  Exporter en JSON
                </button>
                <button
                  onClick={handleExportCSV}
                  className="w-full px-4 py-2 text-left hover:bg-gray-50 transition-colors"
                >
                  Exporter en CSV
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-lg shadow-sm p-4 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Rechercher par nom, email ou téléphone..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="w-5 h-5 text-gray-600" />
            <button
              onClick={() => setSelectedCategory('Tous')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedCategory === 'Tous'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Tous
            </button>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* List */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
          </div>
        ) : filteredBirthdays.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {filteredBirthdays.map(birthday => (
              <BirthdayCard 
                key={birthday.id} 
                birthday={birthday}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg">
            <p className="text-gray-500">Aucun anniversaire trouvé</p>
          </div>
        )}
      </div>
    </Layout>
  );
};
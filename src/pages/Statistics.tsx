import React from 'react';
import { Layout } from '../components/Layout';
import { useBirthdays } from '../hooks/useBirthdays';
import { groupBirthdaysByMonth, getMonthName } from '../utils/dateUtils';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { Users, Cake, TrendingUp, Loader2 } from 'lucide-react';

const COLORS = ['#3B82F6', '#8B5CF6', '#10B981', '#F59E0B', '#6B7280'];

export const Statistics: React.FC = () => {
  const { birthdays, loading } = useBirthdays();

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
        </div>
      </Layout>
    );
  }

  // Group by month
  const birthdaysByMonth = groupBirthdaysByMonth(birthdays);
  const monthData = Array.from({ length: 12 }, (_, i) => ({
    month: getMonthName(i).substring(0, 3),
    count: birthdaysByMonth[i]?.length || 0
  }));

  // Group by category
  const categoryStats = birthdays.reduce((acc, birthday) => {
    acc[birthday.category] = (acc[birthday.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const categoryData = Object.entries(categoryStats).map(([name, value]) => ({
    name,
    value
  }));

  // Age distribution
  const ageGroups = {
    '0-17': 0,
    '18-35': 0,
    '36-50': 0,
    '51-65': 0,
    '65+': 0
  };

  birthdays.forEach(birthday => {
    const age = new Date().getFullYear() - birthday.birthDate.getFullYear();
    if (age <= 17) ageGroups['0-17']++;
    else if (age <= 35) ageGroups['18-35']++;
    else if (age <= 50) ageGroups['36-50']++;
    else if (age <= 65) ageGroups['51-65']++;
    else ageGroups['65+']++;
  });

  const ageData = Object.entries(ageGroups).map(([name, value]) => ({
    name,
    value
  }));

  // Stats cards
  const totalBirthdays = birthdays.length;
  const mostPopularMonth = monthData.reduce((max, curr) => curr.count > max.count ? curr : max, monthData[0]);
  const avgAge = birthdays.length > 0 
    ? Math.round(birthdays.reduce((sum, b) => sum + (new Date().getFullYear() - b.birthDate.getFullYear()), 0) / birthdays.length)
    : 0;

  return (
    <Layout>
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900">Statistiques</h2>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total</p>
                <p className="text-2xl font-bold text-gray-900">{totalBirthdays}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Cake className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Mois populaire</p>
                <p className="text-2xl font-bold text-gray-900">{mostPopularMonth.month}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Âge moyen</p>
                <p className="text-2xl font-bold text-gray-900">{avgAge} ans</p>
              </div>
            </div>
          </div>
        </div>

        {/* Charts */}
        {birthdays.length > 0 ? (
          <>
            {/* Birthdays per Month */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Anniversaires par mois</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#3B82F6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Category Distribution */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Répartition par catégorie</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Age Distribution */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Répartition par âge</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={ageData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#8B5CF6" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg">
            <p className="text-gray-500">Aucune donnée à afficher</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

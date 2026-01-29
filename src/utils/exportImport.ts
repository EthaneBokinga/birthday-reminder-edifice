import { Birthday } from '../types';

export const exportBirthdays = (birthdays: Birthday[]): void => {
  const dataStr = JSON.stringify(birthdays, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `anniversaires_${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const importBirthdays = (file: File): Promise<Partial<Birthday>[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const data = JSON.parse(content);
        
        // Validate data structure
        if (!Array.isArray(data)) {
          reject(new Error('Le fichier doit contenir un tableau d\'anniversaires'));
          return;
        }
        
        // Convert date strings to Date objects
        const birthdays = data.map((item: any) => ({
          ...item,
          birthDate: new Date(item.birthDate),
          createdAt: new Date(),
          updatedAt: new Date()
        }));
        
        resolve(birthdays);
      } catch (error) {
        reject(new Error('Erreur lors de la lecture du fichier'));
      }
    };
    
    reader.onerror = () => {
      reject(new Error('Erreur lors de la lecture du fichier'));
    };
    
    reader.readAsText(file);
  });
};

export const exportToCSV = (birthdays: Birthday[]): void => {
  const headers = ['Nom', 'Date de naissance', 'Catégorie', 'Notes'];
  const rows = birthdays.map(b => [
    b.name,
    b.birthDate.toISOString().split('T')[0],
    b.category,
    b.notes || ''
  ]);
  
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
  ].join('\n');
  
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `anniversaires_${new Date().toISOString().split('T')[0]}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
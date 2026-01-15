import React from 'react';
import { Link } from 'react-router-dom'; 

const categories = [
  { name: 'Fiksi', description: 'Novel & Cerita', icon: '📖', color: 'blue' },
  { name: 'Pendidikan', description: 'Buku Pelajaran', icon: '📚', color: 'red' },
  { name: 'Bisnis', description: 'Ekonomi & Manajemen', icon: '📈', color: 'purple' },
  { name: 'Sains', description: 'Ilmu Pengetahuan', icon: '🔬', color: 'green' },
  { name: 'Seni', description: 'Budaya & Kreativitas', icon: '🎨', color: 'yellow' },
  { name: 'Teknologi', description: 'IT & Programming', icon: '💻', color: 'cyan' },
];

const BookCategories = ({ onCategoryClick }) => {
  const getColorClasses = (color) => {
    switch (color) {
      case 'blue': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'red': return 'bg-red-100 text-red-800 border-red-200';
      case 'purple': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'green': return 'bg-green-100 text-green-800 border-green-200';
      case 'yellow': return 'bg-yellow-100 text-yellow-800 border-yellow-800';
      case 'cyan': return 'bg-cyan-100 text-cyan-800 border-cyan-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <section className="py-8 mb-12">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Jelajahi Kategori</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (

          <Link
            key={category.name}
            to={`/catalog?category=${category.name}`} 
            className={`p-6 rounded-lg shadow-md border ${getColorClasses(category.color)} cursor-pointer transform transition duration-300 hover:scale-105 hover:shadow-lg border-primary hover:border-primary`}
          >
            <div className="flex items-center mb-2">
              <span className="text-3xl mr-3">{category.icon}</span>
              <h3 className="text-xl font-semibold text-primary">{category.name}</h3>
            </div>
            <p className="text-sm text-gray-600">{category.description}</p>
          </Link> 
        ))}
      </div>
    </section>
  );
};

export default BookCategories;
import React, { useState } from 'react';

const SearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchTerm);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg mb-12">
      <form onSubmit={handleSubmit} className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4">
        <input
          type="text"
          placeholder="Cari buku, penulis, atau kategori..."
          className="flex-grow p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-auto"
          value={searchTerm}
          onChange={handleInputChange}
        />
        <button
          type="submit"
          className="bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg flex items-center space-x-2 hover:bg-blue-700 transition duration-300 shadow-md w-full md:w-auto justify-center"
        >
          <span>Cari</span>
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
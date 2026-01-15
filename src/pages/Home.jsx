// src/pages/Home.jsx
import React, { useState, useEffect } from 'react';
import HeroSection from '../components/HeroSection';
import SearchBar from '../components/SearchBar';
import BookCategories from '../components/BookCategories';
import PopularBooks from '../components/PopularBooks';
import { fetchBooks } from '../api'; 
const Home = () => {
  const [popularBooks, setPopularBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getPopularBooks = async () => {
      try {
        const response = await fetchBooks();
        setPopularBooks(response.data.slice(0, 6));
      } catch (err) {
        setError('Gagal mengambil buku populer. Silakan coba lagi nanti.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    getPopularBooks();
  }, []);

  const handleSearch = (searchTerm) => {
    console.log('Mencari:', searchTerm);
  };

  const handleCategoryClick = (categoryName) => {
    console.log('Filter berdasarkan kategori:', categoryName);
  };

  return (
    <div className="home-page">
      <HeroSection />
      <SearchBar onSearch={handleSearch} />
      <BookCategories onCategoryClick={handleCategoryClick} />

      {loading ? (
        <div className="text-center text-lg mt-8">Memuat buku populer...</div>
      ) : error ? (
        <div className="text-center text-red-500 text-lg mt-8">{error}</div>
      ) : (
        <PopularBooks books={popularBooks} />
      )}
    </div>
  );
};

export default Home;
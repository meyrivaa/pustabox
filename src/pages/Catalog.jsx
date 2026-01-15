import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import BookCard from '../components/BookCard';
import { fetchBooks, borrowBook } from '../api';

const Catalog = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalBooks, setTotalBooks] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const booksPerPage = 8;

  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'Semua');

  const categories = ['Semua', 'Fiksi', 'Pendidikan', 'Bisnis', 'Sains', 'Seni', 'Teknologi'];

  const getBooks = async (page = currentPage) => {
    setLoading(true);
    setError(null);
    const params = {
      page: page,
      limit: booksPerPage,
      search: searchTerm,
      category: selectedCategory === 'Semua' ? '' : selectedCategory,
    };
    try {
      const response = await fetchBooks(params);
      setBooks(response.data);
      setTotalBooks(response.total);
      setCurrentPage(response.page);
      setTotalPages(response.totalPages);

      const newSearchParams = new URLSearchParams();
      if (searchTerm) newSearchParams.set('search', searchTerm);
      if (selectedCategory !== 'Semua') newSearchParams.set('category', selectedCategory);
      if (page !== 1) newSearchParams.set('page', page);
      setSearchParams(newSearchParams);

    } catch (err) {
      setError('Gagal memuat katalog buku.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const initialSearchTerm = searchParams.get('search') || '';
    const initialCategory = searchParams.get('category') || 'Semua';
    const initialPage = parseInt(searchParams.get('page') || '1', 10);

    setSearchTerm(initialSearchTerm);
    setSelectedCategory(initialCategory);
    setCurrentPage(initialPage);

    getBooks(initialPage);
  }, [searchParams]);

  // Effect untuk fetching data saat search term atau category berubah
  useEffect(() => {
    getBooks(1); // Reset ke halaman 1 setiap kali filter/search berubah
  }, [searchTerm, selectedCategory]); 

  const handleBorrow = async (bookId) => {
    try {
      await borrowBook(bookId);
      alert('Buku berhasil dipinjam!');
      getBooks(currentPage);
    } catch (err) {
      alert(err.message || 'Gagal meminjam buku.');
      console.error(err);
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    getBooks(page);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    getBooks(1);
  };

  return (
    <div className="catalog-page">
      {/* Header Halaman Katalog */}
      <section className="bg-gradient-to-r from-primary-gradient-start to-primary-gradient-end text-text_light py-12 px-4 rounded-xl shadow-lg mb-8">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl font-bold mb-2 text-text_light">Katalog Buku</h1>
          <p className="text-lg text-text_light">Temukan dan pinjam buku favorit Anda</p>
          <div className="text-sm mt-3">
            <Link to="/" className="text-accent_blue hover:underline">Beranda</Link>
            <span className="mx-2 text-text_light">&gt;</span>
            <span className="text-text_light">Katalog</span>
          </div>
        </div>
      </section>

      <section className="bg-background_white p-6 rounded-xl shadow-lg mb-8">
        <form onSubmit={handleSearchSubmit} className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4 mb-6">
          <input
            type="text"
            placeholder="Cari buku, penulis, atau ISBN..."
            className="flex-grow p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent_blue w-full md:w-auto text-text_dark"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button
            type="submit"
            className="bg-primary text-text_light font-semibold py-3 px-6 rounded-lg hover:bg-primary-dark transition duration-300 shadow-md w-full md:w-auto justify-center"
          >
            Cari
          </button>
        </form>
      </section>

      <section className="py-8">
        <div className="flex justify-between items-center mb-6">
          <p className="text-text_dark">Menampilkan {books.length} dari {totalBooks} buku</p>
        </div>

        {loading ? (
          <div className="text-center text-lg mt-8 text-text_dark">Memuat buku...</div>
        ) : error ? (
          <div className="text-center text-accent_red text-lg mt-8">{error}</div>
        ) : books.length === 0 ? (
          <p className="text-center text-text_medium mt-8">Tidak ada buku ditemukan untuk kriteria ini.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {books.map(book => (
              <BookCard key={book.id} book={book} onBorrow={handleBorrow} />
            ))}
          </div>
        )}
      </section>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center space-x-2 mt-8">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 rounded-lg bg-gray-200 text-text_dark hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            &lt; Sebelumnya
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <button
              key={page}
              onClick={() => handlePageChange(page)}
              className={`px-4 py-2 rounded-lg ${currentPage === page ? 'bg-primary text-text_light' : 'bg-gray-200 text-text_dark hover:bg-gray-300'}`}
            >
              {page}
            </button>
          ))}
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded-lg bg-gray-200 text-text_dark hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Selanjutnya &gt;
          </button>
        </div>
      )}
    </div>
  );
};

export default Catalog;
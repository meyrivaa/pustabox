import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchBookById, borrowBook } from '../api';

const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [borrowMessage, setBorrowMessage] = useState('');
  const [isBorrowing, setIsBorrowing] = useState(false);

  useEffect(() => {
    const getBook = async () => {
      try {
        const response = await fetchBookById(id);
        setBook(response.data);
      } catch (err) {
        setError('Buku tidak ditemukan atau terjadi kesalahan.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    getBook();
  }, [id]);

  const handleBorrow = async () => {
    if (!book || !book.available) {
      setBorrowMessage('Buku ini tidak tersedia untuk dipinjam.');
      return;
    }

    setIsBorrowing(true);
    setBorrowMessage('');
    try {
      const response = await borrowBook(id);
      setBorrowMessage(response.message);
      setBook(prevBook => ({ ...prevBook, available: false }));
    } catch (err) {
      setBorrowMessage(err.message || 'Gagal meminjam buku.');
      console.error(err);
    } finally {
      setIsBorrowing(false);
    }
  };

  if (loading) {
    return <div className="text-center text-lg mt-8">Memuat detail buku...</div>;
  }

  if (error) {
    return <div className="text-center text-red-500 text-lg mt-8">{error}</div>;
  }

  if (!book) {
    return <div className="text-center text-gray-600 text-lg mt-8">Tidak ada buku ditemukan dengan ID ini.</div>;
  }

  return (
    <section className="py-8">
      <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
        <img src={book.imageUrl} alt={book.title} className="w-64 h-auto rounded-lg shadow-md" />
        <div className="flex-grow">
          <h2 className="text-4xl font-bold mb-3 text-gray-900">{book.title}</h2>
          <p className="text-xl text-gray-700 mb-2">Penulis: <span className="font-semibold">{book.author}</span></p>
          <p className="text-xl text-gray-700 mb-4">Genre: <span className="font-semibold">{book.genre}</span></p>
          <div className="mb-6">
            <span className={`text-lg font-bold px-4 py-2 rounded-full ${book.available ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
              Status: {book.available ? 'Tersedia' : 'Dipinjam'}
            </span>
          </div>
          {book.available ? (
            <button
              onClick={handleBorrow}
              disabled={isBorrowing}
              className={`px-6 py-3 rounded-lg text-white font-semibold transition duration-300 ${isBorrowing ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
            >
              {isBorrowing ? 'Meminjam...' : 'Pinjam Buku'}
            </button>
          ) : (
            <button
              disabled
              className="px-6 py-3 rounded-lg bg-gray-400 text-white font-semibold cursor-not-allowed"
            >
              Sudah Dipinjam
            </button>
          )}
          {borrowMessage && (
            <p className={`mt-4 text-center text-sm ${borrowMessage.includes('berhasil') ? 'text-green-600' : 'text-red-600'}`}>
              {borrowMessage}
            </p>
          )}
        </div>
      </div>
      <button
        onClick={() => navigate('/')}
        className="mt-8 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition duration-300"
      >
        Kembali ke Beranda
      </button>
    </section>
  );
};

export default BookDetail;
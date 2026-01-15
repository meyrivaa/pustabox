import React from 'react';
import BookCard from './BookCard';
const PopularBooks = ({ books }) => {
  return (
    <section className="py-8">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Buku Populer</h2>
      {books.length === 0 ? (
        <p className="text-center text-gray-600">Tidak ada buku populer yang tersedia saat ini.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {books.map(book => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </section>
  );
};

export default PopularBooks;
import React from 'react';
import { Link } from 'react-router-dom';

const renderStars = (rating) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 !== 0;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
  const stars = [];

  for (let i = 0; i < fullStars; i++) {
    stars.push(<span key={`full-${i}`} className="text-yellow-400">&#9733;</span>); 
  }
  if (halfStar) {
    stars.push(<span key="half" className="text-yellow-400">&#9733;</span>); 
  }
  for (let i = 0; i < emptyStars; i++) {
    stars.push(<span key={`empty-${i}`} className="text-gray-300">&#9733;</span>); 
  }
  return stars;
};

const BookCard = ({ book, onBorrow }) => {
  const handleBorrowClick = (e) => {
    e.preventDefault(); 
    if (onBorrow && book.available) {
      onBorrow(book.id);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-xl">
      <Link to={`/book/${book.id}`}>
        <div className={`${book.iconColor || 'bg-gray-500'} h-2`}></div>
        <img src={book.imageUrl} alt={book.title} className="w-full h-48 object-cover" />
        <div className="p-4">
          <h3 className="text-xl font-semibold mb-1 text-gray-800">{book.title}</h3>
          <p className="text-gray-600 text-sm mb-1">{book.author}</p>
          <p className="text-gray-600 text-sm mb-2">{book.genre}</p>

          <div className="flex items-center mb-2">
            <div className="flex text-lg">
              {renderStars(book.rating)}
            </div>
            <span className="text-sm text-gray-600 ml-1">({book.rating.toFixed(1)})</span>
          </div>

          <div className="flex items-center justify-between mt-3">
            <span className={`text-sm font-bold px-2 py-1 rounded-full ${book.available ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
              {book.available ? 'Tersedia' : 'Dipinjam'}
            </span>
            {book.available ? (
              <button
                onClick={handleBorrowClick}
                className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300"
              >
                Pinjam
              </button>
            ) : (
              <button
                disabled
                className="bg-gray-400 text-white text-sm px-4 py-2 rounded-lg cursor-not-allowed"
              >
                Tidak Tersedia
              </button>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
};

export default BookCard;
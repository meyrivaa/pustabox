import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png'; 

const Header = () => {
  return (
    <header className="bg-gray-800 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2">
          <img src={logo} alt="Pustabox Logo" className="h-10" />
          <h1 className="text-2xl font-bold">Pustabox</h1>
        </Link>
        <nav>
          <ul className="flex space-x-4">
            <li>
              <Link to="/" className="hover:text-gray-300">Beranda</Link>
            </li>
            <li>
              <Link to="/catalog" className="hover:text-gray-300">Katalog</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-gray-300">Tentang</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-gray-300">Kontak</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
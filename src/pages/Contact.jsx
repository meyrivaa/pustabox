// src/pages/Contact.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Contact = () => {
  return (
    <section className="py-8">
      <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Halaman Kontak</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Anda dapat menghubungi kami melalui email di info@pustabox.com atau telepon di (123) 456-7890.
        </p>
        <Link to="/" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300">
          Kembali ke Beranda
        </Link>
      </div>
    </section>
  );
};

export default Contact;
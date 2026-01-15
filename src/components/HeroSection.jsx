import React from 'react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section className="bg-primary text-text_light py-20 px-4 rounded-xl shadow-lg mb-12">
      <div className="container mx-auto text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-text_light">
          Perpustakaan Digital Modern
        </h1>
        <p className="text-lg md:text-xl mb-8 text-text_light">
          Akses ribuan buku digital dengan mudah, kapan saja dan di mana saja
        </p>
        <div className="flex justify-center space-x-4">
          <Link
            to="/catalog"
            className="bg-transparent border-2 border-text_light text-text_light font-semibold py-3 px-8 rounded-full text-lg hover:bg-text_light hover:text-primary transition duration-300 shadow-md"
          >
            Mulai Membaca
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
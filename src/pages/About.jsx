import React from 'react';

const About = () => {
  return (
    <section className="py-8">
      <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Tentang Pustabox</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Pustabox adalah perpustakaan online pilihan Anda untuk pengalaman peminjaman buku yang lancar. Misi kami adalah menghubungkan pembaca dengan buku favorit mereka, menjadikan pengetahuan dan cerita dapat diakses oleh semua orang, di mana saja.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Kami berusaha menyediakan platform yang mudah digunakan dengan berbagai genre, mulai dari karya klasik abadi hingga buku terlaris kontemporer. Sistem peminjaman online inovatif kami memastikan Anda dapat mengakses buku yang Anda inginkan hanya dengan beberapa klik, kapan saja, di mana saja.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Terima kasih telah memilih Pustabox. Selamat membaca!
        </p>
      </div>
    </section>
  );
};

export default About;
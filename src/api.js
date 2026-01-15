import axios from 'axios';

const API_BASE_URL = 'https://api.pustabox.com/v1'; 

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const mockBooks = [
  { id: '1', title: 'Laskar Pelangi', author: 'Andrea Hirata', genre: 'Fiksi', available: true, imageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1489732961i/1362193.jpg', rating: 4.8 },
  { id: '2', title: 'Bumi Manusia', author: 'Pramoedya Ananta Toer', genre: 'Fiksi', available: true, imageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1565658920i/1398034.jpg', rating: 4.9 },
  { id: '3', title: 'Ayat-Ayat Cinta', author: 'Habiburrahman El Shirazy', genre: 'Romance', available: false, imageUrl: 'https://www.gramedia.com/blog/content/images/2025/04/ayatayatcinta.jpg', rating: 4.5 },
  { id: '4', title: 'Negeri 5 Menara', author: 'Ahmad Fuadi', genre: 'Fiksi', available: true, imageUrl: 'https://s3-ap-southeast-1.amazonaws.com/ebook-previews/1682/10530/1.jpg', rating: 4.7 },
  { id: '5', title: 'Sang Pemimpi', author: 'Andrea Hirata', genre: 'Fiksi', available: true, imageUrl: 'https://upload.wikimedia.org/wikipedia/id/8/89/Sang_Pemimpi_sampul.jpg', rating: 4.6 },
  { id: '6', title: 'Perahu Kertas', author: 'Dee Lestari', genre: 'Romance', available: false, imageUrl: 'https://cdn.gramedia.com/uploads/items/ID_MIZ2016MTH03PKER_C.jpg', rating: 4.0 },
  { id: '7', title: 'Matematika Dasar', author: 'Sudiadi', genre: 'Pendidikan', available: true, imageUrl: 'https://buku.mdp.ac.id/wp-content/uploads/2018/08/Matematika-Dasar-Sudiadi.jpg', rating: 4.2 },
  { id: '8', title: 'JavaScript Modern', author: 'David Flanagan', genre: 'Teknologi', available: true, imageUrl: 'https://images-cdn.bukuext.com/thumbnail?width=400&type=auto&url=https://cdn.bukuext.com/covers/s1njnv41gksuhroebyqryvfwmbcpdtrwnw9gcalj.jpg', rating: 4.7 },
  { id: '9', title: 'Rich Dad Poor Dad', author: 'Robert Kiyosaki', genre: 'Bisnis', available: false, imageUrl: 'https://library.instiperjogja.ac.id/lib/minigalnano/createthumb.php?filename=images/docs/Captureeeeeee.PNG.PNG&width=200', rating: 4.3 },
  { id: '10', title: 'Pengantar Fisika Kuantum', author: 'Dr. Bambang Ruwanto', genre: 'Sains', available: true, imageUrl: 'https://ebooks.gramedia.com/ebook-covers/88616/image_highres/BLK_BFUHYLB1703129057506.jpg', rating: 4.1 },
  { id: '11', title: 'Sejarah Seni Rupa Indonesia', author: 'Dr. Soedarso Sp', genre: 'Seni', available: true, imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTo6OmtAKU7WtdAahhrJN0jcYAn8NpZ0NszOg&s', rating: 4.4 },
  { id: '12', title: 'Basis Data', author: 'Ruliah, Andri Suryadi', genre: 'Teknologi', available: true, imageUrl: 'https://opac.ut.ac.id/uploaded_files/sampul_koleksi/original/Monograf/40208.jpg', rating: 4.0 },
  { id: '13', title: 'Teori Ekonomi Mikro', author: 'Dr. Wilson Bangun, SE., M.SI.', genre: 'Bisnis', available: false, imageUrl: 'https://refika.co.id/1647/teori-ekonomi-mikro.jpg', rating: 4.2 },
  { id: '14', title: 'Biologi Umum', author: 'Handayani', genre: 'Sains', available: true, imageUrl: 'https://store.penerbitwidina.com/wp-content/uploads/2022/05/WhatsApp-Image-2022-04-27-at-10.13.21.jpeg', rating: 4.5 },
  { id: '15', title: 'Psikologi Umum', author: 'Dr. Dina Sukma, S.Psi., S.Pd., M.Pd', genre: 'Pendidikan', available: true, imageUrl: 'https://ebooks.gramedia.com/ebook-covers/81822/image_highres/BLK_PU1674608570834.jpg', rating: 4.6 },
  { id: '16', title: 'Manajemen Proyek', author: 'Mahliza Nasution, ST. MT', genre: 'Bisnis', available: true, imageUrl: 'https://usupress.usu.ac.id/images/buku/MANAJEMEN%20PROYEK_mahliza.jpg', rating: 4.3 },
  { id: '17', title: 'Pemrograman Python', author: 'Sugeng Winardi, S.Kom., Μ.Τ.', genre: 'Teknologi', available: false, imageUrl: 'https://deepublishstore.com/wp-content/uploads/2023/05/Python-1200x1769.png', rating: 4.8 },
  { id: '18', title: 'Hukum Perdata', author: 'Reynold Simandjuntak, S.H., M.H.', genre: 'Hukum', available: true, imageUrl: 'https://www.penerbitlakeisha.com/admin/img/foto%20buku/26-9-22-Cover_Hukum_Perdata_Mas_Bilal.jpg', rating: 4.1 },
];

export const fetchBooks = async (params = {}) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filteredBooks = [...mockBooks];

      // Simulasi filter pencarian
      if (params.search) {
        const searchTerm = params.search.toLowerCase();
        filteredBooks = filteredBooks.filter(book =>
          book.title.toLowerCase().includes(searchTerm) ||
          book.author.toLowerCase().includes(searchTerm) ||
          book.genre.toLowerCase().includes(searchTerm)
        );
      }

      // Simulasi Pagination
      const page = params.page ? parseInt(params.page, 10) : 1;
      const limit = params.limit ? parseInt(params.limit, 10) : 8; // Default 8 buku per halaman
      const startIndex = (page - 1) * limit;
      const endIndex = page * limit;
      const paginatedBooks = filteredBooks.slice(startIndex, endIndex);

      resolve({
        data: paginatedBooks,
        total: filteredBooks.length,
        page,
        limit,
        totalPages: Math.ceil(filteredBooks.length / limit),
      });
    }, 500);
  });
};

export const fetchBookById = async (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const book = mockBooks.find(book => book.id === id);
      if (book) {
        resolve({ data: book });
      } else {
        reject({ message: 'Buku tidak ditemukan' });
      }
    }, 500);
  });
};

export const borrowBook = async (id) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const bookIndex = mockBooks.findIndex(book => book.id === id);
            if (bookIndex !== -1 && mockBooks[bookIndex].available) {
                mockBooks[bookIndex].available = false; // Mensimulasikan peminjaman
                resolve({ success: true, message: 'Buku berhasil dipinjam!' });
            } else if (bookIndex !== -1 && !mockBooks[bookIndex].available) {
                reject({ success: false, message: 'Buku sudah dipinjam.' });
            }
            else {
                reject({ success: false, message: 'Buku tidak ditemukan.' });
            }
        }, 300);
    });
};

export default api;
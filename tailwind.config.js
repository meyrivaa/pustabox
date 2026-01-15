/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1C3558',       // Ini akan digunakan untuk background Hero Section dan Navbar
        'primary-light': '#3A5F90', // Contoh: bisa digunakan untuk hover state atau varian primary lainnya
        'primary-dark': '#1A2C49',  // Contoh: sedikit lebih gelap dari primary

        // Warna untuk teks di atas latar belakang gelap (seperti primary)
        text_light: '#FFFFFF',  
        
        // Warna untuk teks di atas latar belakang terang (seperti putih/abu-abu)
        text_dark: '#333333',     // Teks gelap umum
        text_medium: '#555555',   // Teks abu-abu menengah

        // Warna aksen dan lainnya
        accent_blue: '#4A90E2',   // Biru cerah 
        accent_green: '#50E3C2',  // Hijau tosca untuk "Tersedia"
        accent_red: '#D0021B',    // Merah untuk "Dipinjam" / error

        // Warna background umum yang terang
        background_light: '#F5F5F5', // Abu-abu sangat terang, untuk body overall
        background_white: '#FFFFFF', // Putih bersih, untuk kartu/form
      },
    },
  },
  plugins: [],
}
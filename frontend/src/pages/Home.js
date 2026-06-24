import React, { useState, useEffect } from 'react';
import axios from 'axios'; // Import kurir kita



function Home() {
  // 1. Siapkan Wadah kosong berbentuk Array []
  const [tbl_books, setBooks] = useState([]);

  // 2. Pelatuk Otomatis: Ambil data saat web pertama kali dibuka
  useEffect(() => {
    // Kurir berangkat ke alamat API Backend yang kita buat tadi
    axios.get('http://localhost:5000/api/books')
      .then((response) => {
        // Jika sukses, tuangkan data JSON dari backend ke dalam Wadah (setArticles)
        // Ingat format JSON kita: response.data.data
        setBooks(response.data.data); 
      })
      .catch((error) => {
        console.error("Gagal menyedot data:", error);
      });
  }, []); // <-- PENTING: Kurung siku kosong ini artinya pelatuk cuma ditarik 1 kali!

  return (
    <div>
      <h1 style={{ borderBottom: '2px solid red', paddingBottom: '10px' }}>Berita Terbaru</h1>
      
      {/* 3. Tampilkan isi wadah menggunakan perulangan (map) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginTop: '20px' }}>
        
        {/* Mulai Perulangan */}
        {tbl_books.map((book) => (
          <div key={book.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', backgroundColor: '#fff' }}>
            
            <small style={{ color: 'crimson', fontWeight: 'bold' }}>
              {book.category_name}
            </small>
            
            <h3 style={{ marginTop: '10px' }}>{book.title}</h3>
            
            {/* Tampilkan konten, tapi potong karakternya agar tidak kepanjangan */}
            <p style={{ color: '#555' }}>{book.author.substring(0, 80)}...</p>
            
            <p style={{ fontSize: '12px', color: '#888' }}>Oleh: {book.author_name}</p>
          </div>
        ))}
        {/* Selesai Perulangan */}

      </div>
    </div>
  );
}

export default Home;

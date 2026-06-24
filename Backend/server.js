const express = require('express');
const cors = require('cors');
const db = require('./db'); // Import jembatan yang kita buat tadi
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());


app.get('/', async (req, res) => {
    try {
        const [rows] = await db.query("SELECT 'Koneksi Berhasil!' AS status");
        res.json({
            pesan: "Server Perpustakaan!",
            database: rows[0].status
        });
    } catch (error) {
        res.status(500).json({ error: "Database tidak nyambung: " + error.message });
    }
});


const bookRoutes = require('./Routes/bookRoutes');
app.use('/api/books', bookRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`✅ Server nyala di: http://localhost:${PORT}`);
});

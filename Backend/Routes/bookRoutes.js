const express = require('express');
const router = express.Router();
const db = require('../db');


router.get('/', async (req, res) => {
    try {

        const query = `
           SELECT b.id, b.title, b.author, b.summary, b.cover, k.name AS category
           FROM tbl_books b
           JOIN tbl_categories k ON b.category_id = k.id
        `;

        const [rows] = await db.query(query);
        res.json({ success: true, data: rows });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Server Error: " + error.message });
    }
});



router.post('/', async (req, res) => {
    try {

        const { title, author, summary, image, category_id } = req.body;


        if (!title || !author || !summary || !category_id) {
            return res.status(400).json({ success: false, message: "Data tidak boleh kosong!" });
        }


        const query = `INSERT INTO tbl_books (title, author, summary, cover, category_id) VALUES (?, ?, ?, ?, ?)`;


        const [result] = await db.query(query, [title, author, summary, image || 'default.jpg', category_id]);

        res.status(201).json({ success: true, message: "Buku berhasil ditambahkan!" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Server Error: " + error.message });
    }
});
router.put('/:id', async (req, res) => {
    try {

        const bookId = req.params.id;


        const { title, author, summary, image, category_id } = req.body;


        if (!title || !author || !summary || !category_id) {
            return res.status(400).json({ success: false, message: "Judul, Penulis, Ringkasan, dan Kategori tidak boleh kosong!" });
        }



        const query = `
            UPDATE tbl_books 
            SET title = ?, author = ?, summary = ?, cover = ?, category_id = ? 
            WHERE id = ?
        `;


        const [result] = await db.query(query, [title, author, summary, image || 'default.jpg', category_id, bookId]);


        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: "Buku tidak ditemukan!" });
        }


        res.status(200).json({
            success: true,
            message: `Berhasil! Buku nomor ${bookId} sudah diperbarui.`
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Server Error: " + error.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {

        const bookId = req.params.id;


        const query = `DELETE FROM tbl_books WHERE id = ?`;
        const [result] = await db.query(query, [bookId]);


        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Gagal dihapus! Buku dengan ID tersebut tidak ditemukan."
            });
        }


        res.status(200).json({
            success: true,
            message: `Mantap! Buku nomor ${bookId} telah dihapus.`
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Server Error: " + error.message });
    }
});
module.exports = router;
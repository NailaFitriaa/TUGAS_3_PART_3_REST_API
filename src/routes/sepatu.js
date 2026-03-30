import express from "express";
import pool from "../db.js";

const router = express.Router();


// ✅ GET ALL
router.get("/", async (req, res) => {
  const result = await pool.query("SELECT * FROM barang_sepatu WHERE is_deleted = false");
  res.json(result.rows);
});


// ✅ GET BY ID
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  const result = await pool.query(
    "SELECT * FROM barang_sepatu WHERE id = $1 AND is_deleted = false",
    [id]
  );

  res.json(result.rows[0]);
});


// ✅ POST (Tambah data)
router.post("/", async (req, res) => {
  const { nama_sepatu, merek, ukuran, harga, stok } = req.body;

  const result = await pool.query(
    `INSERT INTO barang_sepatu (nama_sepatu, merek, ukuran, harga, stok)
     VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    [nama_sepatu, merek, ukuran, harga, stok]
  );

  res.json(result.rows[0]);
});


// ✅ PUT (Update)
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { nama_sepatu, merek, ukuran, harga, stok } = req.body;

  const result = await pool.query(
    `UPDATE barang_sepatu 
     SET nama_sepatu=$1, merek=$2, ukuran=$3, harga=$4, stok=$5
     WHERE id=$6 RETURNING *`,
    [nama_sepatu, merek, ukuran, harga, stok, id]
  );

  res.json(result.rows[0]);
});


// ✅ DELETE (soft delete)
router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  await pool.query(
    `UPDATE barang_sepatu SET is_deleted = true WHERE id = $1`,
    [id]
  );

  res.json({ message: "Data berhasil dihapus" });
});

export default router;
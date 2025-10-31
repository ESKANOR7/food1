import express from 'express';
import dotenv from 'dotenv';
import { pool } from './db.js';

dotenv.config();

const app = express();
app.use(express.json());


//عرض جميع المنتجات
app.get('/products', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM product');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//إضافة منتج جديد
app.post('/products', async (req, res) => {
  try {
    const { name, price, image, description, vendor_id } = req.body;
    const result = await pool.query(
      'INSERT INTO product (name, price, image, description, vendor_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [name, price, image, description, vendor_id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//عرض جميع البائعين
app.get('/vendors', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM vendor');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//إضافة بائع جديد
app.post('/vendors', async (req, res) => {
  try {
    const { name, description, address, cover, logo } = req.body;
    const result = await pool.query(
      'INSERT INTO vendor (name, description, address, cover, logo) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [name, description, address, cover, logo]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



app.listen(process.env.PORT, () => {
  console.log(`✅ Server running on port ${process.env.PORT}`);
});

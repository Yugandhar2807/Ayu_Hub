import express from 'express';
import pool from '../config/database.js';

const router = express.Router();

// Get all foods
router.get('/', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [foods] = await connection.query('SELECT * FROM foods LIMIT 100');
    connection.release();
    res.json(foods);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch foods' });
  }
});

// Search foods
router.get('/search', async (req, res) => {
  try {
    const { q } = req.query;
    const connection = await pool.getConnection();
    const [foods] = await connection.query('SELECT * FROM foods WHERE name LIKE ?', [`%${q}%`]);
    connection.release();
    res.json(foods);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to search foods' });
  }
});

// Filter foods
router.post('/filter', async (req, res) => {
  try {
    const { dosha, rasa } = req.body;
    let query = 'SELECT * FROM foods WHERE 1=1';
    const params = [];

    if (dosha) {
      query += ` AND dosha_impact LIKE ?`;
      params.push(`%${dosha}%`);
    }

    if (rasa) {
      query += ` AND rasa LIKE ?`;
      params.push(`%${rasa}%`);
    }

    const connection = await pool.getConnection();
    const [foods] = await connection.query(query, params);
    connection.release();
    res.json(foods);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to filter foods' });
  }
});

export default router;

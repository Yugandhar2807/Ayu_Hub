import express from 'express';
import pool from '../config/database.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Get all patients
router.get('/', authenticateToken, async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [patients] = await connection.query('SELECT * FROM patients WHERE practitioner_id = ?', [req.user.id]);
    connection.release();
    res.json(patients);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch patients' });
  }
});

// Get patient by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [patients] = await connection.query(
      'SELECT * FROM patients WHERE id = ? AND practitioner_id = ?',
      [req.params.id, req.user.id]
    );
    connection.release();

    if (patients.length === 0) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    res.json(patients[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch patient' });
  }
});

// Create patient
router.post('/', authenticateToken, async (req, res) => {
  try {
    const {
      name,
      email,
      age,
      gender,
      prakriti,
      health_condition,
      lifestyle,
      digestion,
      bowel_pattern,
      water_intake,
      meal_preferences,
    } = req.body;

    const connection = await pool.getConnection();
    const [result] = await connection.query(
      'INSERT INTO patients (practitioner_id, name, email, age, gender, prakriti, health_condition, lifestyle, digestion, bowel_pattern, water_intake, meal_preferences) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [
        req.user.id,
        name,
        email,
        age,
        gender,
        prakriti,
        health_condition,
        lifestyle,
        digestion,
        bowel_pattern,
        water_intake,
        meal_preferences,
      ]
    );
    connection.release();

    res.status(201).json({ id: result.insertId, message: 'Patient created successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to create patient' });
  }
});

// Update patient
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const {
      name,
      email,
      age,
      gender,
      prakriti,
      health_condition,
      lifestyle,
      digestion,
      bowel_pattern,
      water_intake,
      meal_preferences,
    } = req.body;

    const connection = await pool.getConnection();
    await connection.query(
      'UPDATE patients SET name = ?, email = ?, age = ?, gender = ?, prakriti = ?, health_condition = ?, lifestyle = ?, digestion = ?, bowel_pattern = ?, water_intake = ?, meal_preferences = ? WHERE id = ? AND practitioner_id = ?',
      [
        name,
        email,
        age,
        gender,
        prakriti,
        health_condition,
        lifestyle,
        digestion,
        bowel_pattern,
        water_intake,
        meal_preferences,
        req.params.id,
        req.user.id,
      ]
    );
    connection.release();

    res.json({ message: 'Patient updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to update patient' });
  }
});

// Delete patient
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const connection = await pool.getConnection();
    await connection.query('DELETE FROM patients WHERE id = ? AND practitioner_id = ?', [req.params.id, req.user.id]);
    connection.release();

    res.json({ message: 'Patient deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to delete patient' });
  }
});

export default router;

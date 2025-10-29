import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import axios from 'axios';

const router = express.Router();

// Get AI recommendations
router.post('/recommendations/:patientId', authenticateToken, async (req, res) => {
  try {
    const response = await axios.post('http://localhost:5001/api/recommendations', {
      patient_id: req.params.patientId,
    });

    res.json(response.data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to get AI recommendations' });
  }
});

// Get meal suggestions
router.post('/meal-suggestions', authenticateToken, async (req, res) => {
  try {
    const response = await axios.post('http://localhost:5001/api/meal-suggestions', req.body);
    res.json(response.data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to get meal suggestions' });
  }
});

export default router;

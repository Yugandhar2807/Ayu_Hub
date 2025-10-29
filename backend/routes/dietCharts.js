import express from 'express';
import pool from '../config/database.js';
import { authenticateToken } from '../middleware/auth.js';
import axios from 'axios';

const router = express.Router();

// Generate diet chart
router.post('/generate/:patientId', authenticateToken, async (req, res) => {
  try {
    const connection = await pool.getConnection();

    // Fetch patient data
    const [patients] = await connection.query(
      'SELECT * FROM patients WHERE id = ? AND practitioner_id = ?',
      [req.params.patientId, req.user.id]
    );

    if (patients.length === 0) {
      connection.release();
      return res.status(404).json({ message: 'Patient not found' });
    }

    const patient = patients[0];

    // Generate meal plan using AI service
    let mealPlan = [];
    try {
      const aiResponse = await axios.post('http://localhost:5001/api/recommendations', {
        patient_id: patient.id,
        prakriti: patient.prakriti,
        health_condition: patient.health_condition,
        digestion: patient.digestion,
      });
      mealPlan = aiResponse.data.meal_plan || [];
    } catch (error) {
      console.error('AI service error:', error);
      // Use default meal plan if AI service is down
      mealPlan = generateDefaultMealPlan(patient);
    }

    // Store diet chart
    const [result] = await connection.query(
      'INSERT INTO diet_charts (patient_id, meal_plan, created_at) VALUES (?, ?, NOW())',
      [patient.id, JSON.stringify(mealPlan)]
    );

    connection.release();

    res.json({
      id: result.insertId,
      patient_id: patient.id,
      meal_plan: mealPlan,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to generate diet chart' });
  }
});

// Get diet charts by patient
router.get('/patient/:patientId', authenticateToken, async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [dietCharts] = await connection.query(
      'SELECT * FROM diet_charts WHERE patient_id = ? ORDER BY created_at DESC',
      [req.params.patientId]
    );
    connection.release();

    res.json(dietCharts.map(chart => ({
      ...chart,
      meal_plan: JSON.parse(chart.meal_plan),
    })));
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch diet charts' });
  }
});

// Get diet chart by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [dietCharts] = await connection.query('SELECT * FROM diet_charts WHERE id = ?', [req.params.id]);
    connection.release();

    if (dietCharts.length === 0) {
      return res.status(404).json({ message: 'Diet chart not found' });
    }

    res.json({
      ...dietCharts[0],
      meal_plan: JSON.parse(dietCharts[0].meal_plan),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch diet chart' });
  }
});

const generateDefaultMealPlan = (patient) => {
  return [
    {
      day: 'Monday',
      breakfast: 'Warm rice with ghee and turmeric',
      lunch: 'Moong dal soup with seasonal vegetables',
      dinner: 'Light millet porridge with warming spices',
      snacks: 'Warm sesame seeds milk',
    },
    {
      day: 'Tuesday',
      breakfast: 'Oatmeal with coconut milk and cinnamon',
      lunch: 'Barley with roasted chickpeas',
      dinner: 'Warm quinoa with root vegetables',
      snacks: 'Ginger tea with honey',
    },
    {
      day: 'Wednesday',
      breakfast: 'Warm wheat porridge with date paste',
      lunch: 'Red lentil curry with basmati rice',
      dinner: 'Sweet potato with sesame oil',
      snacks: 'Almonds soaked in warm water',
    },
    {
      day: 'Thursday',
      breakfast: 'Rice congee with ginger and turmeric',
      lunch: 'Green moong split soup',
      dinner: 'Barley with root vegetables',
      snacks: 'Herbal tea',
    },
    {
      day: 'Friday',
      breakfast: 'Warm milk with cardamom and honey',
      lunch: 'Mixed vegetable khichdi',
      dinner: 'Millet porridge',
      snacks: 'Dates with ghee',
    },
    {
      day: 'Saturday',
      breakfast: 'Semolina upma with vegetables',
      lunch: 'Chick pea curry with rice',
      dinner: 'Warm vegetable soup',
      snacks: 'Sesame seeds milk',
    },
    {
      day: 'Sunday',
      breakfast: 'Warm milk with honey and saffron',
      lunch: 'Mixed grain porridge',
      dinner: 'Light vegetable stew',
      snacks: 'Warm water with lemon',
    },
  ];
};

export default router;

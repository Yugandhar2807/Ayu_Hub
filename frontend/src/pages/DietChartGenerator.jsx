import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Download, Utensils, Users } from 'lucide-react';
import { patientService, dietService } from '../services/api';
import { AnimatedCard, GradientButton, LoadingSpinner, DoeshaBadge } from '../components/SharedComponents';

export default function DietChartGenerator({ selectedPatientId: propSelectedPatientId }) {
  const [selectedPatientId, setSelectedPatientId] = useState(propSelectedPatientId || null);
  const [patients, setPatients] = useState([]);
  const [patient, setPatient] = useState(null);
  const [dietChart, setDietChart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [patientsLoading, setPatientsLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  // Update selectedPatientId when prop changes
  useEffect(() => {
    if (propSelectedPatientId) {
      setSelectedPatientId(propSelectedPatientId);
    }
  }, [propSelectedPatientId]);

  // Load patients list
  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    try {
      setPatientsLoading(true);
      const { data } = await patientService.getAll();
      setPatients(data);
      // Only auto-select if propSelectedPatientId is not provided
      if (!propSelectedPatientId && data.length > 0 && !selectedPatientId) {
        setSelectedPatientId(data[0].id);
      }
    } catch (error) {
      console.error('Failed to fetch patients:', error);
    } finally {
      setPatientsLoading(false);
    }
  };

  const fetchPatient = useCallback(async () => {
    if (!selectedPatientId) return;
    try {
      setLoading(true);
      const { data } = await patientService.getById(selectedPatientId);
      setPatient(data);
      setDietChart(null); // Clear previous diet chart
    } catch (error) {
      console.error('Failed to fetch patient:', error);
    } finally {
      setLoading(false);
    }
  }, [selectedPatientId]);

  // Mock diet chart data
  const getMockDietChart = () => ({
    id: 1,
    patient_id: selectedPatientId,
    meal_plan: [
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
    ],
    nutrition_summary: [
      { day: 'Mon', calories: 2000, protein: 50, fat: 40, carbs: 300 },
      { day: 'Tue', calories: 2050, protein: 52, fat: 42, carbs: 310 },
      { day: 'Wed', calories: 1950, protein: 48, fat: 38, carbs: 290 },
      { day: 'Thu', calories: 2100, protein: 55, fat: 45, carbs: 320 },
      { day: 'Fri', calories: 2000, protein: 50, fat: 40, carbs: 300 },
      { day: 'Sat', calories: 1900, protein: 45, fat: 35, carbs: 280 },
      { day: 'Sun', calories: 2000, protein: 50, fat: 40, carbs: 300 },
    ],
    dosha_balance: [
      { name: 'Vata', value: 30 },
      { name: 'Pitta', value: 45 },
      { name: 'Kapha', value: 25 },
    ],
    recommendations: [
      'Favor warming and grounding foods',
      'Increase ghee and oil intake for Vata pacification',
      'Avoid cold and raw foods',
      'Eat 3 meals at regular times',
    ],
  });

  const generateDietChart = async () => {
    if (!selectedPatientId) return;
    setGenerating(true);
    try {
      const { data } = await dietService.generate(selectedPatientId);
      setDietChart(data);
    } catch (error) {
      console.error('Failed to generate diet chart:', error);
      // Mock diet chart for demo
      setDietChart(getMockDietChart());
    } finally {
      setGenerating(false);
    }
  };

  // Fetch patient details when selected
  useEffect(() => {
    if (selectedPatientId) {
      fetchPatient();
    }
  }, [selectedPatientId, fetchPatient]);

  const handleExportPDF = async () => {
    try {
      const response = await dietService.exportPDF(dietChart.id);
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `diet-chart-${patient.name}.pdf`);
      document.body.appendChild(link);
      link.click();
    } catch (error) {
      console.error('Failed to export PDF:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-green-50 dark:from-gray-950 dark:to-gray-900">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-green-50 to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Patient Selector */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-4">
            <label className="text-lg font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
              <Users size={20} />
              Select Patient:
            </label>
            {patientsLoading ? (
              <div className="text-gray-500">Loading patients...</div>
            ) : (
              <select
                value={selectedPatientId || ''}
                onChange={(e) => setSelectedPatientId(Number(e.target.value))}
                className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500 min-w-64"
              >
                <option value="">Choose a patient...</option>
                {patients.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} - {p.prakriti}
                  </option>
                ))}
              </select>
            )}
          </div>
        </motion.div>

        {patient && (
          <>
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-4xl font-bold text-gray-900 dark:text-white">{patient.name}'s Diet Chart</h1>
                  <p className="text-gray-600 dark:text-gray-400 mt-2">Personalized Ayurvedic meal plan</p>
                </div>
                <DoeshaBadge dosha={patient.prakriti} size="lg" />
              </div>
            </motion.div>

            {!dietChart ? (
              <AnimatedCard className="p-12 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="mb-6"
                >
                  <Utensils size={64} className="mx-auto text-green-500 opacity-20" />
                </motion.div>
                <h2 className="text-2xl font-bold mb-4">Generate Personalized Diet Chart</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-lg mx-auto">
                  Our AI engine will analyze the patient's profile, dosha balance, and health condition to create a customized Ayurvedic meal plan with nutritional balance.
                </p>
                <GradientButton
                  onClick={generateDietChart}
                  disabled={generating}
                  className="disabled:opacity-50"
                >
                  {generating ? 'Generating...' : 'Generate Diet Chart'}
                </GradientButton>
              </AnimatedCard>
            ) : (
              <div className="space-y-6">
                {/* Nutrition Chart */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <AnimatedCard className="p-6">
                    <h3 className="text-lg font-bold mb-4">Weekly Nutrition Summary</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={dietChart.nutrition_summary || []}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="day" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="calories" fill="#22c55e" />
                        <Bar dataKey="protein" fill="#3b82f6" />
                        <Bar dataKey="fat" fill="#f59e0b" />
                      </BarChart>
                    </ResponsiveContainer>
                  </AnimatedCard>
                </motion.div>

                {/* Meal Plan */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Weekly Meal Plan</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {dietChart.meal_plan && Array.isArray(dietChart.meal_plan) && dietChart.meal_plan.map((dayPlan, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <AnimatedCard className="p-6">
                          <h4 className="font-bold text-lg mb-3 text-green-600 dark:text-green-400">{dayPlan.day}</h4>
                          <div className="space-y-3 text-sm">
                            <div>
                              <p className="text-gray-600 dark:text-gray-400 font-semibold">🌅 Breakfast</p>
                              <p className="text-gray-900 dark:text-white">{dayPlan.breakfast}</p>
                            </div>
                            <div>
                              <p className="text-gray-600 dark:text-gray-400 font-semibold">☀️ Lunch</p>
                              <p className="text-gray-900 dark:text-white">{dayPlan.lunch}</p>
                            </div>
                            <div>
                              <p className="text-gray-600 dark:text-gray-400 font-semibold">🌙 Dinner</p>
                              <p className="text-gray-900 dark:text-white">{dayPlan.dinner}</p>
                            </div>
                            <div>
                              <p className="text-gray-600 dark:text-gray-400 font-semibold">🥜 Snacks</p>
                              <p className="text-gray-900 dark:text-white">{dayPlan.snacks}</p>
                            </div>
                          </div>
                        </AnimatedCard>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Recommendations */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <AnimatedCard className="p-6">
                    <h3 className="text-lg font-bold mb-4">Dietary Recommendations</h3>
                    <ul className="space-y-3">
                      {dietChart.recommendations && Array.isArray(dietChart.recommendations) && dietChart.recommendations.map((rec, index) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-start gap-3"
                        >
                          <span className="text-green-500 font-bold mt-1">✓</span>
                          <span className="text-gray-700 dark:text-gray-300">{rec}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </AnimatedCard>
                </motion.div>

                {/* Export Button */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="flex gap-4"
                >
                  <GradientButton onClick={handleExportPDF} className="flex-1">
                    <Download size={20} className="inline mr-2" /> Export as PDF
                  </GradientButton>
                  <GradientButton variant="secondary" onClick={generateDietChart} className="flex-1">
                    Regenerate Diet Chart
                  </GradientButton>
                </motion.div>
              </div>
            )}
          </>
        )}
        
        {!patient && !patientsLoading && selectedPatientId && (
          <AnimatedCard className="p-12 text-center">
            <p className="text-gray-500 dark:text-gray-400">Loading patient details...</p>
          </AnimatedCard>
        )}

        {!patient && !patientsLoading && !selectedPatientId && (
          <AnimatedCard className="p-12 text-center">
            <Utensils size={64} className="mx-auto text-gray-300 dark:text-gray-700 mb-4" />
            <p className="text-gray-500 dark:text-gray-400">Please select a patient to generate a diet chart</p>
          </AnimatedCard>
        )}
      </div>
    </div>
  );
}

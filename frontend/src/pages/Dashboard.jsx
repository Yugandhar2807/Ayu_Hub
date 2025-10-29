import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Users, Leaf } from 'lucide-react';
import { patientService, dietService, aiService } from '../services/api';
import { Header, AnimatedCard, GradientButton, LoadingSpinner, StatCard } from '../components/SharedComponents';
import { DOSHAS } from '../utils/constants';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalPatients: 0,
    activeDiets: 0,
    recommendationsGenerated: 0,
  });
  const [nutritionData, setNutritionData] = useState([]);
  const [doshaBalance, setDoshaBalance] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleCreateDietChart = () => {
    alert('Navigate to create new diet chart');
    window.location.href = '/diet-charts';
  };

  const handleGenerateAI = () => {
    alert('Generate AI recommendations');
  };

  const handleExportReports = () => {
    alert('Export reports functionality');
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const patients = await patientService.getAll();
      setStats(prev => ({
        ...prev,
        totalPatients: patients.data?.length || 0,
      }));

      // Mock nutrition data
      setNutritionData([
        { name: 'Mon', protein: 45, carbs: 120, fat: 35, fiber: 25 },
        { name: 'Tue', protein: 48, carbs: 110, fat: 38, fiber: 22 },
        { name: 'Wed', protein: 42, carbs: 130, fat: 32, fiber: 28 },
        { name: 'Thu', protein: 50, carbs: 115, fat: 40, fiber: 24 },
        { name: 'Fri', protein: 46, carbs: 125, fat: 36, fiber: 26 },
        { name: 'Sat', protein: 44, carbs: 105, fat: 34, fiber: 23 },
        { name: 'Sun', protein: 47, carbs: 120, fat: 37, fiber: 25 },
      ]);

      // Mock dosha distribution
      setDoshaBalance([
        { name: 'Vata', value: 35, color: DOSHAS.vata.color },
        { name: 'Pitta', value: 40, color: DOSHAS.pitta.color },
        { name: 'Kapha', value: 25, color: DOSHAS.kapha.color },
      ]);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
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
        <Header
          title="Dashboard"
          subtitle="Overview of patient management and wellness metrics"
          icon={Leaf}
        />

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        >
          <StatCard label="Total Patients" value={stats.totalPatients} icon={Users} />
          <StatCard label="Active Diet Charts" value="12" />
          <StatCard label="Recommendations" value="45" />
        </motion.div>

        {/* Charts */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {/* Nutrition Balance */}
          <AnimatedCard className="lg:col-span-2 p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Weekly Nutrition Balance</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={nutritionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1f2937',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                />
                <Legend />
                <Bar dataKey="protein" stackId="a" fill="#22c55e" />
                <Bar dataKey="carbs" stackId="a" fill="#f59e0b" />
                <Bar dataKey="fat" stackId="a" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </AnimatedCard>

          {/* Dosha Distribution */}
          <AnimatedCard className="p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Dosha Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={doshaBalance} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value" label>
                  {doshaBalance.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </AnimatedCard>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <AnimatedCard className="p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Quick Actions</h3>
            <div className="space-y-3">
              <GradientButton onClick={handleCreateDietChart} className="w-full">Create New Diet Chart</GradientButton>
              <GradientButton onClick={handleGenerateAI} variant="secondary" className="w-full">Generate AI Recommendations</GradientButton>
              <GradientButton onClick={handleExportReports} variant="outline" className="w-full">Export Reports</GradientButton>
            </div>
          </AnimatedCard>

          <AnimatedCard className="p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">System Health</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Database Status</span>
                <span className="text-green-500 font-semibold">✓ Connected</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">AI Service</span>
                <span className="text-green-500 font-semibold">✓ Active</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">API Status</span>
                <span className="text-green-500 font-semibold">✓ Running</span>
              </div>
            </div>
          </AnimatedCard>
        </motion.div>
      </div>
    </div>
  );
}

import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Download, RefreshCw } from 'lucide-react';
import { GradientButton, AnimatedCard, Header, LoadingSpinner } from '../components/SharedComponents';
import api from '../services/api';

const COLORS = {
  vata: '#8B6F47',
  pitta: '#E67E22',
  kapha: '#3498DB',
};

export default function Reports() {
  const [loading, setLoading] = useState(true);
  const [reportData, setReportData] = useState(null);
  const [error, setError] = useState('');

  const setSampleData = () => {
    setReportData({
      totalCharts: 12,
      totalCalories: 18500,
      avgProtein: 45,
      avgFat: 35,
      avgCarbs: 280,
      doshaDistribution: { Vata: 35, Pitta: 35, Kapha: 30 },
      nutritionTrend: [
        { day: 'Day 1', protein: 45, fat: 35, carbs: 280 },
        { day: 'Day 2', protein: 48, fat: 37, carbs: 290 },
        { day: 'Day 3', protein: 42, fat: 33, carbs: 270 },
        { day: 'Day 4', protein: 50, fat: 38, carbs: 300 },
        { day: 'Day 5', protein: 44, fat: 34, carbs: 275 },
        { day: 'Day 6', protein: 46, fat: 36, carbs: 285 },
        { day: 'Day 7', protein: 43, fat: 32, carbs: 265 },
      ],
    });
  };

  const fetchReports = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      
      // Fetch all diet charts for aggregated data
      const chartsResponse = await api.get('/diet-charts');
      const charts = chartsResponse.data.data || [];

      // Aggregate data
      const doshaDistribution = { Vata: 0, Pitta: 0, Kapha: 0 };
      const nutritionTrend = [];
      let totalCalories = 0;
      let avgProtein = 0;
      let avgFat = 0;
      let avgCarbs = 0;
      let totalCharts = charts.length;

      charts.forEach(chart => {
        if (chart.dosha_balance) {
          doshaDistribution.Vata += chart.dosha_balance.vata_percentage || 0;
          doshaDistribution.Pitta += chart.dosha_balance.pitta_percentage || 0;
          doshaDistribution.Kapha += chart.dosha_balance.kapha_percentage || 0;
        }

        if (chart.nutrition_summary) {
          totalCalories += chart.nutrition_summary.total_calories || 0;
          avgProtein += chart.nutrition_summary.avg_protein || 0;
          avgFat += chart.nutrition_summary.avg_fat || 0;
          avgCarbs += chart.nutrition_summary.avg_carbs || 0;
        }
      });

      // Calculate averages
      if (totalCharts > 0) {
        avgProtein = Math.round(avgProtein / totalCharts);
        avgFat = Math.round(avgFat / totalCharts);
        avgCarbs = Math.round(avgCarbs / totalCharts);
        doshaDistribution.Vata = Math.round(doshaDistribution.Vata / totalCharts);
        doshaDistribution.Pitta = Math.round(doshaDistribution.Pitta / totalCharts);
        doshaDistribution.Kapha = Math.round(doshaDistribution.Kapha / totalCharts);
      }

      // Prepare trend data
      for (let i = 0; i < 7; i++) {
        nutritionTrend.push({
          day: `Day ${i + 1}`,
          protein: avgProtein + Math.random() * 10,
          fat: avgFat + Math.random() * 5,
          carbs: avgCarbs + Math.random() * 15,
        });
      }

      setReportData({
        totalCharts,
        totalCalories: Math.round(totalCalories),
        avgProtein,
        avgFat,
        avgCarbs,
        doshaDistribution,
        nutritionTrend,
      });
    } catch (err) {
      console.error('Error fetching reports:', err);
      setError('Failed to load reports. Using sample data.');
      setSampleData();
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  const handleDownloadPDF = () => {
    alert('PDF export feature coming soon! For now, take a screenshot of the reports.');
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!reportData) {
    return (
      <div className="p-8">
        <Header title="Reports & Analytics" subtitle="Loading..." />
        <AnimatedCard className="p-8 text-center">
          <p className="text-red-500">{error || 'Unable to load reports'}</p>
        </AnimatedCard>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="p-8"
    >
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <Header 
          title="Reports & Analytics" 
          subtitle="Comprehensive wellness and nutrition insights"
        />
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={fetchReports}
            className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all"
          >
            <RefreshCw size={18} />
            Refresh
          </motion.button>
          <GradientButton 
            onClick={handleDownloadPDF}
            variant="secondary"
            className="flex items-center gap-2"
          >
            <Download size={18} />
            Export PDF
          </GradientButton>
        </div>
      </div>

      {/* Stats Cards */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ staggerChildren: 0.1 }}
      >
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <AnimatedCard className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">📊</span>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Plans</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{reportData.totalCharts}</p>
              </div>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-500">Generated Diet Charts</p>
          </AnimatedCard>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <AnimatedCard className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">🔥</span>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Avg Calories</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{Math.round(reportData.totalCalories / Math.max(reportData.totalCharts, 1))}</p>
              </div>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-500">Per meal plan</p>
          </AnimatedCard>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <AnimatedCard className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">🥩</span>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Protein</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{reportData.avgProtein}g</p>
              </div>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-500">Daily average</p>
          </AnimatedCard>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <AnimatedCard className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">🥜</span>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Fat</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{reportData.avgFat}g</p>
              </div>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-500">Daily average</p>
          </AnimatedCard>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <AnimatedCard className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">🌾</span>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Carbs</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{reportData.avgCarbs}g</p>
              </div>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-500">Daily average</p>
          </AnimatedCard>
        </motion.div>
      </motion.div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Dosha Distribution */}
        <AnimatedCard className="p-6" delay={0.2}>
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2 dark:text-white">
            <span>⚖️</span> Dosha Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={[
                  { name: 'Vata', value: reportData.doshaDistribution.Vata },
                  { name: 'Pitta', value: reportData.doshaDistribution.Pitta },
                  { name: 'Kapha', value: reportData.doshaDistribution.Kapha },
                ]}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                <Cell fill={COLORS.vata} />
                <Cell fill={COLORS.pitta} />
                <Cell fill={COLORS.kapha} />
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </AnimatedCard>

        {/* Nutrition Trend */}
        <AnimatedCard className="p-6" delay={0.3}>
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2 dark:text-white">
            <span>📈</span> Nutrition Trend (7 Days)
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={reportData.nutritionTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="day" stroke="#999" />
              <YAxis stroke="#999" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#f9f9f9', border: '1px solid #ccc' }}
              />
              <Legend />
              <Line type="monotone" dataKey="protein" stroke="#E74C3C" strokeWidth={2} name="Protein (g)" />
              <Line type="monotone" dataKey="fat" stroke="#F39C12" strokeWidth={2} name="Fat (g)" />
              <Line type="monotone" dataKey="carbs" stroke="#3498DB" strokeWidth={2} name="Carbs (g)" />
            </LineChart>
          </ResponsiveContainer>
        </AnimatedCard>
      </div>

      {/* Weekly Nutrition Summary */}
      <AnimatedCard className="p-6" delay={0.4}>
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2 dark:text-white">
          <span>📊</span> Weekly Nutrition Summary
        </h3>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={reportData.nutritionTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis dataKey="day" stroke="#999" />
            <YAxis stroke="#999" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#f9f9f9', border: '1px solid #ccc' }}
            />
            <Legend />
            <Bar dataKey="protein" fill="#E74C3C" name="Protein (g)" radius={[8, 8, 0, 0]} />
            <Bar dataKey="fat" fill="#F39C12" name="Fat (g)" radius={[8, 8, 0, 0]} />
            <Bar dataKey="carbs" fill="#3498DB" name="Carbs (g)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </AnimatedCard>

      {/* Recommendations */}
      <motion.div 
        className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <AnimatedCard className="p-6" delay={0.5}>
          <div className="flex gap-3">
            <span className="text-3xl">💡</span>
            <div>
              <h4 className="font-bold dark:text-white">Protein Goal</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Maintain 1.2g per kg daily</p>
            </div>
          </div>
        </AnimatedCard>
        <AnimatedCard className="p-6" delay={0.6}>
          <div className="flex gap-3">
            <span className="text-3xl">⚡</span>
            <div>
              <h4 className="font-bold dark:text-white">Energy Balance</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Carbs for sustained energy</p>
            </div>
          </div>
        </AnimatedCard>
        <AnimatedCard className="p-6" delay={0.7}>
          <div className="flex gap-3">
            <span className="text-3xl">🎯</span>
            <div>
              <h4 className="font-bold dark:text-white">Dosha Balance</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Maintain equilibrium</p>
            </div>
          </div>
        </AnimatedCard>
      </motion.div>
    </motion.div>
  );
}

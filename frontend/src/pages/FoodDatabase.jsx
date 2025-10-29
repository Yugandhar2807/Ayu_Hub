import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Download, Leaf, X } from 'lucide-react';
import { foodService } from '../services/api';
import { Header, AnimatedCard, GradientButton, LoadingSpinner } from '../components/SharedComponents';
import { RASAS, GUNAS, DOSHAS } from '../utils/constants';

export default function FoodDatabase() {
  const [foods, setFoods] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDosha, setSelectedDosha] = useState('all');
  const [selectedRasa, setSelectedRasa] = useState('all');
  const [loading, setLoading] = useState(true);
  const [selectedFood, setSelectedFood] = useState(null);

  useEffect(() => {
    fetchFoods();
  }, []);

  const fetchFoods = async () => {
    try {
      const { data } = await foodService.getAll();
      setFoods(data);
    } catch (error) {
      console.error('Failed to fetch foods:', error);
      // Mock data for demo
      setFoods(mockFoods);
    } finally {
      setLoading(false);
    }
  };

  const mockFoods = [
    {
      id: 1,
      name: 'Rice',
      category: 'Grain',
      calories: 130,
      protein: 3,
      fat: 0.5,
      carbs: 28,
      fiber: 0.5,
      rasa: 'sweet',
      guna: { temperature: 'warm', weight: 'heavy', texture: 'oily' },
      dosha_impact: { vata: -1, pitta: 0, kapha: 1 },
    },
    {
      id: 2,
      name: 'Turmeric',
      category: 'Spice',
      calories: 354,
      protein: 9.7,
      fat: 6.3,
      carbs: 65,
      fiber: 21,
      rasa: 'bitter,pungent',
      guna: { temperature: 'hot', weight: 'light', texture: 'dry' },
      dosha_impact: { vata: 1, pitta: -1, kapha: -1 },
    },
    {
      id: 3,
      name: 'Ghee',
      category: 'Fat',
      calories: 900,
      protein: 0,
      fat: 100,
      carbs: 0,
      fiber: 0,
      rasa: 'sweet',
      guna: { temperature: 'warm', weight: 'heavy', texture: 'oily' },
      dosha_impact: { vata: -1, pitta: -1, kapha: 1 },
    },
    {
      id: 4,
      name: 'Green Beans',
      category: 'Vegetable',
      calories: 31,
      protein: 2,
      fat: 0.1,
      carbs: 7,
      fiber: 2.7,
      rasa: 'bitter,astringent',
      guna: { temperature: 'cool', weight: 'light', texture: 'dry' },
      dosha_impact: { vata: 1, pitta: -1, kapha: -1 },
    },
    {
      id: 5,
      name: 'Coconut Milk',
      category: 'Dairy',
      calories: 568,
      protein: 5.2,
      fat: 57,
      carbs: 6.1,
      fiber: 0,
      rasa: 'sweet',
      guna: { temperature: 'cool', weight: 'heavy', texture: 'oily' },
      dosha_impact: { vata: -1, pitta: -1, kapha: 1 },
    },
  ];

  const filteredFoods = foods.filter(food => {
    const matchesSearch = food.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDosha = selectedDosha === 'all' || (food.dosha_impact && food.dosha_impact[selectedDosha] < 0);
    const matchesRasa = selectedRasa === 'all' || food.rasa.includes(selectedRasa);
    return matchesSearch && matchesDosha && matchesRasa;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-green-50 to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Header
          title="Food Database"
          subtitle="Explore Ayurvedic properties of foods"
          icon={Leaf}
        />

        {/* Filters Section - Enhanced */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 space-y-4"
        >
          {/* Search and Category Filter */}
          <div className="flex gap-4 flex-col md:flex-row">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search foods..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500 dark:text-white"
              />
            </div>
            <select className="px-6 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500 dark:text-white font-medium">
              <option>All Categories</option>
              <option>Grain</option>
              <option>Spice</option>
              <option>Fat</option>
              <option>Vegetable</option>
              <option>Dairy</option>
            </select>
          </div>

          {/* Dosha Filter Chips - Professional Style */}
          <div className="flex flex-wrap gap-3">
            {/* All Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedDosha('all')}
              className={`px-5 py-2 rounded-full font-medium transition-all ${
                selectedDosha === 'all'
                  ? 'bg-green-500 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600'
              }`}
            >
              All Doshas
            </motion.button>

            {/* Vata */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedDosha('vata')}
              className={`px-5 py-2 rounded-full font-medium transition-all ${
                selectedDosha === 'vata'
                  ? 'bg-amber-600 text-white shadow-lg'
                  : 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 border border-amber-300 dark:border-amber-700'
              }`}
            >
              ✦ Vata
            </motion.button>

            {/* Pitta */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedDosha('pitta')}
              className={`px-5 py-2 rounded-full font-medium transition-all ${
                selectedDosha === 'pitta'
                  ? 'bg-orange-500 text-white shadow-lg'
                  : 'bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400 border border-orange-300 dark:border-orange-700'
              }`}
            >
              ♦ Pitta
            </motion.button>

            {/* Kapha */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedDosha('kapha')}
              className={`px-5 py-2 rounded-full font-medium transition-all ${
                selectedDosha === 'kapha'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 border border-blue-300 dark:border-blue-700'
              }`}
            >
              ● Kapha
            </motion.button>
          </div>
        </motion.div>

        {/* Foods Grid - Enhanced Cards */}
        {loading ? (
          <div className="flex justify-center py-12">
            <LoadingSpinner />
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredFoods.map((food, index) => (
              <motion.div
                key={food.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setSelectedFood(food)}
              >
                <AnimatedCard className="p-6 cursor-pointer h-full hover:shadow-xl transition-shadow bg-white/80 dark:bg-gray-800/80 backdrop-blur">
                  {/* Header with Icon */}
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">{food.name}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 capitalize">{food.category}</p>
                    </div>
                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                      <Leaf className="text-green-600 dark:text-green-400" size={20} />
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="w-full h-px bg-gray-200 dark:bg-gray-700 my-4"></div>

                  {/* Rasa (Taste) Section */}
                  <div className="mb-4">
                    <p className="text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2">Rasa (Taste)</p>
                    <div className="flex flex-wrap gap-2">
                      {food.rasa.split(',').map(r => (
                        <span key={r} className="px-3 py-1 text-xs font-medium bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded-full">
                          {r.trim()}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Guna (Quality) Section */}
                  <div className="mb-4">
                    <p className="text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2">Guna (Quality)</p>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-center font-medium text-gray-700 dark:text-gray-300 capitalize">
                        {food.guna?.weight || 'N/A'}
                      </div>
                      <div className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-center font-medium text-gray-700 dark:text-gray-300 capitalize">
                        {food.guna?.temperature || 'N/A'}
                      </div>
                      <div className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-center font-medium text-gray-700 dark:text-gray-300 capitalize">
                        {food.guna?.texture || 'N/A'}
                      </div>
                    </div>
                  </div>

                  {/* Virya (Potency) Section */}
                  <div className="mb-4">
                    <p className="text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2">Virya (Potency)</p>
                    <div className="inline-block px-3 py-1 text-xs font-semibold bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full capitalize">
                      {food.virya?.charAt(0).toUpperCase() + (food.virya?.slice(1) || 'Heating')}
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="w-full h-px bg-gray-200 dark:bg-gray-700 my-4"></div>

                  {/* Dosha Effects - Color Coded Badges */}
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Dosha Effects</p>
                    <div className="space-y-2">
                      {/* Vata */}
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Vata</span>
                        <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                          food.dosha_impact?.vata > 0
                            ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
                            : food.dosha_impact?.vata < 0
                            ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-400'
                        }`}>
                          {food.dosha_impact?.vata > 0 ? 'Increases' : food.dosha_impact?.vata < 0 ? 'Decreases' : 'Neutral'}
                        </span>
                      </div>

                      {/* Pitta */}
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Pitta</span>
                        <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                          food.dosha_impact?.pitta > 0
                            ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400'
                            : food.dosha_impact?.pitta < 0
                            ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-400'
                        }`}>
                          {food.dosha_impact?.pitta > 0 ? 'Increases' : food.dosha_impact?.pitta < 0 ? 'Decreases' : 'Neutral'}
                        </span>
                      </div>

                      {/* Kapha */}
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Kapha</span>
                        <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                          food.dosha_impact?.kapha > 0
                            ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
                            : food.dosha_impact?.kapha < 0
                            ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-400'
                        }`}>
                          {food.dosha_impact?.kapha > 0 ? 'Increases' : food.dosha_impact?.kapha < 0 ? 'Decreases' : 'Neutral'}
                        </span>
                      </div>
                    </div>
                  </div>
                </AnimatedCard>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Enhanced Food Detail Modal */}
        {selectedFood && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedFood(null)}
            className="fixed inset-0 bg-black/50 backdrop-blur flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-gray-900 rounded-3xl max-w-3xl w-full p-8 max-h-96 overflow-y-auto"
            >
              {/* Header */}
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                    <Leaf className="text-green-600 dark:text-green-400" size={28} />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{selectedFood.name}</h2>
                    <p className="text-lg text-gray-500 dark:text-gray-400 capitalize">{selectedFood.category}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedFood(null)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  <X size={28} />
                </button>
              </div>

              {/* Grid Layout */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="p-4 bg-green-100 dark:bg-green-900/20 rounded-xl">
                  <p className="text-xs text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-1">Calories</p>
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">{selectedFood.calories}</p>
                </div>
                <div className="p-4 bg-blue-100 dark:bg-blue-900/20 rounded-xl">
                  <p className="text-xs text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-1">Protein</p>
                  <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{selectedFood.protein}g</p>
                </div>
                <div className="p-4 bg-orange-100 dark:bg-orange-900/20 rounded-xl">
                  <p className="text-xs text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-1">Fat</p>
                  <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">{selectedFood.fat}g</p>
                </div>
                <div className="p-4 bg-purple-100 dark:bg-purple-900/20 rounded-xl">
                  <p className="text-xs text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-1">Carbs</p>
                  <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{selectedFood.carbs}g</p>
                </div>
              </div>

              {/* Ayurvedic Properties */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {/* Rasa */}
                <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-xl">
                  <p className="text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2">Rasa</p>
                  <div className="flex flex-wrap gap-1">
                    {selectedFood.rasa.split(',').map(r => (
                      <span key={r} className="text-xs bg-yellow-200 dark:bg-yellow-900/50 text-yellow-800 dark:text-yellow-300 px-2 py-1 rounded">
                        {r.trim()}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Guna */}
                <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-xl">
                  <p className="text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2">Guna</p>
                  <div className="space-y-1 text-sm font-medium">
                    <p className="capitalize">{selectedFood.guna?.weight}</p>
                    <p className="capitalize">{selectedFood.guna?.temperature}</p>
                    <p className="capitalize">{selectedFood.guna?.texture}</p>
                  </div>
                </div>

                {/* Virya */}
                <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-xl">
                  <p className="text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2">Virya</p>
                  <p className="text-sm font-medium capitalize">{selectedFood.virya?.charAt(0).toUpperCase() + (selectedFood.virya?.slice(1) || 'Heating')}</p>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedFood(null)}
                className="w-full mt-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-bold transition-colors"
              >
                Close
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

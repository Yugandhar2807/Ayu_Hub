import React from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, Users, Leaf, Sparkles, BarChart3, Moon, Sun, LogOut } from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, user, onLogout, theme, toggleTheme }) {
  const navItems = [
    { 
      id: 'dashboard', 
      label: 'Dashboard', 
      icon: LayoutDashboard,
      description: 'Overview & Statistics'
    },
    { 
      id: 'patients', 
      label: 'Patients', 
      icon: Users,
      description: 'Manage Patients'
    },
    { 
      id: 'foods', 
      label: 'Food Database', 
      icon: Leaf,
      description: 'Browse Foods'
    },
    { 
      id: 'meals', 
      label: 'AI Meal Plans', 
      icon: Sparkles,
      description: 'Generate Plans'
    },
    { 
      id: 'reports', 
      label: 'Reports', 
      icon: BarChart3,
      description: 'Analytics'
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: -100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed left-0 top-0 h-full w-64 bg-gradient-to-b from-green-600 to-green-700 dark:from-gray-900 dark:to-gray-800 text-white shadow-2xl flex flex-col z-40"
    >
      {/* Logo Section */}
      <motion.div 
        className="p-6 border-b border-white/20"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex items-center gap-2 mb-1">
          <span className="text-3xl">🌿</span>
          <h1 className="text-2xl font-bold">Ayurveda</h1>
        </div>
        <p className="text-sm text-white/80 ml-11">Wellness Hub</p>
      </motion.div>

      {/* Navigation Items */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              whileHover={{ scale: 1.05, x: 10 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                isActive
                  ? 'bg-white text-green-600 shadow-lg font-bold'
                  : 'text-white hover:bg-white/20 font-medium'
              }`}
            >
              <Icon size={22} className="flex-shrink-0" />
              <div className="text-left flex-1">
                <div className="text-sm">{item.label}</div>
                <div className={`text-xs ${isActive ? 'text-green-600/70' : 'text-white/60'}`}>
                  {item.description}
                </div>
              </div>
              {isActive && (
                <motion.div
                  className="w-2 h-2 bg-green-600 rounded-full"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                />
              )}
            </motion.button>
          );
        })}
      </nav>

      {/* User Profile & Settings */}
      <motion.div 
        className="border-t border-white/20 p-4 space-y-3"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        {/* Theme Toggle */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          onClick={toggleTheme}
          className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-white/20 transition-all"
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          <span className="text-sm font-medium">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
        </motion.button>

        {/* User Info */}
        {user && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="px-4 py-3 bg-white/10 backdrop-blur rounded-lg text-sm border border-white/20"
          >
            <p className="font-semibold truncate">{user.name || 'Practitioner'}</p>
            <p className="text-white/70 truncate text-xs">{user.email}</p>
          </motion.div>
        )}

        {/* Logout */}
        <motion.button
          whileHover={{ scale: 1.05, backgroundColor: 'rgba(239, 68, 68, 0.9)' }}
          whileTap={{ scale: 0.98 }}
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-red-500/80 transition-all font-medium"
        >
          <LogOut size={20} />
          <span className="text-sm">Logout</span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

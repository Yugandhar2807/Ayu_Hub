import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Sidebar from './components/Sidebar';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import PatientDashboard from './pages/PatientDashboard';
import DietChartGenerator from './pages/DietChartGenerator';
import FoodDatabase from './pages/FoodDatabase';
import Reports from './pages/Reports';
import './index.css';

function AppContent() {
  const { isAuthenticated, user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedPatientId, setSelectedPatientId] = useState(null);
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  });

  // Apply theme
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const handleLogout = () => {
    logout();
    setActiveTab('dashboard');
    setSelectedPatientId(null);
  };

  const handleSelectPatient = (patientId) => {
    setSelectedPatientId(patientId);
    setActiveTab('meals'); // Switch to AI Meal Plans tab
  };

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return (
    <div className={`flex h-screen ${theme === 'dark' ? 'dark' : ''}`}>
      {/* Sidebar */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        user={user}
        onLogout={handleLogout}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* Main Content */}
      <div className="flex-1 ml-64 overflow-auto bg-gray-50 dark:bg-gray-900">
        <div className="min-h-screen">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'patients' && <PatientDashboard onSelectPatient={handleSelectPatient} />}
          {activeTab === 'foods' && <FoodDatabase />}
          {activeTab === 'meals' && <DietChartGenerator selectedPatientId={selectedPatientId} />}
          {activeTab === 'reports' && <Reports />}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

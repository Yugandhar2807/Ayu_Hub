import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Plus, Search } from 'lucide-react';
import { patientService } from '../services/api';
import { Header, AnimatedCard, GradientButton, LoadingSpinner } from '../components/SharedComponents';
import PatientForm from '../components/PatientForm';
import PatientCard from '../components/PatientCard';

export default function PatientDashboard({ onSelectPatient }) {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const { data } = await patientService.getAll();
      setPatients(data);
    } catch (error) {
      console.error('Failed to fetch patients:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddPatient = async (patientData) => {
    try {
      await patientService.create(patientData);
      fetchPatients();
      setShowForm(false);
    } catch (error) {
      console.error('Failed to add patient:', error);
    }
  };

  const filteredPatients = patients.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-green-50 to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Header
          title="Patient Management"
          subtitle="Create and manage patient profiles with Ayurvedic profiles"
          icon={Users}
        />

        <div className="flex gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search patients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <GradientButton onClick={() => setShowForm(true)}>
            <Plus size={20} className="inline mr-2" /> Add Patient
          </GradientButton>
        </div>

        {showForm && (
          <AnimatedCard className="mb-8 p-6">
            <PatientForm onSubmit={handleAddPatient} onCancel={() => setShowForm(false)} />
          </AnimatedCard>
        )}

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <LoadingSpinner />
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredPatients.map((patient, index) => (
              <motion.div
                key={patient.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <PatientCard patient={patient} onRefresh={fetchPatients} onSelectPatient={onSelectPatient} />
              </motion.div>
            ))}
          </motion.div>
        )}

        {!loading && filteredPatients.length === 0 && (
          <AnimatedCard className="p-12 text-center">
            <p className="text-gray-500 dark:text-gray-400">No patients found. Start by adding a new patient.</p>
          </AnimatedCard>
        )}
      </div>
    </div>
  );
}

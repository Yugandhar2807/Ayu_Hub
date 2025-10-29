import React from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Stethoscope } from 'lucide-react';
import { AnimatedCard, DoeshaBadge } from './SharedComponents';

export default function PatientCard({ patient, onRefresh, onSelectPatient }) {
  const handleViewDetails = () => {
    if (onSelectPatient) {
      onSelectPatient(patient.id);
    }
  };

  return (
    <AnimatedCard
      className="p-6 cursor-pointer"
      onClick={handleViewDetails}
    >
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">{patient.name}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Patient ID: {patient.id}</p>
          </div>
          <DoeshaBadge dosha={patient.prakriti} />
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
            <Mail size={16} className="text-green-500" />
            <span className="text-sm">{patient.email}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
            <User size={16} className="text-green-500" />
            <span className="text-sm">{patient.age} years • {patient.gender}</span>
          </div>
          {patient.health_condition && (
            <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
              <Stethoscope size={16} className="text-green-500" />
              <span className="text-sm">{patient.health_condition}</span>
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <p className="text-gray-500 dark:text-gray-400">Digestion</p>
              <p className="font-semibold text-gray-900 dark:text-white capitalize">{patient.digestion}</p>
            </div>
            <div>
              <p className="text-gray-500 dark:text-gray-400">Lifestyle</p>
              <p className="font-semibold text-gray-900 dark:text-white capitalize">{patient.lifestyle}</p>
            </div>
          </div>
        </div>

        <motion.button
          onClick={handleViewDetails}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-2 mt-4 bg-green-500/10 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-lg font-semibold hover:bg-green-500/20 transition-all"
        >
          View Profile & Generate Diet
        </motion.button>
      </div>
    </AnimatedCard>
  );
}

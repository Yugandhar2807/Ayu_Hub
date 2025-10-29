// Dosha colors and properties
export const DOSHAS = {
  vata: {
    name: 'Vata',
    color: '#8B7355',
    lightColor: '#D4A574',
    bgColor: 'bg-amber-100 dark:bg-amber-900',
    description: 'Air & Space - Cool, Dry, Light',
  },
  pitta: {
    name: 'Pitta',
    color: '#D2691E',
    lightColor: '#F4A460',
    bgColor: 'bg-orange-100 dark:bg-orange-900',
    description: 'Fire & Water - Hot, Sharp, Intense',
  },
  kapha: {
    name: 'Kapha',
    color: '#2C5F7C',
    lightColor: '#4A90E2',
    bgColor: 'bg-blue-100 dark:bg-blue-900',
    description: 'Water & Earth - Cool, Heavy, Stable',
  },
};

// Rasa (Taste) properties
export const RASAS = [
  { name: 'Sweet', value: 'sweet', color: '#FFD700' },
  { name: 'Sour', value: 'sour', color: '#FF6347' },
  { name: 'Salty', value: 'salty', color: '#A9A9A9' },
  { name: 'Bitter', value: 'bitter', color: '#2F4F4F' },
  { name: 'Pungent', value: 'pungent', color: '#FF4500' },
  { name: 'Astringent', value: 'astringent', color: '#8B4789' },
];

// Guna (Properties)
export const GUNAS = {
  temperature: [
    { name: 'Hot', value: 'hot', emoji: '🔥' },
    { name: 'Warm', value: 'warm', emoji: '🌡️' },
    { name: 'Neutral', value: 'neutral', emoji: '⚖️' },
    { name: 'Cool', value: 'cool', emoji: '❄️' },
  ],
  weight: [
    { name: 'Heavy', value: 'heavy', emoji: '⬇️' },
    { name: 'Medium', value: 'medium', emoji: '➡️' },
    { name: 'Light', value: 'light', emoji: '⬆️' },
  ],
  texture: [
    { name: 'Oily', value: 'oily', emoji: '🫶' },
    { name: 'Neutral', value: 'neutral', emoji: '➡️' },
    { name: 'Dry', value: 'dry', emoji: '🏜️' },
  ],
};

export const formatNutrients = (food) => {
  return {
    calories: `${food.calories} kcal`,
    protein: `${food.protein}g`,
    fat: `${food.fat}g`,
    carbs: `${food.carbs}g`,
    fiber: `${food.fiber}g`,
  };
};

export const getDosha = (prakriti) => {
  const dosha = prakriti?.toLowerCase() || 'vata';
  return DOSHAS[dosha] || DOSHAS.vata;
};

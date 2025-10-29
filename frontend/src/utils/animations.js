import { motion } from 'framer-motion';
import React from 'react';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const fadeInLeft = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.5 },
};

const slideIn = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.4 },
};

const hoverScale = {
  whileHover: { scale: 1.02 },
  transition: { duration: 0.3 },
};

export { fadeInUp, fadeInLeft, slideIn, hoverScale };
